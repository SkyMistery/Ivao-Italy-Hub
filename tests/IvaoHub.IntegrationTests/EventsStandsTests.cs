using System.Collections.Concurrent;
using System.Net;
using System.Net.Http.Json;
using System.Security.Claims;
using System.Text.Json;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Stands;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The stands of the airports (phase 8.3; design of phase 8, §2–§4; notes 2026-12-26-i-parcheggi-dal-sector-file and
/// 2026-12-26-chi-assegna-i-gate-e-dove-stanno), through the real host with the division file of this repository — its grants to the
/// events department and to the team of a FIR, and <c>firStaffScope: own</c>, nothing given here by hand:
/// <list type="bullet">
/// <item>the chief of a FIR writes and lists the stands of their FIR's airports alone, and none at an airport the network gives no FIR,
/// where the events department does;</item>
/// <item>an update from the source is shown before it is written, writes only what was shown, and leaves the staff's rules alone;</item>
/// <item>the table goes out and comes back, all or nothing, every refusal on its row;</item>
/// <item>two people on the same stand: the second is told.</item>
/// </list>
/// ⚠️ The airports, the FIRs, the stands and their source are the class's own: nothing here calls anybody, and no line of a real source
/// is written here.
/// <para>The people are 761801–761805, none with an address: the contacts tests count the recipients of the departments.</para>
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed class EventsStandsTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private const int CoordinatorVid = 761801;
    private const int ChiefVid = 761802;
    private const int AssistantChiefVid = 761803;
    private const int OneEventVid = 761804;
    private const int MemberVid = 761805;

    private static readonly int[] People = [CoordinatorVid, ChiefVid, AssistantChiefVid, OneEventVid, MemberVid];

    private const string Fir = "XXAA";
    private const string OtherFir = "XXBB";

    // An airport in each FIR, and one the network gives no FIR.
    private const string Ours = "XXA8";
    private const string Theirs = "XXB8";
    private const string Nobodys = "XXN8";

    private static readonly string[] Airports = [Ours, Theirs, Nobodys];

    private const string Jet = "XE8J";
    private const string Wide = "XE8W";

    private const string GrantReason = "evt-test-8-3";

    private readonly InventedSource _source = new();
    private readonly InventedAirports _airports = new();
    private HubWebApplicationFactory _hub = null!;
    private WebApplicationFactory<Program> _factory = null!;

    public async ValueTask InitializeAsync()
    {
        _hub = new HubWebApplicationFactory(mariaDb.ConnectionString, useIvaoFixtures: true);
        _factory = _hub.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
        {
            services.AddScoped<IFirDirectory, TwoFirs>();
            services.AddSingleton<IAirportDirectory>(_airports);
            services.AddSingleton<IStandSource>(_source);
            services.AddSingleton<IAircraftTypeDirectory, TwoTypes>();
        }));
        var token = TestContext.Current.CancellationToken;

        await ForgetAsync(token);
        await SeedPersonAsync(CoordinatorVid, $"{Division().Code}-EC", token);
        await SeedPersonAsync(ChiefVid, $"{Fir}-CH", token);
        await SeedPersonAsync(AssistantChiefVid, $"{OtherFir}-ACH", token);
        await SeedPersonAsync(OneEventVid, position: null, token);
        await SeedPersonAsync(MemberVid, position: null, token);
    }

    public async ValueTask DisposeAsync()
    {
        await ForgetAsync(CancellationToken.None);
        await _factory.DisposeAsync();
        await _hub.DisposeAsync();
    }

    // ---- who writes which ---------------------------------------------------------------------------------------------------

    /// <summary>
    /// The rule of the phase: the chief of a FIR writes a stand of an airport of theirs, whose FIR the server copies, and gets 403 on
    /// another's and on an airport without a FIR — created, changed, deleted, updated from the source, pasted —; the events department
    /// writes all three. The list, the detail and the write guard say the same.
    /// </summary>
    [Fact]
    public async Task TheChiefOfAFirWritesTheStandsOfTheirAirportsAndTheEventsDepartmentAllOfThem()
    {
        var token = TestContext.Current.CancellationToken;
        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var assistant = await SignedInAsync(AssistantChiefVid, token);

        var ours = await CreatedAsync(await chief.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Ours.ToLowerInvariant(), "b1"), token), token);
        Assert.Equal((Ours, "B1", Fir), (Text(ours, "airportIcao"), Text(ours, "name"), Text(ours, "fir")));
        Assert.True(ours.GetProperty("editable").GetBoolean());

        var theirs = await CreatedAsync(await assistant.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Theirs, "B1"), token), token);
        var nobodys = await CreatedAsync(await coordinator.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Nobodys, "B1"), token), token);
        Assert.Equal(JsonValueKind.Null, nobodys.GetProperty("fir").ValueKind);
        await CreatedAsync(await coordinator.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Ours, "B2"), token), token);

        foreach (var (row, airport) in new[] { (theirs, Theirs), (nobodys, Nobodys) })
        {
            var address = $"{StandEndpoints.Pattern}/{row.GetProperty("id").GetInt64()}";
            await ForbiddenAsync(chief.PostAsJsonAsync(StandEndpoints.Pattern, Payload(airport, "B9"), token));
            await ForbiddenAsync(chief.GetAsync(address, token));
            await ForbiddenAsync(chief.PutAsJsonAsync(address, Payload(airport, "B1") with { Closed = true }, token));
            await ForbiddenAsync(chief.DeleteAsync(address, token));
            await ForbiddenAsync(chief.GetAsync(Table(airport), token));
            await ForbiddenAsync(chief.PostAsJsonAsync(Table(airport), new StandLoadRequest("name\nB9", AddNew: true), token));
            await ForbiddenAsync(chief.GetAsync(Source(airport), token));
            await ForbiddenAsync(chief.PostAsJsonAsync(Source(airport), new StandUpdateRequest("x"), token));
        }

        Assert.Equal([("B1", Fir), ("B2", Fir)], (await StandsAsync(Ours, token)).Select(stand => (stand.Name, stand.Fir)));
        Assert.Single(await StandsAsync(Theirs, token));
        Assert.Single(await StandsAsync(Nobodys, token));

        // The list, and the airports of its filter.
        Assert.Equal([$"{Ours} B1", $"{Ours} B2"], await ListedAsync(chief, "&q=XX", token));
        Assert.Equal([$"{Theirs} B1"], await ListedAsync(assistant, "&q=XX", token));
        Assert.Equal([$"{Ours} B1", $"{Ours} B2", $"{Theirs} B1", $"{Nobodys} B1"], await ListedAsync(coordinator, "&q=XX", token));
        Assert.Equal([Ours], await AirportsAsync(chief, token));
        Assert.Equal(Airports, (await AirportsAsync(coordinator, token)).Intersect(Airports));

        // Before anything is tried, the page is told whose they are, and that one is nobody's.
        Assert.Equal((Fir, true), await HeadAsync(chief, Ours, token));
        Assert.Equal((OtherFir, false), await HeadAsync(chief, Theirs, token));
        Assert.Equal((null, false), await HeadAsync(chief, Nobodys, token));
        Assert.Equal((null, true), await HeadAsync(coordinator, Nobodys, token));

        // The write guard, with no endpoint in the way.
        var identity = await IdentityOfAsync(ChiefVid, token);
        foreach (var fir in new[] { OtherFir, null })
        {
            var refused = await Assert.ThrowsAsync<ForbiddenDomainException>(() => AsAsync(identity, async services =>
            {
                var database = services.GetRequiredService<EventsDbContext>();
                database.Stands.Add(new AirportStand { AirportIcao = Theirs, Name = "B9", Fir = fir });
                return await database.SaveChangesAsync(token);
            }));
            Assert.Equal(EventsPermissions.GatesEdit, refused.Permission);
        }

        // Theirs: changed and deleted.
        var mine = $"{StandEndpoints.Pattern}/{ours.GetProperty("id").GetInt64()}";
        var changed = await OkAsync(await chief.PutAsJsonAsync(mine, Payload(Ours, "B1") with { Size = StandSize.C }, token), token);
        Assert.Equal("C", Text(changed, "size"));
        using var deleted = await chief.DeleteAsync(mine, token);
        Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);
    }

    /// <summary>The stands are of the airports: a grant on one event, a member and a visitor read none of them.</summary>
    [Fact]
    public async Task AGrantOnOneEventReachesNoStand()
    {
        var token = TestContext.Current.CancellationToken;
        await StandAsync(Ours, "B1", token);
        await using (var scope = _factory.Services.CreateAsyncScope())
        {
            var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
            foreach (var permission in new[] { EventsPermissions.GatesView, EventsPermissions.GatesEdit })
            {
                database.UserGrants.Add(new UserGrant
                {
                    Vid = OneEventVid,
                    Kind = GrantKind.Permission,
                    Value = permission,
                    Department = Department.ED,
                    ResourceScope = Event.ScopeOf(1),
                    Reason = GrantReason,
                });
            }

            await database.SaveChangesAsync(token);
        }

        using var scoped = await SignedInAsync(OneEventVid, token);
        await ForbiddenAsync(scoped.GetAsync(StandEndpoints.AirportsPattern, token));
        await ForbiddenAsync(scoped.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Ours, "B9"), token));
        await ForbiddenAsync(scoped.GetAsync(Table(Ours), token));
        using (var list = await scoped.GetAsync(StandEndpoints.Pattern, token))
        {
            Assert.True(
                list.StatusCode == HttpStatusCode.Forbidden
                || (await list.Content.ReadFromJsonAsync<JsonElement>(token)).GetProperty("total").GetInt32() == 0,
                $"The list answered {list.StatusCode}.");
        }

        var me = await scoped.GetFromJsonAsync<JsonElement>("/api/me", token);
        Assert.DoesNotContain("/staff/events/stands", me.GetProperty("navigation").GetProperty("staff").GetRawText(), StringComparison.Ordinal);

        using var member = await SignedInAsync(MemberVid, token);
        await ForbiddenAsync(member.GetAsync(StandEndpoints.Pattern, token));
        await ForbiddenAsync(member.GetAsync(StandEndpoints.AirportsPattern, token));
    }

    // ---- the update from the source -------------------------------------------------------------------------------------------

    /// <summary>
    /// The first update writes the stands of the source, and only when it is confirmed; a second one, after the staff wrote their rules,
    /// moves, adds and marks and leaves every rule as it was; one the source has again is no longer marked.
    /// </summary>
    [Fact]
    public async Task AnUpdateIsShownFirstAndLeavesTheRulesAlone()
    {
        var token = TestContext.Current.CancellationToken;
        using var chief = await SignedInAsync(ChiefVid, token);

        _source.Says(Ours, new("10", 10, 20), new("2", 10, 20.1), new("3", 10, 20.2), new(new string('X', AirportStand.MaxNameLength + 1), 10, 20.3));
        var shown = await OkAsync(await chief.GetAsync(Source(Ours), token), token);
        Assert.Equal(["2", "3", "10"], Names(shown, "added"));
        Assert.Equal("NameTooLong", Text(Assert.Single(shown.GetProperty("leftOut").EnumerateArray()), "reason"));
        Assert.Empty(await StandsAsync(Ours, token));

        await OkAsync(await chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(Text(shown, "fingerprint")), token), token);
        var written = await StandsAsync(Ours, token);
        Assert.Equal(["10", "2", "3"], written.Select(stand => stand.Name));
        Assert.All(written, stand => Assert.Equal((Fir, true, Department.ED, ChiefVid), (stand.Fir, stand.FromSource, stand.OwnerDepartment, stand.CreatedBy)));

        // The staff write the rules of two of them, the position of a stand of the source being the source's whatever is sent.
        foreach (var name in new[] { "2", "3" })
        {
            var stand = written.Single(row => row.Name == name);
            await OkAsync(
                await chief.PutAsJsonAsync(
                    $"{StandEndpoints.Pattern}/{stand.Id}",
                    new AirportStandWriteDto(Ours, name, StandSize.E, StandUse.Airline, "XEA, XEB", "10", Closed: true, "ours", 1, 1, stand.RowVersion),
                    token),
                token);
        }

        // Moved, new, gone.
        _source.Says(Ours, new("10", 10, 20), new("2", 11, 21), new("4", 10, 20.4));
        shown = await OkAsync(await chief.GetAsync(Source(Ours), token), token);
        Assert.Equal(["4"], Names(shown, "added"));
        Assert.Equal("2", Text(Assert.Single(shown.GetProperty("moved").EnumerateArray()), "name"));
        Assert.Equal(["3"], Names(shown, "gone"));
        Assert.Equal(1, shown.GetProperty("unchanged").GetInt32());
        await OkAsync(await chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(Text(shown, "fingerprint")), token), token);

        var after = (await StandsAsync(Ours, token)).ToDictionary(stand => stand.Name);
        Assert.Equal(["10", "2", "3", "4"], after.Keys.Order(StringComparer.Ordinal));
        Assert.Equal((11d, 21d), (after["2"].Latitude, after["2"].Longitude));
        Assert.Equal((10d, 20.2), (after["3"].Latitude, after["3"].Longitude));
        Assert.Null(after["2"].SourceMissingSince);
        Assert.NotNull(after["3"].SourceMissingSince);
        foreach (var stand in new[] { after["2"], after["3"] })
        {
            Assert.Equal((StandSize.E, StandUse.Airline, true, "ours"), (stand.Size, stand.Use, stand.Closed, stand.Note));
            Assert.Equal(["XEA", "XEB"], stand.Airlines);
            Assert.Equal(["10"], stand.Excludes);
        }

        // There again.
        _source.Says(Ours, new("10", 10, 20), new("2", 11, 21), new("3", 10, 20.2), new("4", 10, 20.4));
        shown = await OkAsync(await chief.GetAsync(Source(Ours), token), token);
        Assert.Equal(["3"], Names(shown, "returned"));
        await OkAsync(await chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(Text(shown, "fingerprint")), token), token);
        Assert.All(await StandsAsync(Ours, token), stand => Assert.Null(stand.SourceMissingSince));

        // And nothing left to confirm.
        shown = await OkAsync(await chief.GetAsync(Source(Ours), token), token);
        Assert.Equal(JsonValueKind.Null, shown.GetProperty("fingerprint").ValueKind);
    }

    /// <summary>What is confirmed is what was shown: a source that changed since writes nothing, and neither does the same «Confirm» twice.</summary>
    [Fact]
    public async Task OnlyTheUpdateThatWasShownIsWritten()
    {
        var token = TestContext.Current.CancellationToken;
        using var chief = await SignedInAsync(ChiefVid, token);

        _source.Says(Ours, new SourceStand("1", 10, 20));
        var fingerprint = Text(await OkAsync(await chief.GetAsync(Source(Ours), token), token), "fingerprint");
        _source.Says(Ours, new("1", 10, 20), new("2", 10, 21));
        await ConflictAsync(chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(fingerprint), token));
        await ConflictAsync(chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(null), token));
        Assert.Empty(await StandsAsync(Ours, token));

        _source.Says(Ours, new SourceStand("1", 10, 20));
        await OkAsync(await chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(fingerprint), token), token);
        await ConflictAsync(chief.PostAsJsonAsync(Source(Ours), new StandUpdateRequest(fingerprint), token));
        Assert.Single(await StandsAsync(Ours, token));
    }

    /// <summary>Each way of having no stands is said by its name, and none of them changes a stand; without a source the page is told so.</summary>
    [Fact]
    public async Task EveryOutcomeOfTheSourceIsSaidAndNoneMarksAStand()
    {
        var token = TestContext.Current.CancellationToken;
        await StandAsync(Ours, "1", token, stand => stand.FromSource = true);
        using var chief = await SignedInAsync(ChiefVid, token);

        foreach (var outcome in Enum.GetValues<StandSourceOutcome>().Where(outcome => outcome != StandSourceOutcome.Read))
        {
            _source.Answers(Ours, StandSourceAnswer.Without(outcome));
            var shown = await OkAsync(await chief.GetAsync(Source(Ours), token), token);
            Assert.Equal(outcome.ToString(), Text(shown, "outcome"));
            Assert.Equal(JsonValueKind.Null, shown.GetProperty("fingerprint").ValueKind);
        }

        Assert.Null(Assert.Single(await StandsAsync(Ours, token)).SourceMissingSince);

        Assert.True((await OkAsync(await chief.GetAsync(StandEndpoints.AirportsPattern, token), token)).GetProperty("hasSource").GetBoolean());
        _source.HasSource = false;
        Assert.False((await OkAsync(await chief.GetAsync(StandEndpoints.AirportsPattern, token), token)).GetProperty("hasSource").GetBoolean());
    }

    /// <summary>
    /// The network moves an airport to another FIR. A correction of one stand keeps the FIR it has; an update or a table, which write them
    /// all, bring them to the new one — and need the permission on both, so neither chief does it alone.
    /// </summary>
    [Fact]
    public async Task AnAirportThatChangedFirTakesItsStandsWithIt()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await StandAsync(Ours, "1", token);
        _airports.Firs[Ours] = OtherFir;

        using var chief = await SignedInAsync(ChiefVid, token);
        using var assistant = await SignedInAsync(AssistantChiefVid, token);
        using var coordinator = await SignedInAsync(CoordinatorVid, token);

        await OkAsync(await chief.PutAsJsonAsync($"{StandEndpoints.Pattern}/{id}", Payload(Ours, "1") with { Note = "still ours" }, token), token);
        Assert.Equal(Fir, Assert.Single(await StandsAsync(Ours, token)).Fir);

        // The page is told why the chief of the new FIR does not write them yet, and that a new stand is theirs already.
        async Task<(bool, bool, bool)> Head()
        {
            var head = await OkAsync(await assistant.GetAsync($"{StandEndpoints.AirportsPattern}/{Ours}", token), token);
            return (head.GetProperty("canAdd").GetBoolean(), head.GetProperty("canEdit").GetBoolean(), head.GetProperty("movedFir").GetBoolean());
        }

        Assert.Equal((true, false, true), await Head());
        Assert.Equal(OtherFir, Text(await CreatedAsync(await assistant.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Ours, "2"), token), token), "fir"));

        var table = new StandLoadRequest("name\tsize\n1\tC", AddNew: false);
        await ForbiddenAsync(chief.PostAsJsonAsync(Table(Ours), table, token));
        await ForbiddenAsync(assistant.PostAsJsonAsync(Table(Ours), table, token));
        await OkAsync(await coordinator.PostAsJsonAsync(Table(Ours), table, token), token);
        Assert.All(await StandsAsync(Ours, token), stand => Assert.Equal(OtherFir, stand.Fir));
        Assert.Equal((true, true, false), await Head());
        await OkAsync(await assistant.PostAsJsonAsync(Table(Ours), table, token), token);
    }

    // ---- the table --------------------------------------------------------------------------------------------------------------

    /// <summary>
    /// The table comes out, is corrected and goes back: what it says is written, what it does not say stays, a stand it does not have is
    /// left alone, and the very table that came out changes nothing.
    /// </summary>
    [Fact]
    public async Task TheTableGoesOutAndComesBack()
    {
        var token = TestContext.Current.CancellationToken;
        await StandAsync(Ours, "01", token, stand => (stand.FromSource, stand.Latitude, stand.Longitude) = (true, 10, 20));
        await StandAsync(Ours, "12/13", token, stand =>
        {
            (stand.Latitude, stand.Longitude, stand.Size, stand.Use) = (10.5, -20.25, StandSize.C, StandUse.GeneralAviation);
            (stand.Airlines, stand.Excludes, stand.Closed, stand.Note) = (["XEA", "XEB"], ["01"], true, "a \"note\"\nin two lines");
        });
        await StandAsync(Ours, "9", token, stand => stand.Size = StandSize.B);
        using var chief = await SignedInAsync(ChiefVid, token);

        var table = await OkAsync(await chief.GetAsync(Table(Ours), token), token);
        Assert.Equal(StandColumns.All, Cells(table.GetProperty("columns")));
        var rows = table.GetProperty("rows").EnumerateArray().Select(Cells).ToList();
        Assert.Equal(["9", "01", "12/13"], rows.Select(row => row[0]));
        // The position of a stand of the source is not the table's to say; one written by hand is.
        Assert.Equal(["01", "", "", "", "", "", "", "", ""], rows[1]);
        Assert.Equal(["12/13", "C", "general_aviation", "XEA | XEB", "01", "yes", "a \"note\"\nin two lines", "N10.500000", "W20.250000"], rows[2]);

        // As it came out: nothing changes, and nothing is written in the audit.
        var before = await StandsAsync(Ours, token);
        var result = await OkAsync(await chief.PostAsJsonAsync(Table(Ours), new StandLoadRequest(Pasted(rows), AddNew: false), token), token);
        Assert.Equal((0, 0, 3), Counts(result));
        Assert.Equal(before.Select(stand => stand.RowVersion), (await StandsAsync(Ours, token)).Select(stand => stand.RowVersion));

        // Corrected: a size, a name a spreadsheet took for a number, and two columns only.
        result = await OkAsync(await chief.PostAsJsonAsync(Table(Ours), new StandLoadRequest("Size,Name\nd,1\nC,12/13", AddNew: false), token), token);
        Assert.Equal((0, 1, 1), Counts(result));
        var after = (await StandsAsync(Ours, token)).ToDictionary(stand => stand.Name);
        Assert.Equal(StandSize.D, after["01"].Size);
        Assert.Equal((10d, true), (after["01"].Latitude, after["01"].FromSource));
        Assert.Equal((StandUse.GeneralAviation, true, 10.5), (after["12/13"].Use, after["12/13"].Closed, after["12/13"].Latitude));
        Assert.Equal(StandSize.B, after["9"].Size);

        // New ones, when it is said that there may be: each may name another the same table adds.
        result = await OkAsync(
            await chief.PostAsJsonAsync(Table(Ours), new StandLoadRequest("name;excludes;latitude;longitude\nn1;n2, 1;10,5;20,5\nN2;;;", AddNew: true), token),
            token);
        Assert.Equal((2, 0, 0), Counts(result));
        after = (await StandsAsync(Ours, token)).ToDictionary(stand => stand.Name);
        Assert.Equal(["N2", "01"], after["N1"].Excludes);
        Assert.Equal((10.5, 20.5, false, Fir), (after["N1"].Latitude, after["N1"].Longitude, after["N1"].FromSource, after["N1"].Fir));
    }

    /// <summary>All or nothing: every mistake on its row and column, and nothing written, the good rows included.</summary>
    [Fact]
    public async Task ATableWithOneMistakeWritesNothingAndSaysWhere()
    {
        var token = TestContext.Current.CancellationToken;
        await StandAsync(Ours, "1", token, stand => (stand.FromSource, stand.Latitude, stand.Longitude) = (true, 10, 20));
        await StandAsync(Ours, "2", token);
        await StandAsync(Ours, "3", token);
        await StandAsync(Ours, "4", token);
        using var chief = await SignedInAsync(ChiefVid, token);

        var errors = await RefusedAsync(
            await chief.PostAsJsonAsync(
                Table(Ours),
                new StandLoadRequest(
                    "name\tsize\tuse\tairlines\texcludes\tclosed\tlatitude\tlongitude\n"
                    + "1\tC\tcargo\t\t\t\tN10.1\t\n"
                    + "2\tG\tferry\tXE\t2\tperhaps\tN10.1\t\n"
                    + "2\tC\t\t\t\t\t\t\n"
                    + "77\tC\t\t\t\t\t\t\n"
                    + "3\t\t\t\t88\t\t10500000\tE20\n"
                    + "4\tF\t\t\t\t\t\t\n",
                    AddNew: false),
                token),
            token);

        Assert.Equal(
            new SortedDictionary<string, string>(StringComparer.Ordinal)
            {
                ["rows[2].latitude"] = "events:errors.standPositionOfSource",
                ["rows[3].size"] = "events:errors.standSize",
                ["rows[3].use"] = "events:errors.standUse",
                ["rows[3].airlines"] = "events:errors.standAirlines",
                ["rows[3].excludes"] = "events:errors.standExcludesItself",
                ["rows[3].closed"] = "events:errors.standClosed",
                ["rows[3].longitude"] = "events:errors.standHalfPosition",
                ["rows[4].name"] = "events:errors.standTwiceInTable",
                ["rows[5].name"] = "events:errors.standNotThere",
                ["rows[6].excludes"] = "events:errors.standExcludesUnknown",
                ["rows[6].latitude"] = "events:errors.standPosition",
            },
            new SortedDictionary<string, string>(errors.ToDictionary(error => error.Key, error => Assert.Single(error.Value)), StringComparer.Ordinal));
        Assert.All(await StandsAsync(Ours, token), stand => Assert.Null(stand.Size));

        Assert.Equal(["events:errors.sheetColumnMissing"], (await RefusedAsync(await chief.PostAsJsonAsync(Table(Ours), new StandLoadRequest("size\nC", AddNew: false), token), token))["rows[1].name"]);
        Assert.Equal(["errors.required"], (await RefusedAsync(await chief.PostAsJsonAsync(Table(Ours), new StandLoadRequest("", AddNew: false), token), token))["text"]);
    }

    // ---- one stand --------------------------------------------------------------------------------------------------------------

    /// <summary>Two people open the same stand: the second to save is told somebody else did, and what the first wrote stays.</summary>
    [Fact]
    public async Task TheSecondOfTwoPeopleOnTheSameStandIsTold()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await StandAsync(Ours, "1", token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var coordinator = await SignedInAsync(CoordinatorVid, token);

        var read = (await OkAsync(await chief.GetAsync($"{StandEndpoints.Pattern}/{id}", token), token)).GetProperty("rowVersion").GetDateTime();
        await OkAsync(await coordinator.PutAsJsonAsync($"{StandEndpoints.Pattern}/{id}", Payload(Ours, "1") with { Size = StandSize.F, RowVersion = read }, token), token);
        await ConflictAsync(chief.PutAsJsonAsync($"{StandEndpoints.Pattern}/{id}", Payload(Ours, "1") with { Size = StandSize.A, RowVersion = read }, token));

        Assert.Equal(StandSize.F, Assert.Single(await StandsAsync(Ours, token)).Size);
    }

    [Fact]
    public async Task AStandIsOnceInAKnownAirportAndItsRulesFitIt()
    {
        var token = TestContext.Current.CancellationToken;
        var first = await StandAsync(Ours, "1", token);
        await StandAsync(Ours, "2", token, stand => stand.Excludes = ["1"]);
        await StandAsync(Ours, "10", token);
        using var chief = await SignedInAsync(ChiefVid, token);

        async Task<IReadOnlyDictionary<string, string[]>> Refused(AirportStandWriteDto payload) =>
            await RefusedAsync(await chief.PostAsJsonAsync(StandEndpoints.Pattern, payload, token), token);

        Assert.Equal(["events:errors.airportUnknown"], (await Refused(Payload("XXZ9", "5")))["airportIcao"]);
        Assert.Equal(["events:errors.standTwice"], (await Refused(Payload(Ours, "1")))["name"]);
        Assert.Equal(["events:errors.standNameFormat"], (await Refused(Payload(Ours, "1,5")))["name"]);
        Assert.Equal(["errors.text.tooLong"], (await Refused(Payload(Ours, new string('X', AirportStand.MaxNameLength + 1))))["name"]);
        Assert.Equal(["events:errors.standAirlines"], (await Refused(Payload(Ours, "5") with { Airlines = "XEA, ABCD" }))["airlines"]);
        Assert.Equal(["events:errors.standExcludesUnknown"], (await Refused(Payload(Ours, "5") with { Excludes = "99" }))["excludes"]);
        Assert.Equal(["events:errors.standExcludesItself"], (await Refused(Payload(Ours, "5") with { Excludes = "5" }))["excludes"]);
        Assert.Equal(["events:errors.standHalfPosition"], (await Refused(Payload(Ours, "5") with { Latitude = 10 }))["longitude"]);

        // By name as people read it, and the ones without a size.
        await CreatedAsync(await chief.PostAsJsonAsync(StandEndpoints.Pattern, Payload(Ours, "5") with { Size = StandSize.C }, token), token);
        Assert.Equal([$"{Ours} 1", $"{Ours} 2", $"{Ours} 5", $"{Ours} 10"], await ListedAsync(chief, $"&filter[airportIcao]={Ours}", token));
        Assert.Equal([$"{Ours} 5"], await ListedAsync(chief, $"&filter[airportIcao]={Ours}&filter[size]=C", token));
        Assert.Equal([$"{Ours} 1", $"{Ours} 2", $"{Ours} 10"], await ListedAsync(chief, $"&filter[airportIcao]={Ours}&filter[size]={StandEndpoints.NoSize}", token));

        // Deleted, it leaves the lists of the others too.
        using var deleted = await chief.DeleteAsync($"{StandEndpoints.Pattern}/{first}", token);
        Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);
        Assert.Empty((await StandsAsync(Ours, token)).Single(stand => stand.Name == "2").Excludes);
    }

    // ---- the sizes of the aircraft ------------------------------------------------------------------------------------------------

    /// <summary>
    /// The size of a type is the staff's where they wrote one and an estimate elsewhere, and whoever asks is told which. It has no FIR: the
    /// events department writes it, the chief of a FIR does not reach it.
    /// </summary>
    [Fact]
    public async Task TheSizeOfATypeIsTheStaffsOrAnEstimate()
    {
        var token = TestContext.Current.CancellationToken;
        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var chief = await SignedInAsync(ChiefVid, token);

        async Task<IReadOnlyDictionary<string, AircraftSizeAnswer>> Sizes()
        {
            await using var scope = _factory.Services.CreateAsyncScope();
            return await scope.ServiceProvider.GetRequiredService<AircraftSizing>().OfAsync([Jet, Wide.ToLowerInvariant(), "XE8Z"], token);
        }

        var estimated = await Sizes();
        Assert.Equal([Jet, Wide], estimated.Keys.Order(StringComparer.Ordinal));
        Assert.Equal(new AircraftSizeAnswer(StandSize.C, Estimated: true), estimated[Jet]);

        var written = await CreatedAsync(
            await coordinator.PostAsJsonAsync(AircraftSizeEndpoints.Pattern, new AircraftSizeWriteDto(Jet.ToLowerInvariant(), StandSize.D, default), token),
            token);
        Assert.Equal((Jet, "D", "C"), (Text(written, "aircraftIcao"), Text(written, "size"), Text(written, "estimate")));
        var corrected = await Sizes();
        Assert.Equal(new AircraftSizeAnswer(StandSize.D, Estimated: false), corrected[Jet]);
        Assert.Equal(new AircraftSizeAnswer(StandSize.E, Estimated: true), corrected[Wide]);

        async Task<IReadOnlyDictionary<string, string[]>> Refused(string type) =>
            await RefusedAsync(await coordinator.PostAsJsonAsync(AircraftSizeEndpoints.Pattern, new AircraftSizeWriteDto(type, StandSize.D, default), token), token);
        Assert.Equal(["events:errors.aircraftSizeTwice"], (await Refused(Jet))["aircraftIcao"]);
        Assert.Equal(["events:errors.aircraftUnknown"], (await Refused("XE8Z"))["aircraftIcao"]);

        await ForbiddenAsync(chief.PostAsJsonAsync(AircraftSizeEndpoints.Pattern, new AircraftSizeWriteDto(Wide, StandSize.D, default), token));
        await ForbiddenAsync(chief.GetAsync(AircraftSizeEndpoints.Pattern, token));
        var overview = await OkAsync(await chief.GetAsync(StandEndpoints.AirportsPattern, token), token);
        Assert.Equal((true, false, false), (overview.GetProperty("canEdit").GetBoolean(), overview.GetProperty("canViewSizes").GetBoolean(), overview.GetProperty("canEditSizes").GetBoolean()));
        overview = await OkAsync(await coordinator.GetAsync(StandEndpoints.AirportsPattern, token), token);
        Assert.Equal((true, true, true), (overview.GetProperty("canEdit").GetBoolean(), overview.GetProperty("canViewSizes").GetBoolean(), overview.GetProperty("canEditSizes").GetBoolean()));
    }

    // ---- the requests -------------------------------------------------------------------------------------------------------------

    private static string Table(string icao) => $"{StandEndpoints.AirportsPattern}/{icao}/table";

    private static string Source(string icao) => $"{StandEndpoints.AirportsPattern}/{icao}/source";

    private static AirportStandWriteDto Payload(string airport, string name) =>
        new(airport, name, Size: null, Use: null, Airlines: null, Excludes: null, Closed: false, Note: null, Latitude: null, Longitude: null, RowVersion: default);

    /// <summary>The rows as a spreadsheet copies them: tabs, and quotes round a cell that holds a quote or a line break.</summary>
    private static string Pasted(IEnumerable<IReadOnlyList<string>> rows) =>
        string.Join('\n', rows.Prepend(StandColumns.All).Select(row => string.Join('\t', row.Select(cell =>
            cell.AsSpan().IndexOfAny('"', '\n') < 0 ? cell : $"\"{cell.Replace("\"", "\"\"", StringComparison.Ordinal)}\""))));

    private static string? Text(JsonElement row, string property) => row.GetProperty(property).GetString();

    private static string[] Cells(JsonElement row) => [.. row.EnumerateArray().Select(cell => cell.GetString()!)];

    private static string[] Names(JsonElement update, string group) => Cells(update.GetProperty(group));

    private static (int Added, int Changed, int Unchanged) Counts(JsonElement result) =>
        (result.GetProperty("added").GetInt32(), result.GetProperty("changed").GetInt32(), result.GetProperty("unchanged").GetInt32());

    private static async Task<string[]> ListedAsync(HttpClient client, string query, CancellationToken cancellationToken)
    {
        var page = await OkAsync(await client.GetAsync($"{StandEndpoints.Pattern}?pageSize=100{query}", cancellationToken), cancellationToken);
        return [.. page.GetProperty("items").EnumerateArray().Select(row => $"{Text(row, "airportIcao")} {Text(row, "name")}")];
    }

    private static async Task<string[]> AirportsAsync(HttpClient client, CancellationToken cancellationToken) =>
        [
            .. (await OkAsync(await client.GetAsync(StandEndpoints.AirportsPattern, cancellationToken), cancellationToken))
                .GetProperty("airports").EnumerateArray().Select(airport => Text(airport, "icao")!),
        ];

    private static async Task<(string? Fir, bool CanEdit)> HeadAsync(HttpClient client, string icao, CancellationToken cancellationToken)
    {
        var head = await OkAsync(await client.GetAsync($"{StandEndpoints.AirportsPattern}/{icao}", cancellationToken), cancellationToken);
        return (Text(head, "fir"), head.GetProperty("canEdit").GetBoolean());
    }

    private static Task<JsonElement> CreatedAsync(HttpResponseMessage response, CancellationToken cancellationToken) =>
        AnsweredAsync(response, HttpStatusCode.Created, cancellationToken);

    private static Task<JsonElement> OkAsync(HttpResponseMessage response, CancellationToken cancellationToken) =>
        AnsweredAsync(response, HttpStatusCode.OK, cancellationToken);

    private static async Task<JsonElement> AnsweredAsync(HttpResponseMessage response, HttpStatusCode expected, CancellationToken cancellationToken)
    {
        using (response)
        {
            Assert.True(expected == response.StatusCode, $"{response.StatusCode}: {await response.Content.ReadAsStringAsync(cancellationToken)}");
            return await response.Content.ReadFromJsonAsync<JsonElement>(cancellationToken);
        }
    }

    private static async Task<IReadOnlyDictionary<string, string[]>> RefusedAsync(HttpResponseMessage response, CancellationToken cancellationToken) =>
        (await AnsweredAsync(response, HttpStatusCode.BadRequest, cancellationToken)).GetProperty("errors").Deserialize<Dictionary<string, string[]>>()!;

    private static Task ForbiddenAsync(Task<HttpResponseMessage> request) => StatusAsync(request, HttpStatusCode.Forbidden);

    private static Task ConflictAsync(Task<HttpResponseMessage> request) => StatusAsync(request, HttpStatusCode.Conflict);

    private static async Task StatusAsync(Task<HttpResponseMessage> request, HttpStatusCode expected)
    {
        using var response = await request;
        Assert.True(expected == response.StatusCode, $"{response.RequestMessage?.Method} {response.RequestMessage?.RequestUri}: {response.StatusCode}");
    }

    private async Task<HttpClient> SignedInAsync(int vid, CancellationToken cancellationToken)
    {
        var client = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, HandleCookies = true });
        client.DefaultRequestHeaders.Add("X-Requested-With", "hub");

        using var response = await client.PostAsync(new Uri($"{TestSignInStartupFilter.Path}?vid={vid}", UriKind.Relative), content: null, cancellationToken);
        response.EnsureSuccessStatusCode();

        return client;
    }

    // ---- the write guard, with no endpoint in the way ------------------------------------------------------------------------------

    private async Task<ClaimsPrincipal> IdentityOfAsync(int vid, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var signedIn = (await scope.ServiceProvider.GetRequiredService<UserSyncService>().LoadAsync(vid, cancellationToken))!;

        return new ClaimsPrincipal(HubClaims.BuildIdentity(
            signedIn.User.Vid,
            signedIn.User.FirstName,
            signedIn.User.LastName,
            signedIn.User.Locale ?? Division().DefaultLocale,
            signedIn.User.SecurityStamp,
            signedIn.User.IsSuperadmin,
            signedIn.User.IsStaff,
            signedIn.Positions,
            signedIn.Permissions));
    }

    private async Task<T> AsAsync<T>(ClaimsPrincipal who, Func<IServiceProvider, Task<T>> work)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var accessor = scope.ServiceProvider.GetRequiredService<IHttpContextAccessor>();
        accessor.HttpContext = new DefaultHttpContext { User = who, RequestServices = scope.ServiceProvider };

        try
        {
            return await work(scope.ServiceProvider);
        }
        finally
        {
            accessor.HttpContext = null;
        }
    }

    // ---- rows and people --------------------------------------------------------------------------------------------------------------

    /// <summary>A stand written by the installation, with the FIR the class's directory gives its airport.</summary>
    private async Task<long> StandAsync(string airport, string name, CancellationToken cancellationToken, Action<AirportStand>? with = null)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var stand = new AirportStand { AirportIcao = airport, Name = name, Fir = _airports.Firs[airport] };
        with?.Invoke(stand);
        database.Stands.Add(stand);
        await database.SaveChangesAsync(cancellationToken);
        return stand.Id;
    }

    private async Task<List<AirportStand>> StandsAsync(string airport, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        return await scope.ServiceProvider.GetRequiredService<EventsDbContext>().Stands.AsNoTracking()
            .Where(stand => stand.AirportIcao == airport)
            .OrderBy(stand => stand.Name)
            .ToListAsync(cancellationToken);
    }

    private async Task ForgetAsync(CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var events = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        await events.Stands.Where(stand => Airports.Contains(stand.AirportIcao)).ExecuteDeleteAsync(cancellationToken);
        await events.AircraftSizes.Where(size => size.AircraftIcao == Jet || size.AircraftIcao == Wide).ExecuteDeleteAsync(cancellationToken);

        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        await database.UserGrants.Where(grant => grant.Reason == GrantReason).ExecuteDeleteAsync(cancellationToken);
        await database.UserStaffPositions.Where(position => People.Contains(position.Vid)).ExecuteDeleteAsync(cancellationToken);
    }

    private async Task SeedPersonAsync(int vid, string? position, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        var clock = scope.ServiceProvider.GetRequiredService<IClock>();

        var user = await database.Users.FirstOrDefaultAsync(row => row.Vid == vid, cancellationToken);
        if (user is null)
        {
            user = new HubUser { Vid = vid, CreatedAt = clock.UtcNow };
            database.Users.Add(user);
        }

        user.FirstName = "Test";
        user.LastName = "Stands";
        user.Email = null;
        user.Locale = "en";
        user.IsStaff = position is not null;
        user.IsSuperadmin = false;
        user.SecurityStamp = SuperadminService.NewStamp();
        user.LastLoginAt = clock.UtcNow;
        user.UpdatedAt = clock.UtcNow;

        if (position is not null)
        {
            var parsed = StaffRoleMap.Parse(position, Division().Code, TwoFirs.Ids);
            Assert.NotNull(parsed);
            database.UserStaffPositions.Add(new UserStaffPosition
            {
                Vid = vid,
                Position = parsed.Raw,
                Department = parsed.Department,
                Level = parsed.Level,
                Fir = parsed.Fir,
                SyncedAt = clock.UtcNow,
            });
        }

        await database.SaveChangesAsync(cancellationToken);
    }

    private DivisionOptions Division() => _factory.Services.GetRequiredService<IOptions<DivisionOptions>>().Value;

    /// <summary>The source of this host: what the test says it says.</summary>
    private sealed class InventedSource : IStandSource
    {
        private readonly ConcurrentDictionary<string, StandSourceAnswer> _answers = new(StringComparer.Ordinal);

        public bool HasSource { get; set; } = true;

        public void Says(string icao, params SourceStand[] stands) => Answers(icao, new StandSourceAnswer(StandSourceOutcome.Read, stands, []));

        public void Answers(string icao, StandSourceAnswer answer) => _answers[icao] = answer;

        public Task<StandSourceAnswer> GetAsync(string airportIcao, CancellationToken cancellationToken = default) =>
            Task.FromResult(_answers.GetValueOrDefault(airportIcao) ?? StandSourceAnswer.Without(StandSourceOutcome.NoFile));
    }

    /// <summary>The airports of this host, with the FIR the network gives each now.</summary>
    private sealed class InventedAirports : IAirportDirectory
    {
        public ConcurrentDictionary<string, string?> Firs { get; } = new(
            new Dictionary<string, string?> { [Ours] = Fir, [Theirs] = OtherFir, [Nobodys] = null },
            StringComparer.Ordinal);

        public Task<IReadOnlyList<AirportDto>> SearchAsync(string? text, int limit, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlyList<AirportDto>>([]);

        public Task<IReadOnlyDictionary<string, AirportDto>> FindAsync(IReadOnlyCollection<string> icaos, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlyDictionary<string, AirportDto>>(icaos
                .Where(Firs.ContainsKey)
                .Distinct(StringComparer.Ordinal)
                .ToDictionary(icao => icao, icao => new AirportDto(icao, null, $"Test {icao}", "XX", 10, 20, null, Firs[icao]), StringComparer.Ordinal));

        public Task<IReadOnlySet<string>> KnownCountriesAsync(IReadOnlyCollection<string> countryIds, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlySet<string>>(new HashSet<string>());
    }

    /// <summary>The aircraft of this host: one of the medium category and one of the heavy.</summary>
    private sealed class TwoTypes : IAircraftTypeDirectory
    {
        private static readonly Dictionary<string, string> Categories = new(StringComparer.Ordinal) { [Jet] = "M", [Wide] = "H" };

        public Task<IReadOnlyList<AircraftTypeDto>> SearchAsync(string? text, int limit, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlyList<AircraftTypeDto>>([]);

        public Task<IReadOnlyList<string>> UnknownAsync(IReadOnlyCollection<string> codes, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlyList<string>>([.. codes.Where(code => !Categories.ContainsKey(code))]);

        public Task<IReadOnlyDictionary<string, string>> WakeCategoriesAsync(IReadOnlyCollection<string> codes, CancellationToken cancellationToken = default) =>
            Task.FromResult<IReadOnlyDictionary<string, string>>(
                Categories.Where(type => codes.Contains(type.Key)).ToDictionary(type => type.Key, type => type.Value, StringComparer.Ordinal));
    }

    /// <summary>The airspace of this host: two FIRs of the test's own.</summary>
    private sealed class TwoFirs : IFirDirectory
    {
        public static readonly IReadOnlySet<string> Ids = new HashSet<string>([Fir, OtherFir], StringComparer.OrdinalIgnoreCase);

        public Task<IReadOnlySet<string>> GetFirIdsAsync(CancellationToken cancellationToken = default) => Task.FromResult(Ids);

        public Task<IvaoAirspace> GetAirspaceAsync(CancellationToken cancellationToken = default) =>
            Task.FromResult(new IvaoAirspace(Ids, new HashSet<string>(StringComparer.OrdinalIgnoreCase)));

        public void Invalidate()
        {
        }
    }
}
