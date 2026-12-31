namespace IvaoHub.Modules.Events.Stands;

/// <summary>Why the proposal left a flight without a gate (design of phase 8, §5.3, point 5).</summary>
public enum GateLeftOutReason
{
    /// <summary>Nobody knows how large the aircraft is, so no stand is known to be enough.</summary>
    AircraftSizeUnknown,

    /// <summary>No stand with a size takes one this large.</summary>
    StandsTooSmall,

    /// <summary>The ones that would are for cargo, general aviation or something else, and do not name its airline.</summary>
    StandsForOthers,

    /// <summary>The ones it could use are closed in its hours.</summary>
    StandsClosed,

    /// <summary>The ones it could use are taken in its hours, or one not used together with them is.</summary>
    StandsTaken,

    /// <summary>The other half of its stay has a gate the staff wrote, where this one cannot be proposed: whether the aircraft moves is theirs to say.</summary>
    SameAircraftElsewhere,

    /// <summary>The other half of its stay has a gate the hub cannot check: a stand without a size, or a name that is no stand of the airport.</summary>
    SameAircraftUnchecked,

    /// <summary>A gate that no longer counts, of another FIR, holds its place: it is not the writer's to take away.</summary>
    GateOfAnotherFir,
}

/// <summary>A flight and the stand proposed for it.</summary>
public sealed record GateProposed(long SlotId, string Stand);

/// <summary>A flight left without a gate, and why; <c>Stand</c> is where the other half of its stay is.</summary>
public sealed record GateLeftOut(long SlotId, GateLeftOutReason Reason, string? Stand = null);

/// <summary>What the hub proposes for the flights of an airport without a gate: each is in one of the two.</summary>
public sealed record GateProposal(IReadOnlyList<GateProposed> Proposed, IReadOnlyList<GateLeftOut> Left);

/// <summary>
/// «Propose the gates» (design of phase 8, §5.3; 8.6): a stand for every flight of an airport that has none, or the reason there is none. Pure,
/// and the same for the same data in whatever order it comes.
/// <list type="number">
/// <item>The larger aircraft first, then by the hour; before them all the flights whose aircraft is already on a stand, which have no
/// other to choose and would find it taken.</item>
/// <item>A stand with a size, large enough, and with nothing wrong: what is wrong is asked of <see cref="AirportGates"/>, as the page asks
/// it, with the gates given until then — so that a proposal never brings a warning of its own.</item>
/// <item>The one of its airline first, another airline's last; then the smallest; then the order people read stands in.</item>
/// <item>An arrival and its departure, when they are one stay, get one stand for the whole of it, or none.</item>
/// </list>
/// </summary>
public static class GateProposer
{
    /// <summary>
    /// The proposal for the <paramref name="flights"/> without a gate; the others, which are every other flight at the airport, hold theirs.
    /// </summary>
    public static GateProposal Propose(
        IReadOnlyList<GateFlight> flights,
        IReadOnlyCollection<AirportStand> stands,
        IReadOnlyCollection<EventStandClosure> closures,
        GateMinutes minutes)
    {
        ArgumentNullException.ThrowIfNull(flights);
        ArgumentNullException.ThrowIfNull(stands);

        var gates = new AirportGates(flights, stands, closures, minutes);
        var ordered = StandValues.InOrder(stands, stand => stand.Name).ToList();
        var names = stands.Select(stand => stand.Name).ToHashSet(StringComparer.Ordinal);
        var bySlot = flights.ToDictionary(flight => flight.SlotId);

        var proposed = new List<GateProposed>();
        var left = new List<GateLeftOut>();
        foreach (var stay in flights
            .Where(flight => flight.Gate is null)
            .Select(flight => Stay.Of(flight, flight.WithSlotId is { } with ? bySlot.GetValueOrDefault(with) : null, names))
            .DistinctBy(stay => stay.Slots[0])
            .OrderByDescending(stay => stay.At is not null)
            .ThenByDescending(stay => stay.Size)
            .ThenBy(stay => stay.FromUtc)
            .ThenBy(stay => stay.Slots[0]))
        {
            var (stand, reason) = Choose(stay, gates, ordered);
            if (stand is null)
            {
                left.AddRange(stay.Slots.Select(slot => new GateLeftOut(slot, reason, reason is GateLeftOutReason.SameAircraftElsewhere or GateLeftOutReason.SameAircraftUnchecked ? stay.At : null)));
                continue;
            }

            gates = gates.With(stay.Slots, stand);
            proposed.AddRange(stay.Slots.Select(slot => new GateProposed(slot, stand)));
        }

        return new GateProposal(proposed, left);
    }

    private static (string? Stand, GateLeftOutReason Reason) Choose(Stay stay, AirportGates gates, IReadOnlyList<AirportStand> stands)
    {
        if (stay.Size is not { } size)
        {
            return (null, GateLeftOutReason.AircraftSizeUnknown);
        }

        // ⚠️ A stand without a size warns about nothing, and is never proposed all the same (§5.3).
        if (stay.At is { } at)
        {
            // Where the aircraft already is, whatever the stand is for: the staff put it there.
            return stands.FirstOrDefault(stand => string.Equals(stand.Name, at, StringComparison.Ordinal))?.Size is not { } takes
                ? (null, GateLeftOutReason.SameAircraftUnchecked)
                : takes >= size && gates.If(stay.Slots[0], at).Count == 0
                    ? (at, default)
                    : (null, GateLeftOutReason.SameAircraftElsewhere);
        }

        var enough = stands.Where(stand => stand.Size >= size).ToList();
        if (enough.Count == 0)
        {
            return (null, GateLeftOutReason.StandsTooSmall);
        }

        var usable = enough.Where(stand => stand.Use is null or StandUse.Airline || stand.Airlines.Intersect(stay.Airlines).Any()).ToList();
        if (usable.Count == 0)
        {
            return (null, GateLeftOutReason.StandsForOthers);
        }

        // Stable: between two of a kind and of a size, the order people read stands in.
        var reason = GateLeftOutReason.StandsClosed;
        foreach (var stand in usable
            .OrderBy(stand => stand.Airlines.Count == 0 ? 1 : stand.Airlines.Intersect(stay.Airlines).Any() ? 0 : 2)
            .ThenBy(stand => stand.Size))
        {
            var warnings = gates.IfTogether(stay.Slots[0], stand.Name);
            if (warnings.Count == 0)
            {
                return (stand.Name, default);
            }

            if (!warnings.Any(warning => warning.Kind is GateWarningKind.StandClosed or GateWarningKind.StandClosedThen))
            {
                reason = GateLeftOutReason.StandsTaken;
            }
        }

        return (null, reason);
    }

    /// <summary>
    /// What one stand is asked for: a flight, or an arrival with its departure when neither has a gate. <c>At</c> is the stand the other half
    /// already has. The size is the larger of the two, and none when one of them is not known.
    /// </summary>
    private sealed record Stay(IReadOnlyList<long> Slots, StandSize? Size, DateTime FromUtc, IReadOnlyList<string> Airlines, string? At)
    {
        public static Stay Of(GateFlight flight, GateFlight? other, IReadOnlySet<string> names)
        {
            GateFlight[] halves = other is { Gate: null } ? [.. new[] { flight, other }.OrderByDescending(half => half.IsArrival)] : [flight];

            return new Stay(
                [.. halves.Select(half => half.SlotId)],
                halves.Any(half => half.Size is null) ? null : halves.Max(half => half.Size!.Size),
                halves[0].AtUtc,
                [.. halves.Select(half => StandValues.AirlineOf(half.Callsign)).OfType<string>().Distinct(StringComparer.Ordinal)],
                other?.Gate is { } gate ? AirportGates.Named(gate, names) : null);
        }
    }
}
