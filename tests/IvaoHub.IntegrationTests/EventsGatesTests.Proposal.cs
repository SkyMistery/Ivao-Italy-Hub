using System.Data.Common;
using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Registers;
using IvaoHub.Modules.Events.Stands;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The hub proposes the gates and the staff confirm them (phase 8.6; design of phase 8, §5.3, §6): what a proposal writes and what it never
/// touches, who may press the two buttons, «Confirm all» on what was seen and nothing else, two people at once, a pilot who withdraws in the
/// middle, the number in the staff's queue, and a whole evening measured. Which stand wins is <c>EventsGateProposerTests</c>'s.
/// </summary>
public sealed partial class EventsGatesTests
{
    /// <summary>
    /// The flights without a gate get one, or a reason; the gate confirmed, the one of the sheet and nobody's booking are left as they were. Pressed
    /// again it writes nothing; when a stand closes, it writes its own again; and nothing in either answer says who booked.
    /// </summary>
    [Fact]
    public async Task AProposalFillsTheFlightsWithoutAGateAndTouchesNothingOfTheStaffs()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("proposal", token, privateSlots: true);
        var confirmed = await SlotAsync(id, "TST901", Ours, Away, Start, token);
        await SlotAsync(id, "TST902", Ours, Away, Start, token, stand: "B2");
        var free = await SlotAsync(id, "TST903", Ours, Away, Start, token);
        var wide = await SlotAsync(id, "TST904", Ours, Away, Start, token, type: Wide);
        var landing = await PrivateSlotAsync(id, arrival: true, Start, token);
        var nobodys = await PrivateSlotAsync(id, arrival: true, Start, token);
        var booking = await BookAsync(id, landing, PilotVid, token, "TST905", Start.AddHours(-1));
        await StandAsync(Ours, "A9", token);
        foreach (var name in new[] { "B1", "B2", "B3", "B4", "B5" })
        {
            await StandAsync(Ours, name, token, stand => stand.Size = StandSize.C);
        }

        using var chief = await SignedInAsync(ChiefVid, token);
        await CreatedAsync(await GiveAsync(chief, confirmed, Ours, "B1", token), token);

        using var response = await chief.PostAsync(ProposePath(id, Ours), content: null, token);
        var text = await response.Content.ReadAsStringAsync(token);
        Assert.True(response.IsSuccessStatusCode, text);
        AssertNobodyNamed(text);
        var proposal = JsonDocument.Parse(text).RootElement;
        Assert.Equal(2, proposal.GetProperty("proposed").GetInt32());
        var left = Assert.Single(proposal.GetProperty("left").EnumerateArray());
        Assert.Equal(
            ("TST904", "StandsTooSmall", "E", true),
            (Text(left, "callsign"), Text(left, "reason"), Text(left, "size"), left.GetProperty("sizeEstimated").GetBoolean()));

        // The proposals as rows: the FIR of the airport, the booking of the private one, and by whoever pressed.
        var rows = await GatesAsync(id, token);
        Assert.Equal(
            [(confirmed, "B1", StandAssignmentState.Confirmed, null), (free, "B3", StandAssignmentState.Proposed, null), (landing, "B4", StandAssignmentState.Proposed, booking)],
            rows.OrderBy(gate => gate.SlotId).Select(gate => (gate.SlotId, gate.Stand, gate.State, gate.BookingId)));
        Assert.All(rows, gate => Assert.Equal((Fir, ChiefVid), (gate.Fir, gate.CreatedBy)));
        Assert.DoesNotContain(rows, gate => gate.SlotId == nobodys || gate.SlotId == wide);

        // Again, with nothing changed: not a row is written.
        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal(rows.Select(gate => (gate.Id, gate.RowVersion)), (await GatesAsync(id, token)).Select(gate => (gate.Id, gate.RowVersion)));

        // B3 closes for the evening, and somebody writes a gate in the sheet of the private flight's: its proposal goes, the other moves.
        await CreatedAsync(await chief.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Ours, "B3"), token), token);
        await ChangeSlotAsync(landing, slot => slot.Stand = "B5", token);
        var again = await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal(1, again.GetProperty("proposed").GetInt32());
        Assert.Equal(
            [(confirmed, "B1", StandAssignmentState.Confirmed), (free, "B4", StandAssignmentState.Proposed)],
            (await GatesAsync(id, token)).Select(gate => (gate.SlotId, gate.Stand, gate.State)));

        // Its pilot withdraws, and another books: the old gate holds the flight's place and does not count, and goes.
        await ChangeSlotAsync(landing, slot => slot.Stand = null, token);
        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        await WithdrawAsync(landing, token);
        var second = await BookAsync(id, landing, OtherPilotVid, token, "TST906", Start.AddHours(-1));
        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal(second, Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == landing).BookingId);
    }

    /// <summary>
    /// Whoever writes the gates of an airport proposes and confirms there, and nobody else; a gate that no longer counts, of another FIR, is not
    /// theirs to take away; an event cancelled or over takes neither.
    /// </summary>
    [Fact]
    public async Task OnlyWhoeverWritesTheGatesOfAnAirportProposesThere()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("who-proposes", token, airports: [Ours, Theirs, Nobodys], privateSlots: true);
        var other = await EventAsync("who-proposes-not", token);
        var ours = await SlotAsync(id, "TST901", Ours, Theirs, Start, token);
        await SlotAsync(id, "TST902", Nobodys, Away, Start, token);
        var landing = await PrivateSlotAsync(id, arrival: true, Start, token);
        await BookAsync(id, landing, PilotVid, token, "TST903", Start.AddHours(-1));
        foreach (var airport in new[] { Ours, Theirs, Nobodys })
        {
            await StandAsync(airport, "B1", token, stand => stand.Size = StandSize.C);
            await StandAsync(airport, "B2", token, stand => stand.Size = StandSize.C);
        }

        await GrantAsync(OneEventVid, Event.ScopeOf(id), token);
        await GrantViewAsync(OneEventVid, Event.ScopeOf(other), token);
        await GrantViewAsync(PilotVid, Event.ScopeOf(id), token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var oneEvent = await SignedInAsync(OneEventVid, token);
        using var pilot = await SignedInAsync(PilotVid, token);

        // Who holds the view alone reads the airport and presses neither, here or on the one event of the two they may not write.
        foreach (var (client, eventId) in new[] { (pilot, id), (oneEvent, other) })
        {
            Assert.Equal(JsonValueKind.Null, (await OkAsync(await client.GetAsync(Board(eventId, Ours), token), token)).GetProperty("proposalFingerprint").ValueKind);
        }

        foreach (var (client, eventId, icao, expected) in new[]
                 {
                     (chief, id, Theirs, HttpStatusCode.Forbidden), (chief, id, Nobodys, HttpStatusCode.Forbidden), (chief, id, Away, HttpStatusCode.NotFound),
                     (pilot, id, Ours, HttpStatusCode.Forbidden), (oneEvent, other, Ours, HttpStatusCode.Forbidden), (chief, long.MaxValue, Ours, HttpStatusCode.NotFound),
                 })
        {
            await StatusAsync(client.PostAsync(ProposePath(eventId, icao), content: null, token), expected);
            await StatusAsync(client.PostAsJsonAsync(ConfirmPath(eventId, icao), new GateConfirmRequest("x"), token), expected);
        }

        Assert.Empty(await GatesAsync(id, token));
        await OkAsync(await coordinator.PostAsync(ProposePath(id, Nobodys), content: null, token), token);
        await OkAsync(await oneEvent.PostAsync(ProposePath(id, Theirs.ToLowerInvariant()), content: null, token), token);
        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal([(Nobodys, null), (Theirs, OtherFir), (Ours, Fir), (Ours, Fir)], (await GatesAsync(id, token)).Select(gate => (gate.AirportIcao, gate.Fir)));

        // The network moved the airport since: one proposal of the other FIR's stays as it is, and holds its stand; one that no longer counts holds
        // its flight's place.
        await ChangeGatesAsync(id, Ours, gate => gate.Fir = OtherFir, token);
        await WithdrawAsync(landing, token);
        await BookAsync(id, landing, OtherPilotVid, token, "TST904", Start.AddHours(-1));
        var before = (await GatesAsync(id, token)).Select(gate => (gate.Id, gate.RowVersion)).ToList();
        var answer = await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal(0, answer.GetProperty("proposed").GetInt32());
        Assert.Equal(("TST904", "GateOfAnotherFir"), answer.GetProperty("left").EnumerateArray().Select(row => (Text(row, "callsign"), Text(row, "reason"))).Single());
        Assert.Equal(before, (await GatesAsync(id, token)).Select(gate => (gate.Id, gate.RowVersion)));
        Assert.Null(await FingerprintAsync(chief, id, token));

        // Nor does the queue send anybody there: the chief of today's FIR writes the airport and not those gates, the other's the reverse.
        Assert.Null(await QueueAsync(chief, id, token));
        using (var assistant = await SignedInAsync(AssistantChiefVid, token))
        {
            Assert.Equal((1, Theirs), await QueueAsync(assistant, id, token));
        }

        // Who writes both takes it away.
        await OkAsync(await coordinator.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Equal(Fir, Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == landing).Fir);
        Assert.Equal(OtherFir, Assert.Single(await GatesAsync(id, token), gate => gate.SlotId == ours && gate.AirportIcao == Ours).Fir);

        foreach (var (key, change) in new (string, Action<Event>)[]
                 {
                     ("events:errors.gatesOnCancelledEvent", row => row.CancelledAt = DateTime.UtcNow),
                     ("events:errors.gatesOnEventOver", row => (row.CancelledAt, row.StartsAtUtc, row.EndsAtUtc) = (null, Start.AddDays(-40), Start.AddDays(-39))),
                 })
        {
            await ChangeEventAsync(id, change, token);
            var rows = (await GatesAsync(id, token)).Select(gate => (gate.Id, gate.RowVersion, gate.State)).ToList();
            Assert.Equal([key], (await RefusedAsync(await coordinator.PostAsync(ProposePath(id, Ours), content: null, token), token))["id"]);
            Assert.Equal([key], (await RefusedAsync(await coordinator.PostAsJsonAsync(ConfirmPath(id, Ours), new GateConfirmRequest("x"), token), token))["id"]);
            Assert.Equal(rows, (await GatesAsync(id, token)).Select(gate => (gate.Id, gate.RowVersion, gate.State)));
        }
    }

    /// <summary>
    /// «Confirm all» confirms what was seen: a gate moved, a flight that leaves later, a booking — each since the page was read — and none is.
    /// One flight is confirmed by saving its gate; a proposal over a gate written in the sheet since is not among them.
    /// </summary>
    [Fact]
    public async Task ConfirmAllConfirmsWhatWasSeenAndNothingElse()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("confirm", token);
        var slots = new List<long>();
        for (var number = 1; number <= 4; number++)
        {
            slots.Add(await SlotAsync(id, $"TST90{number}", Ours, Away, Start, token));
            await StandAsync(Ours, $"B{number}", token, stand => stand.Size = StandSize.C);
        }

        using var chief = await SignedInAsync(ChiefVid, token);
        using var second = await SignedInAsync(SecondChiefVid, token);
        Assert.Null(await FingerprintAsync(chief, id, token));
        await ConflictAsync(ConfirmAsync(chief, id, null, token));
        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);

        // The page read twice says the same.
        var seen = await FingerprintAsync(chief, id, token);
        Assert.NotNull(seen);
        Assert.Equal(seen, await FingerprintAsync(second, id, token));

        foreach (var change in new Func<Task>[]
                 {
                     () => ChangeSlotAsync(slots[0], slot => (slot.OffBlockUtc, slot.OnBlockUtc) = (Start.AddMinutes(5), Start.AddMinutes(65)), token),
                     () => BookAsync(id, slots[1], PilotVid, token),
                     async () => await CreatedAsync(await second.PostAsJsonAsync(GateEndpoints.ClosuresPattern, Closure(id, Ours, "B1"), token), token),
                     async () => await CorrectAsync(second, id, "TST903", "B4", token),
                 })
        {
            await change();
            await ConflictAsync(ConfirmAsync(chief, id, seen, token));
            Assert.DoesNotContain(await GatesAsync(id, token), gate => gate.State == StandAssignmentState.Confirmed && gate.SlotId != slots[2]);
            var now = await FingerprintAsync(chief, id, token);
            Assert.NotEqual(seen, now);
            seen = now;
        }

        // The one corrected is the staff's already; the one with a gate in the sheet since stays a proposal, and in no way of the others.
        await ChangeSlotAsync(slots[3], slot => slot.Stand = "B9", token);
        var answer = await OkAsync(await ConfirmAsync(chief, id, await FingerprintAsync(chief, id, token), token), token);
        Assert.Equal(2, answer.GetProperty("confirmed").GetInt32());
        Assert.Equal(
            [("B1", StandAssignmentState.Confirmed), ("B2", StandAssignmentState.Confirmed), ("B4", StandAssignmentState.Confirmed), ("B4", StandAssignmentState.Proposed)],
            (await GatesAsync(id, token)).OrderBy(gate => gate.SlotId).Select(gate => (gate.Stand, gate.State)));
        Assert.Null(await FingerprintAsync(chief, id, token));
    }

    /// <summary>
    /// The same button pressed by two people in one moment: the second is told, and what is there is the first's, whole. The same for a gate given
    /// by hand while a proposal is being written, and for one corrected while all are being confirmed.
    /// </summary>
    [Fact]
    public async Task TwoPeopleAtOnceTheSecondIsToldAndNothingIsHalfWritten()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("at-once", token);
        var slots = new List<long>();
        for (var number = 1; number <= 3; number++)
        {
            slots.Add(await SlotAsync(id, $"TST90{number}", Ours, Away, Start, token));
            await StandAsync(Ours, $"B{number}", token, stand => stand.Size = StandSize.C);
        }

        using var second = await SignedInAsync(SecondChiefVid, token);

        // Both read no gate; the second is written while the first is about to.
        await using (var late = Meanwhile("INSERT INTO `evt_stand_assignments`", async () => await OkAsync(await second.PostAsync(ProposePath(id, Ours), content: null, token), token)))
        {
            using var chief = await SignedInAsync(ChiefVid, token, late);
            await ConflictAsync(chief.PostAsync(ProposePath(id, Ours), content: null, token));
        }

        var rows = await GatesAsync(id, token);
        Assert.Equal(3, rows.Count);
        Assert.All(rows, gate => Assert.Equal(SecondChiefVid, gate.CreatedBy));

        // A gate given by hand to one of the flights: the proposal of the other two is not written either.
        await RemoveGatesAsync(id, token);
        await using (var late = Meanwhile("INSERT INTO `evt_stand_assignments`", async () => await CreatedAsync(await GiveAsync(second, slots[2], Ours, "B1", token), token)))
        {
            using var chief = await SignedInAsync(ChiefVid, token, late);
            await ConflictAsync(chief.PostAsync(ProposePath(id, Ours), content: null, token));
        }

        Assert.Equal((slots[2], StandAssignmentState.Confirmed), (await GatesAsync(id, token)).Select(gate => (gate.SlotId, gate.State)).Single());

        // One of them corrected while all are being confirmed: none is.
        await OkAsync(await second.PostAsync(ProposePath(id, Ours), content: null, token), token);
        await using (var late = Meanwhile("UPDATE `evt_stand_assignments`", () => CorrectAsync(second, id, "TST902", "B9", token)))
        {
            using var chief = await SignedInAsync(ChiefVid, token, late);
            await ConflictAsync(ConfirmAsync(chief, id, await FingerprintAsync(chief, id, token), token));
        }

        Assert.Equal(
            [StandAssignmentState.Proposed, StandAssignmentState.Confirmed, StandAssignmentState.Confirmed],
            (await GatesAsync(id, token)).OrderBy(gate => gate.SlotId).Select(gate => gate.State));
    }

    /// <summary>A pilot withdraws while the proposal is being written: it is written, says nothing of any flight, and goes with the next one.</summary>
    [Fact]
    public async Task APilotWhoWithdrawsMeanwhileLeavesAProposalThatDoesNotCount()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("withdrawn-meanwhile", token, privateSlots: true);
        await SlotAsync(id, "TST901", Ours, Away, Start, token);
        var landing = await PrivateSlotAsync(id, arrival: true, Start, token);
        await BookAsync(id, landing, PilotVid, token, "TST902", Start.AddHours(-1));
        await StandAsync(Ours, "B1", token, stand => stand.Size = StandSize.C);
        await StandAsync(Ours, "B2", token, stand => stand.Size = StandSize.C);

        await using (var late = Meanwhile("INSERT INTO `evt_stand_assignments`", () => WithdrawAsync(landing, token)))
        {
            using var late1 = await SignedInAsync(ChiefVid, token, late);
            await OkAsync(await late1.PostAsync(ProposePath(id, Ours), content: null, token), token);
        }

        using var chief = await SignedInAsync(ChiefVid, token);
        Assert.Equal(2, (await GatesAsync(id, token)).Count);
        Assert.Single((await FlightsAsync(chief, id, token)).EnumerateArray());
        Assert.Equal((1, Ours), await QueueAsync(chief, id, token));

        await OkAsync(await chief.PostAsync(ProposePath(id, Ours), content: null, token), token);
        Assert.Single(await GatesAsync(id, token));
    }

    /// <summary>The staff's queue counts the gates to confirm at the airports whose gates the reader writes, and says where the first is.</summary>
    [Fact]
    public async Task TheQueueCountsTheGatesTheReaderMayConfirm()
    {
        var token = TestContext.Current.CancellationToken;
        var id = await EventAsync("queue", token, airports: [Ours, Theirs]);
        await SlotAsync(id, "TST901", Ours, Theirs, Start, token);
        await SlotAsync(id, "TST902", Theirs, Away, Start.AddHours(4), token);
        await StandAsync(Ours, "B1", token, stand => stand.Size = StandSize.C);
        await StandAsync(Theirs, "B1", token, stand => stand.Size = StandSize.C);

        using var coordinator = await SignedInAsync(CoordinatorVid, token);
        using var chief = await SignedInAsync(ChiefVid, token);
        using var assistant = await SignedInAsync(AssistantChiefVid, token);
        using var pilot = await SignedInAsync(PilotVid, token);

        Assert.Null(await QueueAsync(coordinator, id, token));
        await OkAsync(await coordinator.PostAsync(ProposePath(id, Theirs), content: null, token), token);
        Assert.Null(await QueueAsync(chief, id, token));
        await OkAsync(await coordinator.PostAsync(ProposePath(id, Ours), content: null, token), token);

        Assert.Equal((3, Theirs), await QueueAsync(coordinator, id, token));
        Assert.Equal((1, Ours), await QueueAsync(chief, id, token));
        Assert.Equal((2, Theirs), await QueueAsync(assistant, id, token));
        Assert.Null(await QueueAsync(pilot, id, token));

        await OkAsync(await ConfirmAsync(chief, id, await FingerprintAsync(chief, id, token), token), token);
        Assert.Null(await QueueAsync(chief, id, token));
        Assert.Equal((2, Theirs), await QueueAsync(coordinator, id, token));

        await ChangeEventAsync(id, row => row.CancelledAt = DateTime.UtcNow, token);
        Assert.Null(await QueueAsync(coordinator, id, token));
    }

    /// <summary>
    /// A whole evening, a hundred and fifty flights and a hundred and ninety-two stands: what is read does not grow with the flights, and the rows
    /// go in a few commands. The numbers are written in the log.
    /// </summary>
    [Fact]
    public async Task AWholeEveningIsProposedAndConfirmedInAFewCommands()
    {
        var token = TestContext.Current.CancellationToken;
        var few = await EventAsync("evening-few", token);
        var many = await EventAsync("evening-many", token);
        await FlightsWithoutGateAsync(few, 2, token);
        await FlightsWithoutGateAsync(many, 150, token);
        await using (var scope = _factory.Services.CreateAsyncScope())
        {
            var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
            database.Stands.AddRange(Enumerable.Range(1, 192).Select(number => new AirportStand
            {
                AirportIcao = Ours,
                Name = number.ToString(CultureInfo.InvariantCulture),
                Fir = Fir,
                Size = (StandSize)(1 + (number % 5)),
            }));
            await database.SaveChangesAsync(token);
        }

        var counter = new CountedCommands();
        await using var factory = _factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
            services.ConfigureDbContext<EventsDbContext>(options => options.AddInterceptors(counter))));
        using var client = await SignedInAsync(CoordinatorVid, token, factory);

        // The first request of a host pays for what it builds once.
        await OkAsync(await client.PostAsync(ProposePath(few, Ours), content: null, token), token);
        await OkAsync(await ConfirmAsync(client, few, await FingerprintAsync(client, few, token), token), token);
        await RemoveGatesAsync(few, token);

        var small = await MeasuredAsync(few);
        var large = await MeasuredAsync(many);
        TestContext.Current.TestOutputHelper!.WriteLine($"2 flights: {small}. 150 flights: {large}.");
        Assert.Equal(small.Again, large.Again);
        Assert.InRange(large.Again.Queries, 1, 20);
        Assert.InRange(large.Propose.Queries, 1, 40);
        Assert.InRange(large.Confirm.Queries, 1, 40);

        async Task<(Measure Propose, (int Queries, bool Ok) Again, Measure Confirm)> MeasuredAsync(long eventId)
        {
            var propose = await MeasureAsync(() => client.PostAsync(ProposePath(eventId, Ours), content: null, token));
            var again = await MeasureAsync(() => client.PostAsync(ProposePath(eventId, Ours), content: null, token));
            var seen = await FingerprintAsync(client, eventId, token);
            var confirm = await MeasureAsync(() => ConfirmAsync(client, eventId, seen, token));
            return (propose, (again.Queries, true), confirm);
        }

        async Task<Measure> MeasureAsync(Func<Task<HttpResponseMessage>> press)
        {
            counter.Count = 0;
            var clock = Stopwatch.StartNew();
            await OkAsync(await press(), token);
            return new Measure(counter.Count, clock.ElapsedMilliseconds);
        }
    }

    private sealed record Measure(int Queries, long Milliseconds);

    // ---- the pieces of the proposal -------------------------------------------------------------------------------------------------

    private static Uri ProposePath(long eventId, string icao) => new($"{Board(eventId, icao)}/propose", UriKind.Relative);

    private static Uri ConfirmPath(long eventId, string icao) => new($"{Board(eventId, icao)}/confirm", UriKind.Relative);

    private static Task<HttpResponseMessage> ConfirmAsync(HttpClient client, long eventId, string? fingerprint, CancellationToken cancellationToken) =>
        client.PostAsJsonAsync(ConfirmPath(eventId, Ours), new GateConfirmRequest(fingerprint), cancellationToken);

    private static async Task<string?> FingerprintAsync(HttpClient client, long eventId, CancellationToken cancellationToken) =>
        Text(await OkAsync(await client.GetAsync(Board(eventId, Ours), cancellationToken), cancellationToken), "proposalFingerprint");

    /// <summary>A proposal saved on another stand, in its form.</summary>
    private static async Task CorrectAsync(HttpClient client, long eventId, string callsign, string stand, CancellationToken cancellationToken)
    {
        var flight = (await FlightsAsync(client, eventId, cancellationToken)).EnumerateArray().Single(row => Text(row, "callsign") == callsign);
        await OkAsync(
            await client.PutAsJsonAsync(
                $"{GateEndpoints.AssignmentsPattern}/{Long(flight, "assignmentId")}",
                Gate(Long(flight, "slotId"), Ours, stand) with { RowVersion = flight.GetProperty("rowVersion").GetDateTime() },
                cancellationToken),
            cancellationToken);
    }

    private static void AssertNobodyNamed(string text)
    {
        foreach (var pilot in new[] { PilotVid, OtherPilotVid })
        {
            Assert.DoesNotContain(pilot.ToString(CultureInfo.InvariantCulture), text, StringComparison.Ordinal);
        }

        Assert.DoesNotContain(PilotSurname, text, StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>What the block of the staff's queue says of the gates of an event to this reader; none when the event is not there, or has none.</summary>
    private static async Task<(int Gates, string Airport)?> QueueAsync(HttpClient client, long eventId, CancellationToken cancellationToken)
    {
        var props = Convert.ToBase64String(Encoding.UTF8.GetBytes("{}")).TrimEnd('=');
        var data = await OkAsync(await client.GetAsync($"/api/blocks/data/{StaffQueueProvider.BlockType}?props={props}", cancellationToken), cancellationToken);
        AssertNobodyNamed(data.GetRawText());
        var row = data.GetProperty("events").EnumerateArray().FirstOrDefault(candidate => Long(candidate, "id") == eventId);

        return row.ValueKind == JsonValueKind.Undefined || row.GetProperty("gates").GetInt32() == 0
            ? null
            : (row.GetProperty("gates").GetInt32(), Text(row, "gatesAirport")!);
    }

    /// <summary>The view of the gates of one event, and not the edit.</summary>
    private async Task GrantViewAsync(int vid, string scope, CancellationToken cancellationToken)
    {
        await using var services = _factory.Services.CreateAsyncScope();
        var database = services.ServiceProvider.GetRequiredService<HubDbContext>();
        database.UserGrants.Add(new UserGrant
        {
            Vid = vid,
            Kind = GrantKind.Permission,
            Value = EventsPermissions.GatesView,
            Department = Department.ED,
            ResourceScope = scope,
            Reason = GrantReason,
        });
        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task WithdrawAsync(long slotId, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        await scope.ServiceProvider.GetRequiredService<EventsDbContext>().Bookings.IgnoreQueryFilters()
            .Where(booking => booking.SlotId == slotId)
            .ExecuteDeleteAsync(cancellationToken);
    }

    private async Task RemoveGatesAsync(long eventId, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        await scope.ServiceProvider.GetRequiredService<EventsDbContext>().StandAssignments
            .Where(gate => gate.EventId == eventId)
            .ExecuteDeleteAsync(cancellationToken);
    }

    private async Task ChangeGatesAsync(long eventId, string icao, Action<EventStandAssignment> change, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        foreach (var gate in await database.StandAssignments.Where(gate => gate.EventId == eventId && gate.AirportIcao == icao).ToListAsync(cancellationToken))
        {
            change(gate);
        }

        await database.SaveChangesAsync(cancellationToken);
    }

    /// <summary>Departures a minute apart, a wide one in five, none with a gate.</summary>
    private async Task FlightsWithoutGateAsync(long eventId, int count, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<EventsDbContext>();
        database.Slots.AddRange(Enumerable.Range(0, count).Select(index =>
            PublicSlot(eventId, $"TST{index}", Ours, Away, Start.AddMinutes(index), index % 5 == 0 ? Wide : Jet)));
        await database.SaveChangesAsync(cancellationToken);
    }

    /// <summary>The same host with something happening once, just before the first command that writes with these words.</summary>
    private WebApplicationFactory<Program> Meanwhile(string words, Func<Task> happens) =>
        _factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
            services.ConfigureDbContext<EventsDbContext>(options => options.AddInterceptors(new Once(words, happens)))));

    private sealed class Once(string words, Func<Task> happens) : DbCommandInterceptor
    {
        private int _done;

        public override async ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync(
            DbCommand command,
            CommandEventData eventData,
            InterceptionResult<DbDataReader> result,
            CancellationToken cancellationToken = default)
        {
            if (command.CommandText.Contains(words, StringComparison.Ordinal) && Interlocked.Exchange(ref _done, 1) == 0)
            {
                await happens();
            }

            return result;
        }
    }
}
