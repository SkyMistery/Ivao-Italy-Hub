using System.Diagnostics;
using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Stands;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// What the hub proposes for the flights without a gate (design of phase 8, §5.3; 8.6): who goes first, which stand wins, what is never
/// proposed, one stand for one stay, and the reason of every flight left without. The airports, the airlines, the stands and the aircraft are
/// invented.
/// </summary>
public sealed class EventsGateProposerTests
{
    private const string Home = "XXA1";

    private static readonly DateTime Evening = new(2027, 1, 16, 18, 0, 0, DateTimeKind.Utc);

    private static readonly GateMinutes Minutes = new(AfterArrival: 30, BeforeDeparture: 45, Gap: 10);

    private readonly ITestOutputHelper _output;

    public EventsGateProposerTests(ITestOutputHelper output) => _output = output;

    // ---- who goes first, and which stand wins ----------------------------------------------------------------------------------------

    /// <summary>One stand takes the large aircraft and the small one: the large one has it, though it comes later.</summary>
    [Fact]
    public void TheLargerAircraftGoesFirstAndThenTheEarlier()
    {
        Proposes(
            [Flight(1, Evening), Flight(2, Evening.AddMinutes(20), StandSize.E), Flight(3, Evening.AddMinutes(-5))],
            [Stand("1", StandSize.E), Stand("2", StandSize.C)],
            given: [(2, "1"), (3, "2")],
            left: [(1, GateLeftOutReason.StandsTaken)]);
    }

    [Fact]
    public void TheAirlinesOwnStandWinsThenTheSmallestThenTheOrderOfTheNamesAndAnotherAirlinesIsLast()
    {
        AirportStand[] stands =
        [
            Stand("1", StandSize.C, airlines: ["OTH"]),
            Stand("10", StandSize.C),
            Stand("2", StandSize.C),
            Stand("3", StandSize.D),
            Stand("20", StandSize.F, airlines: ["TST", "OTH"]),
        ];
        var at = Enumerable.Range(1, 5).Select(slot => Flight(slot, Evening)).ToArray();

        Proposes(at, stands, given: [(1, "20"), (2, "2"), (3, "10"), (4, "3"), (5, "1")]);

        // Whose airline nobody has a stand of, and who has none — a registration — take nobody's first.
        Proposes([Flight(1, Evening, callsign: "NEW12")], stands, given: [(1, "2")]);
        Proposes([Flight(1, Evening, callsign: "TSTAB")], stands, given: [(1, "2")]);
        Proposes([Flight(1, Evening, callsign: null)], stands, given: [(1, "2")]);
    }

    [Theory]
    [InlineData(StandUse.Cargo)]
    [InlineData(StandUse.GeneralAviation)]
    [InlineData(StandUse.Other)]
    public void AStandForSomethingElseIsForTheAirlinesItNamesAlone(StandUse use)
    {
        Proposes([Flight(1, Evening)], [Stand("1", StandSize.C, use, ["TST"])], given: [(1, "1")]);
        Proposes([Flight(1, Evening)], [Stand("1", StandSize.C, use, ["OTH"])], left: [(1, GateLeftOutReason.StandsForOthers)]);
        Proposes([Flight(1, Evening)], [Stand("1", StandSize.C, use)], left: [(1, GateLeftOutReason.StandsForOthers)]);
        Proposes([Flight(1, Evening, callsign: null)], [Stand("1", StandSize.C, use, ["TST"])], left: [(1, GateLeftOutReason.StandsForOthers)]);
        Proposes([Flight(1, Evening)], [Stand("1", StandSize.C, StandUse.Airline, ["OTH"])], given: [(1, "1")]);
    }

    // ---- what is never proposed --------------------------------------------------------------------------------------------------------

    [Fact]
    public void AStandWithoutASizeIsNeverProposedNorOneTooSmallNorAnyForAnAircraftNobodyKnows()
    {
        Proposes([Flight(1, Evening)], [Stand("1", null), Stand("2", StandSize.B)], left: [(1, GateLeftOutReason.StandsTooSmall)]);
        Proposes([Flight(1, Evening)], [], left: [(1, GateLeftOutReason.StandsTooSmall)]);
        Proposes([Flight(1, Evening, size: null)], [Stand("1", StandSize.F)], left: [(1, GateLeftOutReason.AircraftSizeUnknown)]);
    }

    [Fact]
    public void AStandClosedAlwaysOrInTheHoursOfTheFlightIsNotProposed()
    {
        var works = new EventStandClosure { Stand = "2", FromUtc = Evening.AddMinutes(29) };

        Proposes([Flight(1, Evening)], [Stand("1", StandSize.C, closed: true), Stand("2", StandSize.C)], [works], left: [(1, GateLeftOutReason.StandsClosed)]);
        Proposes([Flight(1, Evening.AddMinutes(-1))], [Stand("1", StandSize.C, closed: true), Stand("2", StandSize.C)], [works], given: [(1, "2")]);
    }

    [Fact]
    public void AStandTakenOrBesideATakenOneItIsNotUsedWithIsNotProposed()
    {
        AirportStand[] stands = [Stand("1", StandSize.C), Stand("1A", StandSize.C, excludes: ["1"]), Stand("2", StandSize.C, closed: true)];

        // On 1 until 18:30, and ten minutes more for the same stand.
        Proposes([Flight(1, Evening, gate: "1"), Flight(2, Evening.AddMinutes(29))], stands, left: [(2, GateLeftOutReason.StandsTaken)]);
        Proposes([Flight(1, Evening, gate: "1"), Flight(2, Evening.AddMinutes(30))], stands, given: [(2, "1A")]);
        Proposes([Flight(1, Evening, gate: "1"), Flight(2, Evening.AddMinutes(40))], stands, given: [(2, "1")]);

        // And the proposals see each other: the second of the two finds neither.
        Proposes([Flight(1, Evening), Flight(2, Evening)], stands, given: [(1, "1")], left: [(2, GateLeftOutReason.StandsTaken)]);
    }

    // ---- one stay, one stand -------------------------------------------------------------------------------------------------------------

    [Fact]
    public void AnArrivalAndItsDepartureHaveOneStandForTheWholeStayOrNone()
    {
        GateFlight[] flights = [Flight(1, Evening, with: 2), Flight(2, Evening.AddHours(3), arrival: false, with: 1), Flight(3, Evening.AddHours(1), gate: "1")];

        // 1 is free when it lands and when it leaves, and not in between.
        Proposes(flights, [Stand("1", StandSize.C)], left: [(1, GateLeftOutReason.StandsTaken), (2, GateLeftOutReason.StandsTaken)]);
        Proposes(flights, [Stand("1", StandSize.C), Stand("2", StandSize.C)], given: [(1, "2"), (2, "2")]);

        // The larger of the two is what the stand has to take, and the airline of either is the stand's.
        flights[1] = flights[1] with { Size = Size(StandSize.E), Callsign = "OTH2" };
        Proposes(
            flights,
            [Stand("1", StandSize.C), Stand("2", StandSize.E), Stand("3", StandSize.E, airlines: ["OTH"])],
            given: [(1, "3"), (2, "3")]);
    }

    /// <summary>Two pilots on the two legs are two flights like any other: on one stand they would be a conflict, and the proposal makes none.</summary>
    [Fact]
    public void TwoPilotsAreTwoFlights()
    {
        Proposes(
            [Flight(1, Evening), Flight(2, Evening.AddMinutes(60), arrival: false)],
            [Stand("1", StandSize.C), Stand("2", StandSize.C)],
            given: [(1, "1"), (2, "2")]);
    }

    /// <summary>
    /// The aircraft is where the staff put it: its departure is proposed there, before a larger aircraft may take the stand, or nowhere.
    /// </summary>
    [Fact]
    public void AFlightWhoseAircraftIsAlreadyOnAStandIsProposedThereOrNowhere()
    {
        GateFlight[] flights = [Flight(1, Evening, gate: "1", with: 2), Flight(2, Evening.AddHours(3), arrival: false, with: 1), Flight(3, Evening.AddHours(1), StandSize.E)];

        Proposes(flights, [Stand("1", StandSize.E), Stand("2", StandSize.C)], given: [(2, "1")], left: [(3, GateLeftOutReason.StandsTaken)]);

        // Whatever the stand is for: whoever wrote it knew.
        Proposes([.. flights[..2]], [Stand("1", StandSize.C, StandUse.Cargo)], given: [(2, "1")]);

        foreach (var stand in new[] { Stand("1", StandSize.B), Stand("1", StandSize.C, closed: true) })
        {
            Proposes([.. flights[..2]], [stand, Stand("2", StandSize.C)], left: [(2, GateLeftOutReason.SameAircraftElsewhere)]);
        }

        // Nobody wrote the size of the stand, or it is a name of the staff's own: nothing says that it does not work, nor that it does.
        Proposes([.. flights[..2]], [Stand("1", null), Stand("2", StandSize.C)], left: [(2, GateLeftOutReason.SameAircraftUnchecked)]);
        Proposes([.. flights[..2]], [Stand("2", StandSize.C)], left: [(2, GateLeftOutReason.SameAircraftUnchecked)]);

        // Somebody else is on it in between.
        flights[2] = Flight(3, Evening.AddHours(1), gate: "1");
        Proposes(flights, [Stand("1", StandSize.C), Stand("2", StandSize.C)], left: [(2, GateLeftOutReason.SameAircraftElsewhere)]);
    }

    // ---- the whole evening ------------------------------------------------------------------------------------------------------------

    /// <summary>
    /// A hundred and fifty flights on a hundred and ninety-two stands, with a few of everything: the same answer whatever order they come in,
    /// every flight in one of the two lists, no gate the staff wrote is moved, and no warning anywhere. The time is written in the log, with a
    /// bound that only something quadratic gone wrong would pass.
    /// </summary>
    [Fact]
    public void AWholeEveningIsTheSameInAnyOrderAndBringsNoWarning()
    {
        var random = new Random(86);
        var stands = Enumerable.Range(1, 192)
            .Select(number => Stand(
                $"{number}",
                number % 12 == 0 ? null : (StandSize)(1 + (number % 5)),
                number % 10 == 0 ? StandUse.Cargo : null,
                number % 7 == 0 ? ["TST"] : [],
                closed: number % 31 == 0,
                excludes: number % 9 == 0 ? [$"{number - 1}"] : []))
            .ToArray();
        var flights = Enumerable.Range(1, 150)
            .Select(slot => Flight(
                slot,
                Evening.AddMinutes(random.Next(0, 240)),
                (StandSize)(2 + random.Next(0, 4)),
                arrival: slot % 2 == 1,
                gate: null,
                with: null,
                callsign: slot % 4 == 0 ? $"OTH{slot}" : $"TST{slot}"))
            .ToArray();

        // Some stays, and a few gates of the staff's far apart, on stands nothing is wrong with.
        for (var slot = 1; slot < 60; slot += 2)
        {
            flights[slot - 1] = flights[slot - 1] with { WithSlotId = slot + 1 };
            flights[slot] = flights[slot] with { WithSlotId = slot, AtUtc = flights[slot - 1].AtUtc.AddMinutes(90) };
        }

        foreach (var (slot, stand) in new[] { (101, "4"), (102, "9"), (103, "14") })
        {
            flights[slot - 1] = flights[slot - 1] with { Gate = stand, Size = Size(StandSize.C) };
        }

        var clock = Stopwatch.StartNew();
        var proposal = GateProposer.Propose(flights, stands, [], Minutes);
        clock.Stop();
        _output.WriteLine($"150 flights, 192 stands: {clock.Elapsed.TotalMilliseconds:F1} ms, {proposal.Proposed.Count} proposed, {proposal.Left.Count} left.");
        Assert.True(clock.Elapsed < TimeSpan.FromSeconds(2));

        random.Shuffle(flights);
        random.Shuffle(stands);
        var again = GateProposer.Propose(flights, stands, [], Minutes);
        Assert.Equal(proposal.Proposed, again.Proposed);
        Assert.Equal(proposal.Left, again.Left);

        Assert.Equal(
            flights.Where(flight => flight.Gate is null).Select(flight => flight.SlotId).Order(),
            proposal.Proposed.Select(given => given.SlotId).Concat(proposal.Left.Select(flight => flight.SlotId)).Order());

        var given = proposal.Proposed.ToDictionary(one => one.SlotId, one => one.Stand);
        var gates = new AirportGates([.. flights.Select(flight => flight with { Gate = flight.Gate ?? given.GetValueOrDefault(flight.SlotId) })], stands, [], Minutes);
        Assert.All(given.Keys, slot => Assert.Empty(gates.Of(slot)));
        Assert.DoesNotContain(given.Values, stand => stands.Single(one => one.Name == stand).Size is null);
    }

    [Theory]
    [InlineData("TST12", "TST")]
    [InlineData(" tst4ab ", "TST")]
    [InlineData("XABCD", null)]
    [InlineData("X123A", null)]
    [InlineData("TST", null)]
    [InlineData(null, null)]
    public void TheAirlineOfACallsignIsItsThreeLettersBeforeADigit(string? callsign, string? airline) =>
        Assert.Equal(airline, StandValues.AirlineOf(callsign));

    // ---- the pieces ---------------------------------------------------------------------------------------------------------------------

    private static void Proposes(
        GateFlight[] flights,
        AirportStand[] stands,
        EventStandClosure[]? closures = null,
        (long, string)[]? given = null,
        (long, GateLeftOutReason)[]? left = null)
    {
        var proposal = GateProposer.Propose(flights, stands, closures ?? [], Minutes);

        Assert.Equal(given ?? [], proposal.Proposed.Select(one => (one.SlotId, one.Stand)).Order());
        Assert.Equal(left ?? [], proposal.Left.Select(one => (one.SlotId, one.Reason)).Order());
    }

    private static GateFlight Flight(
        long slotId,
        DateTime at,
        StandSize? size = StandSize.C,
        bool arrival = true,
        string? gate = null,
        long? with = null,
        string? callsign = "TST1") =>
        new(slotId, callsign, arrival, at, gate, size is { } known ? Size(known) : null, with);

    private static FlightSize Size(StandSize size) => new("XE1J", size, Estimated: true);

    private static AirportStand Stand(string name, StandSize? size, StandUse? use = null, string[]? airlines = null, bool closed = false, string[]? excludes = null) =>
        new() { AirportIcao = Home, Name = name, Size = size, Use = use, Airlines = airlines ?? [], Closed = closed, Excludes = excludes ?? [] };
}
