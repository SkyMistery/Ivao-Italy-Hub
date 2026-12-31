using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Settings;
using IvaoHub.Modules.Events.Stands;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// The rules of the gates that need no database (design of phase 8, §3, §5.1, §5.2; 8.4): the gate that counts and for whom, where a flight
/// calls, which arrival and departure are one stay, how long a stand is taken, and every warning. The airports, the stands and the aircraft
/// are invented.
/// </summary>
public sealed class EventsGatesTests
{
    private const string Home = "XXA1";
    private const string Away = "XXB1";
    private const string Far = "XXC1";

    private const int Pilot = 700001;
    private const int OtherPilot = 700002;

    private static readonly DateTime Evening = new(2027, 1, 16, 18, 0, 0, DateTimeKind.Utc);

    private static readonly GateMinutes Minutes = new(AfterArrival: 30, BeforeDeparture: 45, Gap: 10);

    private static readonly HashSet<string> OnlyHome = new(StringComparer.Ordinal) { Home };

    private static readonly HashSet<string> Both = new(StringComparer.Ordinal) { Home, Away };

    // ---- where a flight calls -----------------------------------------------------------------------------------------------------

    [Fact]
    public void AFlightBetweenTwoAirportsOfTheEventCallsAtBothAndAnotherAtOne()
    {
        var slot = Public(1, Home, Away);

        Assert.Equal([(Home, false, slot.OffBlockUtc!.Value), (Away, true, slot.OnBlockUtc!.Value)], Calls(slot, null, Both));
        Assert.Equal([(Home, false, slot.OffBlockUtc!.Value)], Calls(slot, null, OnlyHome));
        Assert.Empty(Calls(Public(1, Far, "XXD1"), null, Both));
    }

    [Fact]
    public void APrivateSlotIsAFlightOnlyOnceItIsBooked()
    {
        var slot = PrivateArrival(1, Evening);
        Assert.Empty(Calls(slot, null, Both));

        // Its pilot comes from another airport of the event: it leaves a gate there too.
        var booking = new EventBooking { Id = 5, SlotId = 1, OtherIcao = Away, OtherTimeUtc = Evening.AddHours(-2) };
        Assert.Equal([(Away, false, Evening.AddHours(-2)), (Home, true, Evening)], Calls(slot, booking, Both));
    }

    // ---- the gate that counts -----------------------------------------------------------------------------------------------------

    [Fact]
    public void TheConfirmedGateCountsBeforeTheSheetsAndAProposalNever()
    {
        var slot = Public(1, Home, Far, stand: "B1");

        Assert.Equal("B1", InForce(slot, null, OnlyHome, GateReader.Staff));
        Assert.Equal("B1", InForce(slot, null, OnlyHome, GateReader.Staff, Given(1, Home, "B2", StandAssignmentState.Proposed)));
        Assert.Equal("B2", InForce(slot, null, OnlyHome, GateReader.Staff, Given(1, Home, "B2")));

        // Another slot's, and one at an airport the flight does not touch or the event no longer has.
        Assert.Equal("B1", InForce(slot, null, OnlyHome, GateReader.Staff, Given(2, Home, "B2")));
        Assert.Equal("B1", InForce(slot, null, new HashSet<string>(StringComparer.Ordinal) { Far }, GateReader.Staff, Given(1, Home, "B2")));
    }

    /// <summary>
    /// What a pilot reads until 8.7: the sheet's gate, corrected at once when the staff confirm another over it — never a gate given where the
    /// sheet gave none, which waits for its hour.
    /// </summary>
    [Fact]
    public void ThePilotReadsTheSheetsGateWithItsCorrectionAndNoOther()
    {
        Assert.Equal("B2", InForce(Public(1, Home, Far, stand: "B1"), null, OnlyHome, GateReader.Pilot, Given(1, Home, "B2")));
        Assert.Equal("B1", InForce(Public(1, Home, Far, stand: "B1"), null, OnlyHome, GateReader.Pilot, Given(1, Home, "B2", StandAssignmentState.Proposed)));

        var bare = Public(1, Home, Far);
        Assert.Equal("B2", InForce(bare, null, OnlyHome, GateReader.Staff, Given(1, Home, "B2")));
        Assert.Null(InForce(bare, null, OnlyHome, GateReader.Pilot, Given(1, Home, "B2")));

        var booking = new EventBooking { Id = 5, SlotId = 1, OtherIcao = Far, OtherTimeUtc = Evening.AddHours(-2) };
        Assert.Null(InForce(PrivateArrival(1, Evening), booking, OnlyHome, GateReader.Pilot, Given(1, Home, "B2", bookingId: 5)));
    }

    [Fact]
    public void ThePrivateSlotsGateCountsWhileItsBookingIsThere()
    {
        var slot = PrivateArrival(1, Evening);
        var booking = new EventBooking { Id = 5, SlotId = 1, OtherIcao = Far, OtherTimeUtc = Evening.AddHours(-2) };
        var gate = Given(1, Home, "B2", bookingId: 5);

        Assert.Equal("B2", InForce(slot, booking, OnlyHome, GateReader.Staff, gate));
        Assert.Null(InForce(slot, null, OnlyHome, GateReader.Staff, gate));

        // Withdrawn, and booked again by another: another flight.
        booking.Id = 6;
        Assert.Null(InForce(slot, booking, OnlyHome, GateReader.Staff, gate));
    }

    [Fact]
    public void TheSheetsGateIsAtTheAirportOfTheSlotAlone()
    {
        var slot = Public(1, Home, Away, stand: "B1");

        Assert.Equal("B1", GateInForce.OfTheSheet(slot, Home));
        Assert.Null(GateInForce.OfTheSheet(slot, Away));
        Assert.Null(GateInForce.OfTheSheet(Public(1, Home, Away, stand: "  "), Home));
        Assert.Equal("C3", GateInForce.Of(slot, null, Away, [Given(1, Away, "C3")], Both, GateReader.Staff));
    }

    // ---- one stay, or two ---------------------------------------------------------------------------------------------------------

    [Theory]
    [InlineData(Pilot, Pilot, true)]
    [InlineData(null, null, true)]
    [InlineData(Pilot, OtherPilot, false)]
    [InlineData(Pilot, null, false)]
    [InlineData(null, Pilot, false)]
    public void TwoLegsOfARotationAreOneStayWhenThePilotIsTheSameOrBothAreFree(int? first, int? second, bool one)
    {
        var stays = Turnarounds.At(Home, [Leg(1, Home, arrival: true, Evening, first, 1), Leg(2, Home, arrival: false, Evening.AddHours(1), second, 2)]);

        Assert.Equal(one ? new Dictionary<long, long> { [1] = 2, [2] = 1 } : [], stays);
    }

    [Fact]
    public void OnlyTheNextLegOfTheSameRotationGoesOnFromAnArrival()
    {
        TurnaroundLeg[] legs =
        [
            Leg(1, Away, arrival: false, Evening, null, 1),
            Leg(1, Home, arrival: true, Evening.AddHours(1), null, 1),
            Leg(2, Home, arrival: false, Evening.AddHours(2), null, 2),
            Leg(2, Away, arrival: true, Evening.AddHours(3), null, 2),
            Leg(3, Away, arrival: false, Evening.AddHours(4), null, 3),

            // A departure of another rotation, whose code differs by its case alone.
            Leg(9, Home, arrival: false, Evening.AddHours(2), null, 2) with { RotationCode = "r1" },
        ];

        Assert.Equal(new Dictionary<long, long> { [1] = 2, [2] = 1 }, Turnarounds.At(Home, legs));
        Assert.Equal(new Dictionary<long, long> { [2] = 3, [3] = 2 }, Turnarounds.At(Away, legs));

        // The leg in between deleted since: the ones around it follow each other, and the first does not land where the third leaves from.
        Assert.Empty(Turnarounds.At(Home, [legs[1], legs[4]]));
    }

    [Fact]
    public void APrivateArrivalAndItsLinkedDepartureAreOneStay()
    {
        var arrival = Leg(1, Home, arrival: true, Evening, Pilot, null) with { RotationCode = null, PairedSlotId = 2 };
        var departure = Leg(2, Home, arrival: false, Evening.AddHours(1), Pilot, null) with { RotationCode = null, PairedSlotId = 1 };

        Assert.Equal(new Dictionary<long, long> { [1] = 2, [2] = 1 }, Turnarounds.At(Home, [arrival, departure]));
        Assert.Empty(Turnarounds.At(Home, [arrival, departure with { Booker = OtherPilot }]));
        Assert.Empty(Turnarounds.At(Home, [arrival]));
    }

    // ---- how long a stand is taken ------------------------------------------------------------------------------------------------

    [Fact]
    public void AnArrivalHoldsItsStandAfterItADepartureBeforeItAndOneStayAllAlong()
    {
        var out1 = Evening.AddHours(3);
        var alone = Gates([Flight(1, true, Evening, "B1"), Flight(2, false, out1, "B1")]);
        Assert.Equal(new Occupation(Evening, Evening.AddMinutes(30)), alone.OccupationOf(1));
        Assert.Equal(new Occupation(out1.AddMinutes(-45), out1), alone.OccupationOf(2));

        var together = Gates([Flight(1, true, Evening, "B1", with: 2), Flight(2, false, out1, "B1", with: 1)]);
        Assert.Equal(new Occupation(Evening, out1), together.OccupationOf(1));
        Assert.Equal(new Occupation(Evening, out1), together.OccupationOf(2));

        // Moved to another stand in between, or with one of the two not given yet: each its own minutes.
        var apart = Gates([Flight(1, true, Evening, "B1", with: 2), Flight(2, false, out1, null, with: 1)]);
        Assert.Equal(new Occupation(Evening, Evening.AddMinutes(30)), apart.OccupationOf(1));
        Assert.Equal(new Occupation(out1.AddMinutes(-45), out1), apart.OccupationOf(2));
    }

    // ---- the warnings -------------------------------------------------------------------------------------------------------------

    /// <summary>
    /// With the design's minutes two aircraft share a stand when at least 85 minutes part the on block of one and the off block of the other
    /// (30 + 45 + 10): 85 are enough, 84 are not.
    /// </summary>
    [Theory]
    [InlineData(84, true)]
    [InlineData(85, false)]
    public void TwoFlightsOnOneStandAreTooCloseUnderTheMinutesBetweenThem(int minutes, bool warned)
    {
        var gates = Gates([Flight(1, true, Evening, "B1"), Flight(2, false, Evening.AddMinutes(minutes), "b1 ")]);

        Assert.Equal(warned ? [GateWarningKind.SameStand] : [], Kinds(gates, 1));
        Assert.Equal(warned ? [GateWarningKind.SameStand] : [], Kinds(gates, 2));
        if (warned)
        {
            var warning = Assert.Single(gates.Of(1));
            Assert.Equal(("TST2", "B1", Evening.AddMinutes(39), Evening.AddMinutes(84)), (warning.Callsign, warning.Stand, warning.FromUtc, warning.ToUtc));
        }
    }

    [Fact]
    public void OneAircraftIsNeverInItsOwnWayAndIsToldOnceToTheOthers()
    {
        var gates = Gates(
        [
            Flight(1, true, Evening, "B1", with: 2),
            Flight(2, false, Evening.AddHours(3), "B1", with: 1),
            Flight(3, true, Evening.AddHours(1), "B1"),
        ]);

        Assert.Equal([GateWarningKind.SameStand], Kinds(gates, 1));
        Assert.Equal([GateWarningKind.SameStand], Kinds(gates, 2));
        var stay = Assert.Single(gates.Of(3));
        Assert.Equal(("TST1", Evening, Evening.AddHours(3)), (stay.Callsign, stay.FromUtc, stay.ToUtc));
    }

    /// <summary>Two free legs on one stand, booked by two pilots: the warning is there from that moment, and nothing moved.</summary>
    [Fact]
    public void AStayThatBecomesTwoAircraftIsAWarning()
    {
        var out1 = Evening.AddMinutes(60);
        GateFlight[] free = [Flight(1, true, Evening, "B1", with: 2), Flight(2, false, out1, "B1", with: 1)];
        Assert.Empty(Gates(free).Of(1));

        GateFlight[] booked = [free[0] with { WithSlotId = null }, free[1] with { WithSlotId = null }];
        Assert.Equal([GateWarningKind.SameStand], Kinds(Gates(booked), 1));
    }

    [Fact]
    public void AnIncompatibleStandIsReadBothWaysAndWhileItIsTaken()
    {
        GateFlight[] flights = [Flight(1, true, Evening, "B1"), Flight(2, true, Evening.AddMinutes(29), "B2"), Flight(3, true, Evening.AddMinutes(30), "B2")];
        var gates = Gates(flights, [Stand("B1", excludes: ["B2"]), Stand("B2")]);

        var warning = Assert.Single(gates.Of(1));
        Assert.Equal((GateWarningKind.IncompatibleStand, "B2", "TST2"), (warning.Kind, warning.Stand, warning.Callsign));
        Assert.Contains(gates.Of(2), other => other is { Kind: GateWarningKind.IncompatibleStand, Callsign: "TST1" });
        Assert.DoesNotContain(gates.Of(3), other => other.Kind == GateWarningKind.IncompatibleStand);
    }

    [Fact]
    public void AnAircraftLargerThanTheStandIsAWarningThatSaysWhenItIsAnEstimate()
    {
        var gates = Gates(
            [
                Flight(1, true, Evening, "B1", size: new FlightSize("XE1W", StandSize.E, Estimated: true)),
                Flight(2, true, Evening.AddHours(2), "B1", size: new FlightSize("XE1J", StandSize.C, Estimated: false)),
                Flight(3, true, Evening.AddHours(4), "B1"),
                Flight(4, true, Evening.AddHours(6), "B2", size: new FlightSize("XE1W", StandSize.F, Estimated: false)),
            ],
            [Stand("B1", StandSize.C), Stand("B2")]);

        var warning = Assert.Single(gates.Of(1));
        Assert.Equal(
            (GateWarningKind.AircraftTooLarge, "XE1W", StandSize.E, StandSize.C, true),
            (warning.Kind, warning.AircraftIcao, warning.AircraftSize, warning.StandSize, warning.Estimated));

        // It fits; nobody knows the size of the aircraft; nobody wrote the size of the stand.
        Assert.All([2, 3, 4], slot => Assert.Empty(gates.Of(slot)));
    }

    [Fact]
    public void AStandClosedAlwaysOrInTheMinutesOfTheFlightIsAWarning()
    {
        var gates = Gates(
            [Flight(1, true, Evening, "B1"), Flight(2, true, Evening, "B2"), Flight(3, true, Evening, "B3"), Flight(4, true, Evening, "B4")],
            [Stand("B1", closed: true), Stand("B2"), Stand("B3"), Stand("B4")],
            [
                new EventStandClosure { Stand = "B2" },
                new EventStandClosure { Stand = "B3", FromUtc = Evening.AddMinutes(30) },
                new EventStandClosure { Stand = "B4", FromUtc = Evening.AddMinutes(29), ToUtc = Evening.AddHours(1), Note = "works" },
            ]);

        Assert.Equal([GateWarningKind.StandClosed], Kinds(gates, 1));
        Assert.Equal([GateWarningKind.StandClosedThen], Kinds(gates, 2));
        Assert.Empty(gates.Of(3));
        Assert.Equal("works", Assert.Single(gates.Of(4)).Note);
    }

    [Fact]
    public void ANameThatIsNoStandOfTheAirportIsAWarningOnlyWhereTheHubKnowsItsStands()
    {
        GateFlight[] flights = [Flight(1, true, Evening, "TBD"), Flight(2, true, Evening, "1"), Flight(3, true, Evening, null)];

        Assert.Equal([GateWarningKind.StandUnknown], Kinds(Gates(flights, [Stand("01")]), 1));
        Assert.Empty(Gates(flights, [Stand("01")]).Of(2));
        Assert.Empty(Gates(flights, [Stand("01")]).Of(3));
        Assert.Empty(Gates(flights, []).Of(1));

        // Even there two flights with one name are on one stand.
        Assert.Equal([GateWarningKind.SameStand], Kinds(Gates([Flight(1, true, Evening, "T1 C14"), Flight(2, true, Evening, "t1 c14")], []), 1));
    }

    /// <summary>What the board draws a flight on (8.5): the browser is never to match the names of a sheet with the airport's by itself.</summary>
    [Fact]
    public void TheStandOfAFlightIsTheAirportsHoweverItsGateIsWritten()
    {
        var gates = Gates(
            [Flight(1, true, Evening, "1"), Flight(2, true, Evening, "b12"), Flight(3, true, Evening, " tbd "), Flight(4, true, Evening, null)],
            [Stand("01"), Stand("B12")]);

        Assert.Equal(["01", "B12", "TBD", null], new long[] { 1, 2, 3, 4 }.Select(gates.StandOf));
    }

    /// <summary>What the form offers a flight: every stand as it would be with the flight on it, the others where they are.</summary>
    [Fact]
    public void AStandIsAskedAsIfTheFlightWereOnIt()
    {
        var gates = Gates(
            [Flight(1, true, Evening, "B1", with: 2), Flight(2, false, Evening.AddHours(1), "B2", with: 1), Flight(3, true, Evening, "B3")],
            [Stand("B1"), Stand("B2"), Stand("B3")]);

        Assert.Empty(gates.If(1, "B1"));
        Assert.Empty(gates.If(1, "B2"));
        Assert.Equal([GateWarningKind.SameStand], gates.If(1, "B3").Select(warning => warning.Kind));
    }

    [Fact]
    public void TheLargestOfTheTypesAFlightMayBeFlownWithIsTheOneThatCounts()
    {
        var sizes = new Dictionary<string, AircraftSizeAnswer>(StringComparer.Ordinal)
        {
            ["XE1J"] = new(StandSize.C, Estimated: true),
            ["XE1K"] = new(StandSize.C, Estimated: false),
            ["XE1W"] = new(StandSize.E, Estimated: true),
        };

        Assert.Equal(new FlightSize("XE1W", StandSize.E, Estimated: true), FlightSize.Largest(["XE1J", "XE1W", "XE1X"], sizes));
        Assert.Equal(new FlightSize("XE1K", StandSize.C, Estimated: false), FlightSize.Largest(["XE1J", "XE1K"], sizes));
        Assert.Null(FlightSize.Largest(["XE1X"], sizes));
    }

    [Fact]
    public void TheSettingsOfTheGatesAreTheDesignsAndAreRanged()
    {
        var settings = new EventsSettings();
        Assert.Equal((30, 45, 10), (settings.GateMinutesAfterArrival, settings.GateMinutesBeforeDeparture, settings.GateGapMinutes));

        var validator = new EventsSettingsValidator();
        Assert.True(validator.Validate(settings).IsValid);
        Assert.True(validator.Validate(settings with { GateGapMinutes = 0 }).IsValid);
        Assert.False(validator.Validate(settings with { GateGapMinutes = -1 }).IsValid);
        Assert.False(validator.Validate(settings with { GateMinutesAfterArrival = 0 }).IsValid);
        Assert.False(validator.Validate(settings with { GateMinutesBeforeDeparture = EventsSettingsValidator.MaxGateMinutes + 1 }).IsValid);
    }

    // ---- the pieces ---------------------------------------------------------------------------------------------------------------

    private static List<(string, bool, DateTime)> Calls(EventSlot slot, EventBooking? booking, IReadOnlySet<string> airports) =>
        [.. GateInForce.Calls(slot, booking, airports).Select(call => (call.AirportIcao, call.IsArrival, call.AtUtc))];

    private static string? InForce(EventSlot slot, EventBooking? booking, IReadOnlySet<string> airports, GateReader reader, params EventStandAssignment[] given) =>
        GateInForce.Of(slot, booking, slot.EventAirportIcao, given, airports, reader);

    private static List<GateWarningKind> Kinds(AirportGates gates, long slotId) => [.. gates.Of(slotId).Select(warning => warning.Kind)];

    /// <summary>The gates of an airport; its stands, where the test names none, the ones its flights are on.</summary>
    private static AirportGates Gates(GateFlight[] flights, AirportStand[]? stands = null, EventStandClosure[]? closures = null) => new(
        flights,
        stands ?? [.. flights.Select(flight => flight.Gate).OfType<string>().Select(StandValues.Name).Distinct().Select(name => Stand(name))],
        closures ?? [],
        Minutes);

    private static GateFlight Flight(long slotId, bool arrival, DateTime at, string? gate, long? with = null, FlightSize? size = null) =>
        new(slotId, $"TST{slotId}", arrival, at, gate, size, with);

    private static AirportStand Stand(string name, StandSize? size = null, bool closed = false, string[]? excludes = null) =>
        new() { AirportIcao = Home, Name = name, Size = size, Closed = closed, Excludes = excludes ?? [] };

    private static TurnaroundLeg Leg(long slotId, string icao, bool arrival, DateTime at, int? booker, int? leg) =>
        new(slotId, new FlightCall(icao, arrival, at, null), booker, null, "R1", leg);

    private static EventStandAssignment Given(
        long slotId,
        string icao,
        string stand,
        StandAssignmentState state = StandAssignmentState.Confirmed,
        long? bookingId = null) =>
        new() { SlotId = slotId, AirportIcao = icao, Stand = stand, State = state, BookingId = bookingId };

    private static EventSlot Public(long id, string from, string to, string? stand = null) => new()
    {
        Id = id,
        Kind = SlotKind.Public,
        EventAirportIcao = from,
        Callsign = $"TST{id}",
        AircraftTypes = ["XE1J"],
        DepartureIcao = from,
        ArrivalIcao = to,
        OffBlockUtc = Evening,
        OnBlockUtc = Evening.AddHours(2),
        Stand = stand,
    };

    private static EventSlot PrivateArrival(long id, DateTime onBlock) => new()
    {
        Id = id,
        Kind = SlotKind.Private,
        EventAirportIcao = Home,
        IsArrival = true,
        OnBlockUtc = onBlock,
    };
}
