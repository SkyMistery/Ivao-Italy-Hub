using IvaoHub.Modules.Events.Settings;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>The minutes a stand is taken around a flight (design of phase 8, §5.1), from the settings.</summary>
/// <param name="AfterArrival">After the on block of an arrival.</param>
/// <param name="BeforeDeparture">Before the off block of a departure.</param>
/// <param name="Gap">The least between two aircraft on the same stand; exactly these are enough.</param>
public readonly record struct GateMinutes(int AfterArrival, int BeforeDeparture, int Gap)
{
    public static GateMinutes Of(EventsSettings settings)
    {
        ArgumentNullException.ThrowIfNull(settings);
        return new GateMinutes(settings.GateMinutesAfterArrival, settings.GateMinutesBeforeDeparture, settings.GateGapMinutes);
    }
}

/// <summary>From when to when a stand is taken.</summary>
public readonly record struct Occupation(DateTime FromUtc, DateTime ToUtc)
{
    /// <summary>Whether the two share a moment; one that ends when the other starts does not. An empty bound of the other is no bound.</summary>
    public bool Meets(DateTime? fromUtc, DateTime? toUtc) => (fromUtc is null || fromUtc < ToUtc) && (toUtc is null || FromUtc < toUtc);

    /// <summary>Whether the two are closer than <paramref name="minutes"/> on one stand.</summary>
    public bool CloserThan(Occupation other, int minutes)
    {
        var gap = TimeSpan.FromMinutes(minutes);
        return other.FromUtc < ToUtc + gap && FromUtc < other.ToUtc + gap;
    }
}

/// <summary>The size of the aircraft of a flight: which type it was read from, and whether it is an estimate.</summary>
public sealed record FlightSize(string AircraftIcao, StandSize Size, bool Estimated)
{
    /// <summary>
    /// The largest of the types a flight may be flown with: the pilot's, once booked, and until then every one the slot admits (§5.1). A type
    /// nobody knows the size of says nothing; between two of one size, the one that is not an estimate.
    /// </summary>
    public static FlightSize? Largest(IEnumerable<string> types, IReadOnlyDictionary<string, AircraftSizeAnswer> sizes)
    {
        ArgumentNullException.ThrowIfNull(types);
        ArgumentNullException.ThrowIfNull(sizes);

        return types
            .Where(sizes.ContainsKey)
            .Select(type => new FlightSize(type, sizes[type].Size, sizes[type].Estimated))
            .OrderByDescending(type => type.Size)
            .ThenBy(type => type.Estimated)
            .FirstOrDefault();
    }
}

/// <summary>
/// A flight at an airport, as the rules of the gates read it: when it is there, its gate — given, proposed or of the sheet —, how large it is,
/// and the flight the same aircraft arrives or goes on with: <c>WithSlotId</c>, the other half of one stay at this airport
/// (<see cref="Turnarounds"/>).
/// </summary>
public sealed record GateFlight(
    long SlotId,
    string? Callsign,
    bool IsArrival,
    DateTime AtUtc,
    string? Gate,
    FlightSize? Size,
    long? WithSlotId);

/// <summary>What the rules of the gates say of a flight and its gate. They warn, and refuse nothing: the staff may know better (§5.2).</summary>
public enum GateWarningKind
{
    /// <summary>Another flight has the same stand, at the same time or within the minutes between two.</summary>
    SameStand,

    /// <summary>A stand that is not used together with this one is taken at the same time.</summary>
    IncompatibleStand,

    /// <summary>The aircraft is larger than the stand takes.</summary>
    AircraftTooLarge,

    /// <summary>The stand is closed always.</summary>
    StandClosed,

    /// <summary>The stand is closed for the event, in some of the flight's minutes.</summary>
    StandClosedThen,

    /// <summary>The airport has no stand of this name.</summary>
    StandUnknown,
}

/// <summary>
/// One warning, as data: the page writes it in the language on screen. The other flight is named by its callsign and never by its pilot, and
/// the hours are the ones its stand is taken, or closed.
/// </summary>
public sealed record GateWarning(
    GateWarningKind Kind,
    string? Callsign = null,
    string? Stand = null,
    DateTime? FromUtc = null,
    DateTime? ToUtc = null,
    string? AircraftIcao = null,
    StandSize? AircraftSize = null,
    bool Estimated = false,
    StandSize? StandSize = null,
    string? Note = null);

/// <summary>
/// A flight as the turnarounds read it: its rotation, the slot of the private booking linked with it, and whose it is — <c>Booker</c>, none
/// while it is free, which never leaves the server.
/// </summary>
public sealed record TurnaroundLeg(
    long SlotId,
    FlightCall Call,
    int? Booker,
    long? PairedSlotId,
    string? RotationCode,
    int? RotationLeg);

/// <summary>
/// Which arrival and which departure are one stay of one aircraft at an airport (design of phase 8, §5.1): a private arrival and its linked
/// departure, or a leg of a rotation and the next, <b>when the pilot is the same or both are still free</b>. Two pilots are two aircraft,
/// though in the timetable it is one: whoever leaves connects at the stand while whoever arrived is still on it.
/// </summary>
public static class Turnarounds
{
    /// <summary>The two halves of each stay, each way, by slot.</summary>
    /// <param name="legs">Every flight of the event at every airport of it: a rotation goes on from airport to airport.</param>
    /// <param name="airportIcao">The airport the stays are at.</param>
    public static IReadOnlyDictionary<long, long> At(string airportIcao, IReadOnlyCollection<TurnaroundLeg> legs)
    {
        ArgumentNullException.ThrowIfNull(legs);

        var here = legs.Where(leg => string.Equals(leg.Call.AirportIcao, airportIcao, StringComparison.Ordinal)).ToList();
        var departures = here.Where(leg => !leg.Call.IsArrival).ToDictionary(leg => leg.SlotId);
        var stays = new Dictionary<long, long>();

        // The next leg of each, in the order of their places: the slot of a leg is there once, whatever airports it calls at.
        var next = legs
            .Where(leg => leg is { RotationCode: not null, RotationLeg: not null })
            .DistinctBy(leg => leg.SlotId)
            .GroupBy(leg => leg.RotationCode!, StringComparer.Ordinal)
            .Select(rotation => rotation.OrderBy(leg => leg.RotationLeg).ThenBy(leg => leg.SlotId).ToList())
            .SelectMany(rotation => rotation.Zip(rotation.Skip(1)))
            .ToDictionary(pair => pair.First.SlotId, pair => pair.Second.SlotId);

        foreach (var arrival in here.Where(leg => leg.Call.IsArrival))
        {
            var after = arrival.PairedSlotId ?? (next.TryGetValue(arrival.SlotId, out var following) ? following : null);
            if (after is { } slotId
                && departures.TryGetValue(slotId, out var departure)
                && arrival.Booker == departure.Booker
                && departure.Call.AtUtc >= arrival.Call.AtUtc)
            {
                stays[arrival.SlotId] = departure.SlotId;
                stays[departure.SlotId] = arrival.SlotId;
            }
        }

        return stays;
    }
}

/// <summary>
/// The gates of one airport at an event: how long each flight holds its stand, and what is wrong with it (design of phase 8, §5.1, §5.2). Pure,
/// and worked out at every read: nothing of it is saved, so a slot moved, a booking withdrawn and a stand closed since are already in it.
/// </summary>
public sealed class AirportGates
{
    private readonly IReadOnlyList<GateFlight> _flights;
    private readonly Dictionary<long, GateFlight> _bySlot;
    private readonly Dictionary<string, AirportStand> _stands;
    private readonly IReadOnlySet<string> _names;
    private readonly ILookup<string, string> _excluded;
    private readonly ILookup<string, EventStandClosure> _closures;
    private readonly GateMinutes _minutes;

    public AirportGates(
        IReadOnlyList<GateFlight> flights,
        IReadOnlyCollection<AirportStand> stands,
        IReadOnlyCollection<EventStandClosure> closures,
        GateMinutes minutes)
    {
        ArgumentNullException.ThrowIfNull(flights);
        ArgumentNullException.ThrowIfNull(stands);
        ArgumentNullException.ThrowIfNull(closures);

        _minutes = minutes;
        _stands = stands.ToDictionary(stand => stand.Name, StringComparer.Ordinal);
        _names = _stands.Keys.ToHashSet(StringComparer.Ordinal);
        _closures = closures.ToLookup(closure => closure.Stand, StringComparer.Ordinal);

        // Written on one of the two, and read both ways.
        _excluded = stands
            .SelectMany(stand => stand.Excludes.SelectMany(other => new[] { (Of: stand.Name, Other: other), (Of: other, Other: stand.Name) }))
            .Distinct()
            .ToLookup(pair => pair.Of, pair => pair.Other, StringComparer.Ordinal);

        _flights = [.. flights.Select(flight => flight with { Gate = flight.Gate is null ? null : Named(flight.Gate) })];
        _bySlot = _flights.ToDictionary(flight => flight.SlotId);
    }

    /// <summary>The same airport with other gates: its stands and closures as they were read.</summary>
    private AirportGates(AirportGates airport, IReadOnlyList<GateFlight> flights)
    {
        (_minutes, _stands, _names, _closures, _excluded) = (airport._minutes, airport._stands, airport._names, airport._closures, airport._excluded);
        _flights = flights;
        _bySlot = flights.ToDictionary(flight => flight.SlotId);
    }

    /// <summary>The airport with these flights on this stand, everything else staying as it is: what the next gate given is asked of.</summary>
    public AirportGates With(IReadOnlyCollection<long> slotIds, string gate) =>
        new(this, [.. _flights.Select(flight => slotIds.Contains(flight.SlotId) ? flight with { Gate = Named(gate) } : flight)]);

    /// <summary>The stand a name written by hand means: the airport's, spelled as the hub spells it, or the name as it is.</summary>
    public static string Named(string gate, IReadOnlySet<string> names)
    {
        var name = StandValues.Name(gate);
        return StandValues.Known(name, names) ?? name;
    }

    /// <summary>What is wrong with the gate a flight has; nothing for one without a gate.</summary>
    public IReadOnlyList<GateWarning> Of(long slotId) =>
        _bySlot[slotId] is { Gate: { } gate } flight ? If(flight, gate) : [];

    /// <summary>What would be wrong with a flight on this stand, everything else staying as it is: what the form of its gate offers it with.</summary>
    public IReadOnlyList<GateWarning> If(long slotId, string gate) => If(_bySlot[slotId], Named(gate));

    /// <summary>The same with the other half of its stay on this stand too, so that the stand is asked for the whole of it (§5.1).</summary>
    public IReadOnlyList<GateWarning> IfTogether(long slotId, string gate) =>
        _bySlot[slotId] is var flight && Other(flight) is { } other ? If(flight, Named(gate), Stay(flight, other)) : If(flight, Named(gate));

    /// <summary>
    /// The stand the gate of a flight means: the airport's, spelled as the hub spells it — a sheet that says <c>1</c> means <c>01</c> —, or the
    /// name as it is where the airport has none; none without a gate.
    /// </summary>
    public string? StandOf(long slotId) => _bySlot[slotId].Gate;

    /// <summary>How long a flight holds the stand it has, or would.</summary>
    public Occupation OccupationOf(long slotId) => OccupationOf(_bySlot[slotId], _bySlot[slotId].Gate);

    private string Named(string gate) => Named(gate, _names);

    /// <summary>
    /// From its on block, or to its off block, for the minutes of the settings; the whole stay when the aircraft arrives and leaves from the
    /// same stand (§5.1).
    /// </summary>
    private Occupation OccupationOf(GateFlight flight, string? gate)
    {
        if (gate is not null && Other(flight) is { } other && string.Equals(other.Gate, gate, StringComparison.Ordinal))
        {
            return Stay(flight, other);
        }

        return flight.IsArrival
            ? new Occupation(flight.AtUtc, flight.AtUtc.AddMinutes(_minutes.AfterArrival))
            : new Occupation(flight.AtUtc.AddMinutes(-_minutes.BeforeDeparture), flight.AtUtc);
    }

    private static Occupation Stay(GateFlight flight, GateFlight other) =>
        flight.IsArrival ? new Occupation(flight.AtUtc, other.AtUtc) : new Occupation(other.AtUtc, flight.AtUtc);

    private GateFlight? Other(GateFlight flight) => flight.WithSlotId is { } with ? _bySlot.GetValueOrDefault(with) : null;

    private List<GateWarning> If(GateFlight flight, string gate) => If(flight, gate, OccupationOf(flight, gate));

    private List<GateWarning> If(GateFlight flight, string gate, Occupation held)
    {
        var warnings = new List<GateWarning>();
        var excluded = _excluded[gate].ToHashSet(StringComparer.Ordinal);

        foreach (var other in _flights)
        {
            // The same aircraft is never in its own way.
            if (other.Gate is not { } taken || other.SlotId == flight.SlotId || other.SlotId == flight.WithSlotId)
            {
                continue;
            }

            var same = string.Equals(taken, gate, StringComparison.Ordinal);
            if (!same && !excluded.Contains(taken))
            {
                continue;
            }

            // An arrival and its departure on one stand are one stay, told once and by the arrival.
            if (!other.IsArrival && Other(other) is { } arrival && string.Equals(arrival.Gate, taken, StringComparison.Ordinal))
            {
                continue;
            }

            var theirs = OccupationOf(other, taken);
            if (same ? held.CloserThan(theirs, _minutes.Gap) : held.Meets(theirs.FromUtc, theirs.ToUtc))
            {
                warnings.Add(new GateWarning(
                    same ? GateWarningKind.SameStand : GateWarningKind.IncompatibleStand,
                    other.Callsign,
                    taken,
                    theirs.FromUtc,
                    theirs.ToUtc));
            }
        }

        if (!_stands.TryGetValue(gate, out var stand))
        {
            // An airport whose stands nobody loaded has none to compare a name with: its page says so once, not every flight.
            if (_stands.Count > 0)
            {
                warnings.Add(new GateWarning(GateWarningKind.StandUnknown, Stand: gate));
            }

            return warnings;
        }

        if (flight.Size is { } size && stand.Size is { } takes && size.Size > takes)
        {
            warnings.Add(new GateWarning(
                GateWarningKind.AircraftTooLarge,
                Stand: gate,
                AircraftIcao: size.AircraftIcao,
                AircraftSize: size.Size,
                Estimated: size.Estimated,
                StandSize: takes));
        }

        if (stand.Closed)
        {
            warnings.Add(new GateWarning(GateWarningKind.StandClosed, Stand: gate, Note: stand.Note));
        }

        warnings.AddRange(_closures[gate]
            .Where(closure => held.Meets(closure.FromUtc, closure.ToUtc))
            .Select(closure => new GateWarning(
                GateWarningKind.StandClosedThen,
                Stand: gate,
                FromUtc: closure.FromUtc,
                ToUtc: closure.ToUtc,
                Note: closure.Note)));

        return warnings;
    }
}
