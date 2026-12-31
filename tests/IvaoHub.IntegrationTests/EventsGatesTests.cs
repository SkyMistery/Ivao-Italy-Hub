using System.Data.Common;
using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Security.Claims;
using System.Text.Json;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Bookings;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Export;
using IvaoHub.Modules.Events.Public;
using IvaoHub.Modules.Events.Staff;
using IvaoHub.Modules.Events.Stands;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The gates given to the flights of an event (phase 8.4; design of phase 8, §3–§5; note 2026-12-26-chi-assegna-i-gate-e-dove-stanno), through
/// the real host with the division file of this repository — its grants to the events department and to the team of a FIR:
/// <list type="bullet">
/// <item>the chief of a FIR gives gates and closes stands at their airports alone, a flight between two of them having two; a grant on one event
/// reaches that event's;</item>
/// <item>nobody who holds the gates alone reads who booked, not even as a number;</item>
/// <item>the gate that counts is one in every read, and a proposal is in none but the staff's section;</item>
/// <item>a gate stops counting with its booking, or when its flight goes elsewhere, and the next save takes it away;</item>
/// <item>two people on one flight: the second is told; two hundred flights are read with the queries of two.</item>
/// </list>
/// <para>The airports, the FIRs, the stands and the aircraft are the class's own. The people are 761811–761817; the pilots alone have an
/// address, which the reminder needs.</para>
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed partial class EventsGatesTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private const int CoordinatorVid = 761811;
    private const int ChiefVid = 761812;
    private const int AssistantChiefVid = 761813;
    private const int OneEventVid = 761814;
    private const int PilotVid = 761815;
    private const int OtherPilotVid = 761816;
    private const int SecondChiefVid = 761817;

    private static readonly int[] People = [CoordinatorVid, ChiefVid, AssistantChiefVid, OneEventVid, PilotVid, OtherPilotVid, SecondChiefVid];

    private const string PilotSurname = "Gatesflyer";

    private const string Fir = "XXAA";
    private const string OtherFir = "XXBB";

    // An airport in each FIR, one the network gives no FIR, and one that is of no event.
    private const string Ours = "XXA9";
    private const string Theirs = "XXB9";
    private const string Nobodys = "XXN9";
    private const string Away = "XXZ9";

    private static readonly string[] Airports = [Ours, Theirs, Nobodys, Away];

    private const string Jet = "XE9J";
    private const string Wide = "XE9W";

    private const string SlugStem = "evt-test-8-4";

    private const string GrantReason = "evt-test-8-4";

    private static readonly DateTime Start = DateTime.SpecifyKind(DateTime.UtcNow.Date.AddDays(20).AddHours(17), DateTimeKind.Utc);

    private HubWebApplicationFactory _hub = null!;
    private WebApplicationFactory<Program> _factory = null!;

    public async ValueTask InitializeAsync()
    {
        _hub = new HubWebApplicationFactory(mariaDb.ConnectionString, useIvaoFixtures: true);
        _factory = _hub.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
        {
            services.AddScoped<IFirDirectory, TwoFirs>();
            services.AddSingleton<IAirportDirectory, InventedAirports>();
            services.AddSingleton<IAircraftTypeDirectory, TwoTypes>();
        }));
        var token = TestContext.Current.CancellationToken;

        await ForgetAsync(token);
        await SeedPersonAsync(CoordinatorVid, $"{Division().Code}-EC", token);
        await SeedPersonAsync(ChiefVid, $"{Fir}-CH", token);
        await SeedPersonAsync(SecondChiefVid, $"{Fir}-ACH", token);
        await SeedPersonAsync(AssistantChiefVid, $"{OtherFir}-ACH", token);
        await SeedPersonAsync(OneEventVid, position: null, token);
        await SeedPersonAsync(PilotVid, position: null, token);
        await SeedPersonAsync(OtherPilotVid, position: null, token);
    }

    public async ValueTask DisposeAsync()
    {
        await ForgetAsync(CancellationToken.None);
        await _factory.DisposeAsync();
        await _hub.DisposeAsync();
    }

    // ---- who writes which ---------------------------------------------------------------------------------------------------

    /// <summary>
    /// A flight between two airports of the event has two gates, in two FIRs: each chief gives the one at their airport, and is refused at the
    /// other's and at the airport without a FIR, where the events department gives it. The board, the numbers, the lists, the closures and the
    /// write guard say the same.
    /// </summary>
    [Fact]
    public async Task EachChiefGivesTheGatesOfTheirAirportsAndTheEventsDepartmentAllOfThem()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("firs", token, airports: [Ours, Theirs, Nobodys]);
        var between = await SlotAsync(id, "TST901", Ours, Theirs, Start, token);
        var nobodys = await SlotAsync(id, "TST902", Nobodys, Away, Start, token);
        foreach (var airport in new[] { Ours, Theirs, Nobodys })
        {
            await StandAsync(airport, "B1", token);
        }

        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var assistant = await SignedInAsync(AssistantChiefVid, token);

        var ours = await CreatedAsync(await GiveAsync(chief, between, Ours.ToLowerInvariant(), "b1", token), token);
        Assert.Equal((Ours, "B1", Fir, "Confirmed", id), (Text(ours, "airportIcao"), Text(ours, "stand"), Text(ours, "fir"), Text(ours, "state"), Long(ours, "eventId")));
        await ForbiddenAsync(GiveAsync(chief, between, Theirs, "B1", token));
        await ForbiddenAsync(GiveAsync(chief, nobodys, Nobodys, "B1", token));

        var theirs = await CreatedAsync(await GiveAsync(assistant, between, Theirs, "B1", token), token);
        await CreatedAsync(await GiveAsync(coordinator, nobodys, Nobodys, "B1", token), token);

        // Not theirs to change nor to take away; theirs, both.
        var address = $"{GateEndpoints.AssignmentsPattern}/{Long(theirs, "id")}";
        await ForbiddenAsync(chief.GetAsync(address, token));
        await ForbiddenAsync(chief.PutAsJsonAsync(address, Gate(between, Theirs, "B2"), token));
        await ForbiddenAsync(chief.DeleteAsync(address, token));

        // The closures, the same.
        await CreatedAsync(await chief.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Ours, "B1"), token), token);
        await ForbiddenAsync(chief.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Theirs, "B1"), token));
        await CreatedAsync(await assistant.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Theirs, "B1"), token), token);

        foreach (var pattern in new[] { GateEndpoints.AssignmentsPattern, GateEndpoints.ClosuresPattern })
        {
            Assert.Equal([Ours], await ListedAsync(chief, pattern, id, token));
            Assert.Equal([Theirs], await ListedAsync(assistant, pattern, id, token));
        }

        Assert.Equal([Ours, Theirs, Nobodys], await ListedAsync(coordinator, GateEndpoints.AssignmentsPattern, id, token));

        // One flight between two airports is one flight of the event, and one at each of them; and only the airports read are counted.
        Assert.Equal((2, 0), await NumbersAsync(coordinator, id, token));
        Assert.Equal((1, 0), await NumbersAsync(chief, id, token));

        // The section: the airports each reads, and whether they write there.
        Assert.Equal([(Ours, true)], await AirportsAsync(chief, id, token));
        Assert.Equal([(Ours, true), (Theirs, true), (Nobodys, true)], await AirportsAsync(coordinator, id, token));
        await ForbiddenAsync(chief.GetAsync(Board(id, Theirs), token));
        await StatusAsync(chief.GetAsync(Board(id, Away), token), HttpStatusCode.NotFound);
        var flight = Assert.Single((await OkAsync(await chief.GetAsync(Board(id, Ours), token), token)).GetProperty("flights").EnumerateArray());
        Assert.Equal(("B1", "B1", "Confirmed", true), (Text(flight, "gate"), Text(flight, "stand"), Text(flight, "origin"), flight.GetProperty("editable").GetBoolean()));

        // The write guard, with no endpoint in the way.
        var identity = await IdentityOfAsync(ChiefVid, token);
        foreach (var fir in new[] { OtherFir, null })
        {
            var refused = await Assert.ThrowsAsync<ForbiddenDomainException>(() => AsAsync(identity, async services =>
            {
                var database = services.GetRequiredService<EventsDbContext>();
                database.StandClosures.Add(new EventStandClosure { EventId = id, AirportIcao = Theirs, Stand = "B1", Fir = fir, OwnerDepartment = Department.ED, OwnerDepartmentMask = DepartmentMask.Of(Department.ED) });
                return await database.SaveChangesAsync(token);
            }));
            Assert.Equal(EventsPermissions.GatesEdit, refused.Permission);
        }

        // Taken away: the flight has none.
        using var deleted = await chief.DeleteAsync($"{GateEndpoints.AssignmentsPattern}/{Long(ours, "id")}", token);
        Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);
        flight = Assert.Single((await OkAsync(await chief.GetAsync(Board(id, Ours), token), token)).GetProperty("flights").EnumerateArray());
        Assert.Equal(JsonValueKind.Null, flight.GetProperty("gate").ValueKind);
    }

    /// <summary>A grant on one event gives that event's gates at every airport of it, and neither another event's nor the stands.</summary>
    [Fact]
    public async Task AGrantOnOneEventReachesItsGatesAndNoOthers()
    {
        var token = TestContext.Current.CancellationToken;
        var theirs = await EventAsync("granted", token);
        var other = await EventAsync("other", token);
        var slot = await SlotAsync(theirs, "TST901", Ours, Away, Start, token);
        var otherSlot = await SlotAsync(other, "TST901", Ours, Away, Start, token);
        await StandAsync(Ours, "B1", token);
        await GrantAsync(OneEventVid, Event.ScopeOf(theirs), token);

        using var scoped = await SignedInAsync(OneEventVid, token);
        await CreatedAsync(await GiveAsync(scoped, slot, Ours, "B1", token), token);
        await CreatedAsync(await scoped.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(theirs, Ours, "B1"), token), token);
        await ForbiddenAsync(GiveAsync(scoped, otherSlot, Ours, "B1", token));
        await ForbiddenAsync(scoped.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(other, Ours, "B1"), token));

        var heads = await OkAsync(await scoped.GetAsync($"{GateEndpoints.EventsPattern}?q={SlugStem}", token), token);
        Assert.Equal(theirs, Long(Assert.Single(heads.GetProperty("items").EnumerateArray()), "id"));
        await ForbiddenAsync(scoped.GetAsync($"{GateEndpoints.EventsPattern}/{other}", token));
        await ForbiddenAsync(scoped.GetAsync(Board(other, Ours), token));
        Assert.Single((await OkAsync(await scoped.GetAsync(Choice(theirs, Ours, slot), token), token)).GetProperty("offers").EnumerateArray());

        var menu = (await scoped.GetFromJsonAsync<JsonElement>("/api/me", token)).GetProperty("navigation").GetProperty("staff").GetRawText();
        Assert.Contains("/staff/events/gates", menu, StringComparison.Ordinal);
        Assert.DoesNotContain("/staff/events/stands", menu, StringComparison.Ordinal);

        using var member = await SignedInAsync(PilotVid, token);
        await ForbiddenAsync(member.GetAsync(GateEndpoints.EventsPattern, token));
        await ForbiddenAsync(member.GetAsync(Board(theirs, Ours), token));
        await ForbiddenAsync(GiveAsync(member, slot, Ours, "B1", token));
    }

    // ---- who booked -----------------------------------------------------------------------------------------------------------

    /// <summary>
    /// Whoever holds the gates and not the bookings reads «booked» and «same pilot», and nothing of whose: neither the number nor the name is
    /// anywhere in what the server sends, warnings and offers included.
    /// </summary>
    [Fact]
    public async Task TheSectionSaysBookedAndSamePilotAndNeverWho()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("who", token, privateSlots: true);
        var arrival = await SlotAsync(id, "TST901", Away, Ours, Start, token, rotation: 1);
        var departure = await SlotAsync(id, "TST902", Ours, Away, Start.AddHours(3), token, rotation: 2);
        var free = await SlotAsync(id, "TST903", Ours, Away, Start.AddHours(3), token);
        var landing = await PrivateSlotAsync(id, arrival: true, Start.AddHours(1), token);
        var leaving = await PrivateSlotAsync(id, arrival: false, Start.AddHours(3), token);
        await PrivateSlotAsync(id, arrival: false, Start.AddHours(4), token);
        await BookAsync(id, arrival, PilotVid, token);
        await BookAsync(id, departure, PilotVid, token);
        var paired = await BookAsync(id, leaving, OtherPilotVid, token, "TSTPRV2", Start.AddHours(5));
        await BookAsync(id, landing, OtherPilotVid, token, "TSTPRV1", Start.AddHours(-1), paired);
        await StandAsync(Ours, "B1", token);

        using var chief = await SignedInAsync(ChiefVid, token);
        await CreatedAsync(await GiveAsync(chief, arrival, Ours, "B1", token), token);
        await CreatedAsync(await GiveAsync(chief, departure, Ours, "B1", token), token);
        await CreatedAsync(await GiveAsync(chief, free, Ours, "B1", token), token);

        var said = new List<string>();
        foreach (var address in new[]
                 {
                     $"{GateEndpoints.EventsPattern}?q={SlugStem}", $"{GateEndpoints.EventsPattern}/{id}", Board(id, Ours), Choice(id, Ours, free),
                     $"{GateEndpoints.AssignmentsPattern}?filter[eventId]={id}", $"{GateEndpoints.ClosuresPattern}?filter[eventId]={id}",
                 })
        {
            using var response = await chief.GetAsync(address, token);
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            said.Add(await response.Content.ReadAsStringAsync(token));
        }

        Assert.All(said, text =>
        {
            foreach (var pilot in new[] { PilotVid, OtherPilotVid })
            {
                Assert.DoesNotContain(pilot.ToString(CultureInfo.InvariantCulture), text, StringComparison.Ordinal);
            }

            Assert.DoesNotContain(PilotSurname, text, StringComparison.OrdinalIgnoreCase);
        });
        await ForbiddenAsync(chief.GetAsync($"{BookingEndpoints.StaffPattern}?filter[eventId]={id}", token));

        // What it does say. The private slot nobody booked is a time, and no flight.
        var flights = (await OkAsync(await chief.GetAsync(Board(id, Ours), token), token)).GetProperty("flights").EnumerateArray().ToDictionary(row => Text(row, "callsign")!);
        Assert.Equal(["TST901", "TST902", "TST903", "TSTPRV1", "TSTPRV2"], flights.Keys.Order(StringComparer.Ordinal));
        Assert.Equal((true, false), (flights["TST901"].GetProperty("booked").GetBoolean(), flights["TST903"].GetProperty("booked").GetBoolean()));
        foreach (var (one, with) in new[] { ("TST901", "TST902"), ("TST902", "TST901"), ("TSTPRV1", "TSTPRV2") })
        {
            var stay = flights[one].GetProperty("stay");
            Assert.Equal((with, true), (Text(stay, "callsign"), stay.GetProperty("samePilot").GetBoolean()));
        }

        // One stay of three hours, told once to the flight that is in its way, and once to each of the two.
        Assert.Equal(["SameStand TST901"], Warnings(flights["TST903"]));
        Assert.Equal(["SameStand TST903"], Warnings(flights["TST901"]));

        // Another pilot takes the second leg: two aircraft, and nobody moved.
        await MoveBookingAsync(departure, OtherPilotVid, token);
        flights = (await OkAsync(await chief.GetAsync(Board(id, Ours), token), token)).GetProperty("flights").EnumerateArray().ToDictionary(row => Text(row, "callsign")!);
        Assert.Equal(JsonValueKind.Null, flights["TST901"].GetProperty("stay").ValueKind);
        Assert.Empty(Warnings(flights["TST901"]));
        Assert.Equal(["SameStand TST902"], Warnings(flights["TST903"]));
    }

    // ---- the gate that counts -------------------------------------------------------------------------------------------------

    /// <summary>
    /// The five reads say one gate. The sheet's, until another is confirmed over it — then that one, to the pilot too; a proposal is in none of
    /// them. A gate given to a flight the sheet gives none is the staff's and the export's, and not the pilot's until 8.7.
    /// </summary>
    [Fact]
    public async Task EveryReadTellsTheGateThatCounts()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("reads", token);
        var written = await SlotAsync(id, "TST901", Ours, Away, Start, token, stand: "S1");
        var bare = await SlotAsync(id, "TST902", Ours, Away, Start.AddHours(4), token);
        await BookAsync(id, written, PilotVid, token);
        await BookAsync(id, bare, PilotVid, token);
        foreach (var stand in new[] { "S1", "S2", "S3" })
        {
            await StandAsync(Ours, stand, token);
        }

        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var pilot = await SignedInAsync(PilotVid, token);

        await SaidAsync(["S1", null], ["S1", null]);

        await ProposeAsync(id, written, "S2", token);
        await ProposeAsync(id, bare, "S3", token);
        await SaidAsync(["S1", null], ["S1", null]);
        await WrittenAsync(null, null);
        var section = (await OkAsync(await coordinator.GetAsync(Board(id, Ours), token), token)).GetProperty("flights").EnumerateArray().ToList();
        Assert.Equal([("S2", "Proposed", "S1"), ("S3", "Proposed", null)], section.Select(row => (Text(row, "gate")!, Text(row, "origin")!, Text(row, "sheetGate"))));

        // Saving a proposal in its form confirms it.
        foreach (var row in section)
        {
            var saved = await OkAsync(
                await coordinator.PutAsJsonAsync(
                    $"{GateEndpoints.AssignmentsPattern}/{Long(row, "assignmentId")}",
                    Gate(Long(row, "slotId"), Ours, Text(row, "gate")!) with { RowVersion = row.GetProperty("rowVersion").GetDateTime() },
                    token),
                token);
            Assert.Equal("Confirmed", Text(saved, "state"));
        }

        await SaidAsync(staff: ["S2", "S3"], pilots: ["S2", null]);
        await WrittenAsync("S2", "S3");

        // Who writes the slots: the sheet as they wrote it, and beside it the gate everybody reads in its place.
        async Task WrittenAsync(params string?[] confirmed)
        {
            var list = (await OkAsync(await coordinator.GetAsync($"{EventSlotEndpoints.Pattern}?filter[eventId]={id}", token), token)).GetProperty("items");
            Assert.Equal(["S1", null], Column(list, "stand"));
            Assert.Equal(confirmed, Column(list, "confirmedGate"));
            Assert.Equal(confirmed[0], Text(await OkAsync(await coordinator.GetAsync($"{EventSlotEndpoints.Pattern}/{written}", token), token), "confirmedGate"));
        }

        async Task SaidAsync(string?[] staff, string?[] pilots)
        {
            var list = await OkAsync(await coordinator.GetAsync($"{BookingEndpoints.StaffPattern}?filter[eventId]={id}", token), token);
            Assert.Equal(staff, Column(list.GetProperty("items"), "stand"));
            Assert.Equal(staff, await ExportedAsync(coordinator, "reads", token));

            var page = await OkAsync(await pilot.GetAsync($"{PublicEventEndpoints.Pattern}/{Slug("reads")}", token), token);
            Assert.Equal(pilots, Column(page.GetProperty("slots"), "stand"));
            var mine = await OkAsync(await pilot.GetAsync(BookingEndpoints.MinePattern, token), token);
            Assert.Equal(pilots, Column(mine, "stand"));

            var mail = await RemindedAsync(id, token);
            foreach (var gate in new[] { "S1", "S2", "S3" })
            {
                Assert.Equal(pilots.Contains(gate), mail.Contains($"stand {gate}", StringComparison.Ordinal));
            }
        }
    }

    /// <summary>
    /// A pilot withdraws while the staff is giving their flight a gate: refused, since it was chosen for them. A gate given before stops counting
    /// by itself, and the next save takes it away — also when the slot has another booking, whose gate takes its place.
    /// </summary>
    [Fact]
    public async Task AWithdrawnBookingTakesItsGateOutOfTheCount()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("withdrawn", token, privateSlots: true);
        var first = await PrivateSlotAsync(id, arrival: true, Start, token);
        var second = await PrivateSlotAsync(id, arrival: true, Start.AddHours(2), token);
        var third = await SlotAsync(id, "TST903", Ours, Away, Start.AddHours(4), token);
        var booking = await BookAsync(id, first, PilotVid, token, "TSTPRV1", Start.AddHours(-1));
        var kept = await BookAsync(id, second, PilotVid, token, "TSTPRV2", Start.AddHours(1).AddMinutes(-30));
        await StandAsync(Ours, "B1", token);

        using var chief = await SignedInAsync(ChiefVid, token);
        using var pilot = await SignedInAsync(PilotVid, token);

        // Given for a booking, and for no other nor for none.
        Assert.Equal(["events:errors.gateBookedAgain"], (await RefusedAsync(await GiveAsync(chief, first, Ours, "B1", token), token))["stand"]);
        await CreatedAsync(await GiveAsync(chief, first, Ours, "B1", token, booking), token);
        await CreatedAsync(await GiveAsync(chief, second, Ours, "B1", token, kept), token);
        Assert.Equal(["TSTPRV1", "TSTPRV2", "TST903"], Column(await FlightsAsync(chief, id, token), "callsign"));

        using (var withdrawn = await pilot.DeleteAsync($"{BookingEndpoints.MinePattern}/{booking}", token))
        {
            Assert.True(withdrawn.IsSuccessStatusCode, $"{withdrawn.StatusCode}");
        }

        // The row is there and says nothing; a change of it is refused.
        var left = Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == first);
        Assert.Equal(["TSTPRV2", "TST903"], Column(await FlightsAsync(chief, id, token), "callsign"));
        Assert.Equal(
            ["events:errors.gateNobodyBooked"],
            (await RefusedAsync(await chief.PutAsJsonAsync($"{GateEndpoints.AssignmentsPattern}/{left.Id}", Gate(first, Ours, "B1"), token), token))["stand"]);
        Assert.Equal(["events:errors.gateNobodyBooked"], (await RefusedAsync(await GiveAsync(chief, first, Ours, "B1", token, booking), token))["stand"]);

        // Another pilot books it: a flight without a gate, whose gate takes the place of the one left.
        var again = await BookAsync(id, first, OtherPilotVid, token, "TSTPRV9", Start.AddHours(-2));
        var row = (await FlightsAsync(chief, id, token)).EnumerateArray().Single(flight => Text(flight, "callsign") == "TSTPRV9");
        Assert.Equal((JsonValueKind.Null, again), (row.GetProperty("gate").ValueKind, Long(row, "bookingId")));
        await CreatedAsync(await GiveAsync(chief, first, Ours, "B1", token, again), token);
        Assert.Equal(again, Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == first).BookingId);

        // One the network's old FIR of the airport was written on holds the place too, and is not our chief's to take away: they are told whose it is.
        await ChangeGateAsync(first, gate => (gate.Fir, gate.BookingId) = (OtherFir, booking), token);
        Assert.Equal(["events:errors.gateOfAnotherFir"], (await RefusedAsync(await GiveAsync(chief, first, Ours, "B1", token, again), token))["stand"]);
        using (var coordinator = await SignedInAsync(CoordinatorVid, token))
        {
            await CreatedAsync(await GiveAsync(coordinator, first, Ours, "B1", token, again), token);
        }

        Assert.Equal((Fir, again), Assert.Single((await GatesAsync(id, token)).Where(gate => gate.SlotId == first).Select(gate => (gate.Fir, gate.BookingId!.Value))));

        // And one left behind goes with the next save of any gate of the event.
        using (var withdrawn = await pilot.DeleteAsync($"{BookingEndpoints.MinePattern}/{kept}", token))
        {
            Assert.True(withdrawn.IsSuccessStatusCode, $"{withdrawn.StatusCode}");
        }

        await CreatedAsync(await GiveAsync(chief, third, Ours, "B1", token), token);
        Assert.Equal([first, third], (await GatesAsync(id, token)).Select(gate => gate.SlotId).Order());
    }

    /// <summary>
    /// The staff of the bookings, who need not hold the gates, change a slot: a gate at an airport the flight no longer touches stops counting,
    /// one at new hours stays; a slot deleted takes its gates with it, and an event its gates and its closures. The copy of an event has none.
    /// </summary>
    [Fact]
    public async Task AChangeOfTheSlotADeletionAndACopyLeaveNoGateBehind()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("changes", token, airports: [Ours, Theirs]);
        var slot = await SlotAsync(id, "TST901", Ours, Theirs, Start, token, stand: "S1");
        var other = await SlotAsync(id, "TST902", Ours, Away, Start.AddHours(3), token);
        await StandAsync(Ours, "B1", token);
        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var chief = await SignedInAsync(ChiefVid, token);
        // Over a gate of the sheet only by who read it: one who read another, or none, is told.
        foreach (var read in new[] { null, "S0" })
        {
            Assert.Equal(["events:errors.gateSheetChanged"], (await RefusedAsync(await GiveAsync(coordinator, slot, Ours, "B1", token, sheet: read), token))["stand"]);
        }

        await CreatedAsync(await GiveAsync(coordinator, slot, Ours, "B1", token, sheet: "S1"), token);
        await CreatedAsync(await GiveAsync(coordinator, slot, Theirs, "C1", token), token);
        await CreatedAsync(await GiveAsync(coordinator, other, Ours, "B1", token), token);
        await CreatedAsync(await coordinator.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Ours, "B1"), token), token);

        var copy = await CreatedAsync(
            await coordinator.PostAsJsonAsync($"{EventEndpoints.Pattern}/{id}/duplicate", new { startsAtUtc = Start.AddDays(7), slug = Slug("copy"), publicSlots = true }, token),
            token);
        var copyId = Long(copy.GetProperty("event"), "id");
        Assert.Empty(await GatesAsync(copyId, token));
        Assert.Empty(await ClosuresAsync(copyId, token));
        Assert.Equal(["S1", null], (await SlotsAsync(copyId, token)).Select(row => row.Stand));

        // Later, and to another airport: the gate at ours stays and counts, the one at theirs does not.
        await ChangeSlotAsync(slot, row => (row.OffBlockUtc, row.ArrivalIcao) = (Start.AddMinutes(20), Away), token);
        Assert.Equal(["B1", "B1"], Column(await FlightsAsync(chief, id, token), "gate"));
        Assert.Equal(0, (await OkAsync(await coordinator.GetAsync(Board(id, Theirs), token), token)).GetProperty("flights").GetArrayLength());
        Assert.Equal(3, (await GatesAsync(id, token)).Count);

        // The chief of our FIR may not take the other's gate away, and is not stopped by it; the events department does.
        var first = Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == other);
        await OkAsync(await chief.PutAsJsonAsync($"{GateEndpoints.AssignmentsPattern}/{first.Id}", Gate(other, Ours, "B1"), token), token);
        Assert.Equal(3, (await GatesAsync(id, token)).Count);
        await OkAsync(await coordinator.PutAsJsonAsync($"{GateEndpoints.AssignmentsPattern}/{first.Id}", Gate(other, Ours, "B1"), token), token);
        Assert.Equal([Ours, Ours], (await GatesAsync(id, token)).Select(gate => gate.AirportIcao));

        using (var deleted = await coordinator.DeleteAsync($"{EventSlotEndpoints.Pattern}/{other}", token))
        {
            Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);
        }

        Assert.Equal([slot], (await GatesAsync(id, token)).Select(gate => gate.SlotId));

        using (var deleted = await coordinator.DeleteAsync($"{EventEndpoints.Pattern}/{id}", token))
        {
            Assert.True(deleted.StatusCode == HttpStatusCode.NoContent, await deleted.Content.ReadAsStringAsync(token));
        }

        Assert.Empty(await GatesAsync(id, token));
        Assert.Empty(await ClosuresAsync(id, token));
    }

    // ---- two people, and many flights --------------------------------------------------------------------------------------------

    [Fact]
    public async Task TwoPeopleOnOneFlightTheSecondIsTold()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("two", token);
        var slot = await SlotAsync(id, "TST901", Ours, Away, Start, token);
        await StandAsync(Ours, "B1", token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var second = await SignedInAsync(SecondChiefVid, token);

        var given = await CreatedAsync(await GiveAsync(chief, slot, Ours, "B1", token), token);
        await ConflictAsync(GiveAsync(second, slot, Ours, "B2", token));

        var address = $"{GateEndpoints.AssignmentsPattern}/{Long(given, "id")}";
        var change = Gate(slot, Ours, "B2") with { RowVersion = given.GetProperty("rowVersion").GetDateTime() };
        await OkAsync(await second.PutAsJsonAsync(address, change, token), token);
        await ConflictAsync(chief.PutAsJsonAsync(address, change with { Stand = "B3" }, token));
        Assert.Equal("B2", Assert.Single(await GatesAsync(id, token)).Stand);
    }

    /// <summary>The queries of the section do not grow with the flights: one airport, one flight's choice and the list of the events.</summary>
    [Fact]
    public async Task TwoHundredFlightsAreReadWithTheQueriesOfTwo()
    {
        var token = TestContext.Current.CancellationToken;
        await StandAsync(Ours, "B1", token);
        var few = await EventAsync("few", token);
        var many = await EventAsync("many", token);
        var fewFirst = (await ManySlotsAsync(few, 2, token))[0];
        var manyFirst = (await ManySlotsAsync(many, 200, token))[0];
        var identity = await IdentityOfAsync(CoordinatorVid, token);

        foreach (var (small, large) in new[]
                 {
                     (Board(few, Ours), Board(many, Ours)),
                     (Choice(few, Ours, fewFirst), Choice(many, Ours, manyFirst)),
                     ($"{GateEndpoints.EventsPattern}/{few}", $"{GateEndpoints.EventsPattern}/{many}"),
                     ($"{GateEndpoints.EventsPattern}?q={Slug("few")}", $"{GateEndpoints.EventsPattern}?q={Slug("many")}"),
                 })
        {
            Assert.Equal(await QueriesAsync(small), await QueriesAsync(large));
        }

        async Task<int> QueriesAsync(string address)
        {
            var counter = new CountedCommands();
            await using var factory = _factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
                services.ConfigureDbContext<EventsDbContext>(options => options.AddInterceptors(counter))));
            using var client = await SignedInAsync(CoordinatorVid, token, factory);
            await OkAsync(await client.GetAsync(address, token), token);
            counter.Count = 0;
            await OkAsync(await client.GetAsync(address, token), token);
            Assert.InRange(counter.Count, 1, 20);
            return counter.Count;
        }
    }

    // ---- what is refused ---------------------------------------------------------------------------------------------------------

    /// <summary>
    /// Nothing wrong with a gate is refused — a stand taken, closed, too small or unknown is a warning —; what is: a flight that is not at the
    /// airport, a closure of no stand or in hours of another day, and any write on an event cancelled or over.
    /// </summary>
    [Fact]
    public async Task AGateIsWarnedAboutAndNeverRefusedForWhatIsWrongWithIt()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("refused", token);
        var jet = await SlotAsync(id, "TST901", Ours, Away, Start, token);
        var wide = await SlotAsync(id, "TST902", Ours, Away, Start, token, type: Wide);
        await StandAsync(Ours, "B1", token, stand => (stand.Size, stand.Closed) = (StandSize.C, true));
        await StandAsync(Ours, "B2", token, stand => stand.Excludes = ["B1"]);
        using var chief = await SignedInAsync(ChiefVid, token);

        await CreatedAsync(await chief.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Ours, "b1") with { FromUtc = Start.AddHours(-2) }, token), token);
        await CreatedAsync(await GiveAsync(chief, wide, Ours, "B1", token), token);
        await CreatedAsync(await GiveAsync(chief, jet, Ours, "Z9", token), token);

        var flights = (await FlightsAsync(chief, id, token)).EnumerateArray().ToDictionary(row => Text(row, "callsign")!);
        Assert.Equal(["AircraftTooLarge ", "StandClosed ", "StandClosedThen "], Warnings(flights["TST902"]));
        Assert.Equal(["StandUnknown "], Warnings(flights["TST901"]));
        var tooLarge = flights["TST902"].GetProperty("warnings")[0];
        Assert.Equal(("E", "C", true), (Text(tooLarge, "aircraftSize"), Text(tooLarge, "standSize"), tooLarge.GetProperty("estimated").GetBoolean()));

        // What the form offers says it before it is chosen: nothing is free of warnings here.
        var offers = (await OkAsync(await chief.GetAsync(Choice(id, Ours, jet), token), token)).GetProperty("offers").EnumerateArray()
            .ToDictionary(offer => Text(offer, "stand")!, Warnings);
        Assert.Equal(["IncompatibleStand TST902"], offers["B2"]);
        Assert.Contains("SameStand TST902", offers["B1"]);

        Assert.Equal(["events:errors.gateFlightElsewhere"], (await RefusedAsync(await GiveAsync(await SignedInAsync(CoordinatorVid, token), jet, Theirs, "B1", token), token))["stand"]);
        Assert.Equal(["events:errors.slotGone"], (await RefusedAsync(await GiveAsync(chief, long.MaxValue, Ours, "B1", token), token))["slotId"]);
        Assert.Equal(["errors.required"], (await RefusedAsync(await GiveAsync(chief, jet, Ours, " ", token), token))["stand"]);

        async Task<IReadOnlyDictionary<string, string[]>> NotClosed(EventStandClosureWriteDto closure) =>
            await RefusedAsync(await chief.PostAsJsonAsync(GateEndpoints.ClosuresPattern, closure, token), token);
        Assert.Equal(["events:errors.closureStandUnknown"], (await NotClosed(Closure(id, Ours, "Z9")))["stand"]);
        using (var coordinator = await SignedInAsync(CoordinatorVid, token))
        {
            Assert.Equal(
                ["events:errors.closureElsewhere"],
                (await RefusedAsync(await coordinator.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Theirs, "B1"), token), token))["stand"]);
        }

        Assert.Equal(["events:errors.closureOutside"], (await NotClosed(Closure(id, Ours, "B1") with { FromUtc = Start.AddDays(1) }))["fromUtc"]);
        Assert.Equal(
            ["events:errors.closureEndsBeforeItStarts"],
            (await NotClosed(Closure(id, Ours, "B1") with { FromUtc = Start, ToUtc = Start }))["toUtc"]);

        // Cancelled, and then over: read, and written no more.
        foreach (var (key, change) in new (string, Action<Event>)[]
                 {
                     ("events:errors.gatesOnCancelledEvent", row => row.CancelledAt = DateTime.UtcNow),
                     ("events:errors.gatesOnEventOver", row => (row.CancelledAt, row.StartsAtUtc, row.EndsAtUtc) = (null, Start.AddDays(-40), Start.AddDays(-39))),
                 })
        {
            await ChangeEventAsync(id, change, token);
            var given = Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == jet);
            Assert.Equal([key], (await RefusedAsync(await chief.PutAsJsonAsync($"{GateEndpoints.AssignmentsPattern}/{given.Id}", Gate(jet, Ours, "B2"), token), token))["stand"]);
            Assert.Equal([key], (await NotClosed(Closure(id, Ours, "B2")))["stand"]);
            var closure = Assert.Single(await ClosuresAsync(id, token));
            foreach (var address in new[] { $"{GateEndpoints.AssignmentsPattern}/{given.Id}", $"{GateEndpoints.ClosuresPattern}/{closure.Id}" })
            {
                Assert.Equal([key], (await RefusedAsync(await chief.DeleteAsync(address, token), token))["id"]);
            }

            Assert.Equal(2, (await GatesAsync(id, token)).Count);
            Assert.Single(await ClosuresAsync(id, token));

            Assert.All((await FlightsAsync(chief, id, token)).EnumerateArray(), row => Assert.False(row.GetProperty("editable").GetBoolean()));
            Assert.Equal([(Ours, false)], await AirportsAsync(chief, id, token));
        }
    }

    // ---- the requests -------------------------------------------------------------------------------------------------------------

    private static string Board(long eventId, string icao) => $"{GateEndpoints.EventsPattern}/{eventId}/airports/{icao}";

    private static string Choice(long eventId, string icao, long slotId) => $"{Board(eventId, icao)}/flights/{slotId}";

    private static string Slug(string name) => $"{SlugStem}-{name}";

    private static EventStandAssignmentWriteDto Gate(long slotId, string icao, string stand, long? bookingId = null, string? sheet = null) =>
        new(slotId, icao, bookingId, sheet, stand, default);

    private static EventStandClosureWriteDto Closure(long eventId, string icao, string stand) => new(eventId, icao, stand, FromUtc: null, ToUtc: null, Note: null, default);

    private static Task<HttpResponseMessage> GiveAsync(HttpClient client, long slotId, string icao, string stand, CancellationToken cancellationToken, long? bookingId = null, string? sheet = null) =>
        client.PostAsJsonAsync(GateEndpoints.AssignmentsPattern, Gate(slotId, icao, stand, bookingId, sheet), cancellationToken);

    private static string? Text(JsonElement row, string property) => row.GetProperty(property).GetString();

    private static long Long(JsonElement row, string property) => row.GetProperty(property).GetInt64();

    private static string?[] Column(JsonElement rows, string property) => [.. rows.EnumerateArray().Select(row => Text(row, property))];

    private static string[] Warnings(JsonElement row) =>
        [.. row.GetProperty("warnings").EnumerateArray().Select(warning => $"{Text(warning, "kind")} {Text(warning, "callsign")}")];

    private static async Task<JsonElement> FlightsAsync(HttpClient client, long eventId, CancellationToken cancellationToken) =>
        (await OkAsync(await client.GetAsync(Board(eventId, Ours), cancellationToken), cancellationToken)).GetProperty("flights");

    private static async Task<string[]> ListedAsync(HttpClient client, string pattern, long eventId, CancellationToken cancellationToken)
    {
        var page = await OkAsync(await client.GetAsync($"{pattern}?filter[eventId]={eventId}", cancellationToken), cancellationToken);
        return [.. page.GetProperty("items").EnumerateArray().Select(row => Text(row, "airportIcao")!).Order(StringComparer.Ordinal)];
    }

    private static async Task<(string, bool)[]> AirportsAsync(HttpClient client, long eventId, CancellationToken cancellationToken) =>
        [
            .. (await OkAsync(await client.GetAsync($"{GateEndpoints.EventsPattern}/{eventId}", cancellationToken), cancellationToken))
                .GetProperty("airports").EnumerateArray().Select(airport => (Text(airport, "icao")!, airport.GetProperty("canEdit").GetBoolean())),
        ];

    private static async Task<(int Flights, int WithoutGate)> NumbersAsync(HttpClient client, long eventId, CancellationToken cancellationToken)
    {
        var head = await OkAsync(await client.GetAsync($"{GateEndpoints.EventsPattern}/{eventId}", cancellationToken), cancellationToken);
        return (head.GetProperty("flights").GetInt32(), head.GetProperty("withoutGate").GetInt32());
    }

    /// <summary>The gates of the export, in its order, read by a program with a token of the coordinator's.</summary>
    private async Task<string?[]> ExportedAsync(HttpClient coordinator, string name, CancellationToken cancellationToken)
    {
        var made = await OkAsync(
            await coordinator.PostAsJsonAsync(PersonalTokenEndpoints.Pattern, new { name = $"{SlugStem} export", audience = BookingsExport.Audience, days = 1 }, cancellationToken),
            cancellationToken);
        using var program = _factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, HandleCookies = false });
        program.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", Text(made, "token"));
        program.DefaultRequestHeaders.Add(BookingsExport.Contract.Header, "1");
        return Column(
            await OkAsync(await program.GetAsync(BookingsExport.Pattern.Replace("{slug}", Slug(name), StringComparison.Ordinal), cancellationToken), cancellationToken),
            "gate");
    }

    /// <summary>The flights of the reminder the pilot would be sent now, as its mail writes them.</summary>
    private async Task<string> RemindedAsync(long eventId, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var hub = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        await hub.Notifications.Where(row => row.Vid == PilotVid).ExecuteDeleteAsync(cancellationToken);

        var flights = (await database.Bookings.IgnoreQueryFilters().AsNoTracking()
                .Where(booking => booking.EventId == eventId)
                .Join(database.Slots, booking => booking.SlotId, slot => slot.Id, (booking, slot) => new { booking, slot })
                .ToListAsync(cancellationToken))
            .Select(flight => (flight.booking, flight.slot))
            .ToList();
        await scope.ServiceProvider.GetRequiredService<EventsMail>().BookingReminderAsync(
            await database.Events.IgnoreQueryFilters().AsNoTracking().SingleAsync(row => row.Id == eventId, cancellationToken),
            PilotVid,
            flights,
            [],
            cancellationToken);

        var told = await hub.Notifications.AsNoTracking().SingleAsync(row => row.Vid == PilotVid, cancellationToken);
        return JsonDocument.Parse(told.DataJson).RootElement.GetProperty("flights").GetString()!;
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

    private async Task<HttpClient> SignedInAsync(int vid, CancellationToken cancellationToken, WebApplicationFactory<Program>? host = null)
    {
        var client = (host ?? _factory).CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, HandleCookies = true });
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

    /// <summary>A published event of the events department, written by the installation, with its airports.</summary>
    private async Task<long> EventAsync(string name, CancellationToken cancellationToken, string[]? airports = null, bool privateSlots = false)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var words = new Localized<string>(Division().Locales.ToDictionary(locale => locale, _ => Slug(name)));
        var row = new Event
        {
            Slug = Slug(name),
            Kind = "rfo",
            PublicSlots = true,
            PrivateSlots = privateSlots,
            Organizer = EventOrganizer.Division,
            Title = words,
            Summary = words,
            StartsAtUtc = Start,
            EndsAtUtc = Start.AddHours(5),
            BookingOpensAtUtc = Start.AddDays(-30),
            Status = PublishStatus.Published,
            PublishedAt = Start.AddDays(-30),
            Visibility = Visibility.Public,
            OwnerDepartment = Department.ED,
            OwnerDepartmentMask = DepartmentMask.Of(Department.ED),
        };
        database.Events.Add(row);
        await database.SaveChangesAsync(cancellationToken);

        var ordinal = 0;
        database.Airports.AddRange((airports ?? [Ours]).Select(icao => Owned(new EventAirport { EventId = row.Id, Icao = icao, Ordinal = ordinal++ })));
        await database.SaveChangesAsync(cancellationToken);
        return row.Id;
    }

    private static T Owned<T>(T row)
        where T : IEventChild
    {
        (row.OwnerDepartment, row.OwnerDepartmentMask) = (Department.ED, DepartmentMask.Of(Department.ED));
        return row;
    }

    private static EventSlot PublicSlot(long eventId, string callsign, string from, string to, DateTime offBlock, string type) => Owned(new EventSlot
    {
        EventId = eventId,
        Kind = SlotKind.Public,
        EventAirportIcao = from == Away ? to : from,
        IsArrival = from == Away,
        Callsign = callsign,
        AircraftTypes = [type],
        DepartureIcao = from,
        ArrivalIcao = to,
        OffBlockUtc = from == Away ? offBlock.AddHours(-1) : offBlock,
        OnBlockUtc = from == Away ? offBlock : offBlock.AddHours(1),
    });

    /// <summary>A public slot, at <paramref name="at"/> at the airport of the event it leaves from, or else lands at.</summary>
    private async Task<long> SlotAsync(
        long eventId, string callsign, string from, string to, DateTime at, CancellationToken cancellationToken, string? stand = null, int? rotation = null, string type = Jet)
    {
        var slot = PublicSlot(eventId, callsign, from, to, at, type);
        (slot.Stand, slot.RotationCode, slot.RotationLeg) = (stand, rotation is null ? null : "R1", rotation);
        return await AddAsync(slot, cancellationToken);
    }

    private Task<long> PrivateSlotAsync(long eventId, bool arrival, DateTime at, CancellationToken cancellationToken) => AddAsync(
        Owned(new EventSlot
        {
            EventId = eventId,
            Kind = SlotKind.Private,
            EventAirportIcao = Ours,
            IsArrival = arrival,
            OnBlockUtc = arrival ? at : null,
            OffBlockUtc = arrival ? null : at,
        }),
        cancellationToken);

    private async Task<long> AddAsync(EventSlot slot, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        database.Slots.Add(slot);
        await database.SaveChangesAsync(cancellationToken);
        return slot.Id;
    }

    private async Task<List<long>> ManySlotsAsync(long eventId, int count, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var slots = Enumerable.Range(0, count)
            .Select(index =>
            {
                var slot = PublicSlot(eventId, $"TST{index}", Ours, Away, Start.AddMinutes(index), Jet);
                slot.Stand = "B1";
                return slot;
            })
            .ToList();
        database.Slots.AddRange(slots);
        await database.SaveChangesAsync(cancellationToken);
        return [.. slots.Select(slot => slot.Id)];
    }

    /// <summary>A booking written straight into the database, a private one with its flight.</summary>
    private async Task<long> BookAsync(
        long eventId, long slotId, int vid, CancellationToken cancellationToken, string? callsign = null, DateTime? otherTime = null, long? paired = null)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var booking = Owned(new EventBooking
        {
            EventId = eventId,
            SlotId = slotId,
            BookerVid = vid,
            AircraftIcao = Jet,
            Callsign = callsign,
            OtherIcao = callsign is null ? null : Away,
            OtherTimeUtc = otherTime,
            PairedBookingId = paired,
            CreatedAt = DateTime.UtcNow,
        });
        database.Bookings.Add(booking);
        await database.SaveChangesAsync(cancellationToken);
        return booking.Id;
    }

    private async Task MoveBookingAsync(long slotId, int vid, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        await scope.ServiceProvider.GetRequiredService<EventsDbContext>().Bookings.IgnoreQueryFilters()
            .Where(booking => booking.SlotId == slotId)
            .ExecuteUpdateAsync(set => set.SetProperty(booking => booking.BookerVid, vid), cancellationToken);
    }

    /// <summary>A gate as «Propose the gates» will leave it (8.6): nothing writes one yet.</summary>
    private async Task ProposeAsync(long eventId, long slotId, string stand, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        database.StandAssignments.Add(Owned(new EventStandAssignment
        {
            EventId = eventId,
            SlotId = slotId,
            AirportIcao = Ours,
            Fir = Fir,
            Stand = stand,
            State = StandAssignmentState.Proposed,
        }));
        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task StandAsync(string airport, string name, CancellationToken cancellationToken, Action<AirportStand>? with = null)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        var stand = new AirportStand { AirportIcao = airport, Name = name, Fir = InventedAirports.Firs[airport] };
        with?.Invoke(stand);
        database.Stands.Add(stand);
        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task ChangeSlotAsync(long slotId, Action<EventSlot> change, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        change(await database.Slots.SingleAsync(slot => slot.Id == slotId, cancellationToken));
        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task ChangeGateAsync(long slotId, Action<EventStandAssignment> change, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        change(await database.StandAssignments.SingleAsync(gate => gate.SlotId == slotId, cancellationToken));
        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task ChangeEventAsync(long eventId, Action<Event> change, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        change(await database.Events.IgnoreQueryFilters().SingleAsync(row => row.Id == eventId, cancellationToken));
        await database.SaveChangesAsync(cancellationToken);
    }

    private Task<List<EventStandAssignment>> GatesAsync(long eventId, CancellationToken cancellationToken) => RowsAsync(
        database => database.StandAssignments.Where(gate => gate.EventId == eventId).OrderBy(gate => gate.Id), cancellationToken);

    private Task<List<EventStandClosure>> ClosuresAsync(long eventId, CancellationToken cancellationToken) => RowsAsync(
        database => database.StandClosures.Where(closure => closure.EventId == eventId), cancellationToken);

    private Task<List<EventSlot>> SlotsAsync(long eventId, CancellationToken cancellationToken) => RowsAsync(
        database => database.Slots.Where(slot => slot.EventId == eventId).OrderBy(slot => slot.Id), cancellationToken);

    private async Task<List<T>> RowsAsync<T>(Func<EventsDbContext, IQueryable<T>> query, CancellationToken cancellationToken)
        where T : class
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        return await query(scope.ServiceProvider.GetRequiredService<EventsDbContext>()).AsNoTracking().ToListAsync(cancellationToken);
    }

    private async Task GrantAsync(int vid, string scope, CancellationToken cancellationToken)
    {
        await using var services = _factory.Services.CreateAsyncScope();
        var database = services.ServiceProvider.GetRequiredService<HubDbContext>();
        foreach (var permission in new[] { EventsPermissions.GatesView, EventsPermissions.GatesEdit })
        {
            database.UserGrants.Add(new UserGrant
            {
                Vid = vid,
                Kind = GrantKind.Permission,
                Value = permission,
                Department = Department.ED,
                ResourceScope = scope,
                Reason = GrantReason,
            });
        }

        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task ForgetAsync(CancellationToken cancellationToken)
    {
        await EventsTestRows.ForgetAsync(_factory.Services, SlugStem, cancellationToken);

        await using var scope = _factory.Services.CreateAsyncScope();
        await scope.ServiceProvider.GetRequiredService<EventsDbContext>().Stands
            .Where(stand => Airports.Contains(stand.AirportIcao))
            .ExecuteDeleteAsync(cancellationToken);

        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        await database.Notifications.Where(row => row.Vid == PilotVid || row.Vid == OtherPilotVid).ExecuteDeleteAsync(cancellationToken);
        await database.PersonalTokens.Where(row => row.Vid == CoordinatorVid).ExecuteDeleteAsync(cancellationToken);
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
        user.LastName = position is null ? PilotSurname : "Gates";
        user.Email = vid is PilotVid or OtherPilotVid ? $"{vid}@example.test" : null;
        user.Locale = "en";
        user.IsStaff = position is not null || vid == OneEventVid;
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

    /// <summary>How many commands a request sends.</summary>
    private sealed class CountedCommands : DbCommandInterceptor
    {
        private int _count;

        public int Count
        {
            get => _count;
            set => _count = value;
        }

        public override ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync(
            DbCommand command,
            CommandEventData eventData,
            InterceptionResult<DbDataReader> result,
            CancellationToken cancellationToken = default)
        {
            Interlocked.Increment(ref _count);
            return base.ReaderExecutingAsync(command, eventData, result, cancellationToken);
        }
    }

    /// <summary>The airports of this host, with the FIR the network gives each.</summary>
    private sealed class InventedAirports : IAirportDirectory
    {
        public static readonly IReadOnlyDictionary<string, string?> Firs =
            new Dictionary<string, string?>(StringComparer.Ordinal) { [Ours] = Fir, [Theirs] = OtherFir, [Nobodys] = null, [Away] = null };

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
