using IvaoHub.Core.Data;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Staff;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// What a write of the gates of an event takes from other rows and asks of them (design of phase 8, §3): the event, the care and the FIR of a
/// row before its permission is asked; then whether the flight is still the one the gate was chosen for. What is wrong with a gate is a warning
/// (<see cref="AirportGates"/>) and never a refusal here.
/// <para>And the gates that no longer count, taken away with every save (<see cref="TakeStaleAsync"/>): whoever corrects a slot may not hold
/// the gates, and a pilot who withdraws may not delete a row of the staff.</para>
/// </summary>
public sealed class GateSaving(EventsDbContext database, EventChildren children, StandAccess access, IClock clock)
{
    public const string SlotField = "slotId";

    public const string StandField = "stand";

    public const string AirportField = "airportIcao";

    /// <summary>An event cancelled or over takes no gate, as it takes no position of the ATC.</summary>
    public static string? ClosedKey(Event row, DateTime now)
    {
        ArgumentNullException.ThrowIfNull(row);

        return row.CancelledAt is not null ? "events:errors.gatesOnCancelledEvent"
            : EventState.IsOver(row, now) ? "events:errors.gatesOnEventOver"
            : null;
    }

    /// <summary>The event of a gate is its slot's, and its FIR the one the core gives the airport: never the client's to say.</summary>
    public async Task<IReadOnlyDictionary<string, string[]>?> AdoptAsync(EventStandAssignment gate, bool isNew, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(gate);

        if (isNew)
        {
            var eventId = await database.Slots.Where(slot => slot.Id == gate.SlotId).Select(slot => (long?)slot.EventId).FirstOrDefaultAsync(cancellationToken);
            if (eventId is null)
            {
                return EventChildren.Refusal(SlotField, "events:errors.slotGone");
            }

            if (await access.AirportAsync(gate.AirportIcao, cancellationToken) is not { } airport)
            {
                return EventChildren.Refusal(AirportField, "events:errors.airportUnknown");
            }

            (gate.EventId, gate.AirportIcao, gate.Fir) = (eventId.Value, airport.Icao, airport.Fir);
        }

        return (await children.AdoptAsync(gate, cancellationToken)).Refusal;
    }

    /// <summary>The same for a closure, which names its event.</summary>
    public async Task<IReadOnlyDictionary<string, string[]>?> AdoptAsync(EventStandClosure closure, bool isNew, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(closure);

        if (isNew)
        {
            if (await access.AirportAsync(closure.AirportIcao, cancellationToken) is not { } airport)
            {
                return EventChildren.Refusal(AirportField, "events:errors.airportUnknown");
            }

            (closure.AirportIcao, closure.Fir) = (airport.Icao, airport.Fir);
        }

        return (await children.AdoptAsync(closure, cancellationToken)).Refusal;
    }

    /// <summary>
    /// A gate written by the staff is confirmed: writing it is saying it. Refused when the flight is not there any more — it no longer calls at
    /// the airport, or the pilot of a private slot withdrew, or another booked it, while the gate was being chosen: that was another aircraft.
    /// And refused the first time over a gate of the sheet its writer did not read: from then on the sheet's no longer counts, and whoever
    /// wrote it a moment ago would not know. Two people on one gate already given are told by <c>row_version</c>.
    /// </summary>
    public async Task<IReadOnlyDictionary<string, string[]>?> PrepareAsync(EventStandAssignment gate, bool isNew, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(gate);

        if (await children.EventAsync(gate.EventId, cancellationToken) is not { } parent)
        {
            return EventChildren.Refusal(SlotField, "events:errors.eventUnknown");
        }

        if (ClosedKey(parent, clock.UtcNow) is { } closed)
        {
            return EventChildren.Refusal(StandField, closed);
        }

        if (await database.Slots.AsNoTracking().FirstOrDefaultAsync(row => row.Id == gate.SlotId, cancellationToken) is not { } slot)
        {
            return EventChildren.Refusal(StandField, "events:errors.slotGone");
        }

        var booking = await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
            .FirstOrDefaultAsync(row => row.SlotId == slot.Id, cancellationToken);

        // Of a private slot alone: the gate of a public one is the flight's, whoever books it.
        if (slot.Kind == SlotKind.Public)
        {
            gate.BookingId = null;
        }
        else if (booking is null || gate.BookingId != booking.Id)
        {
            return EventChildren.Refusal(StandField, booking is null ? "events:errors.gateNobodyBooked" : "events:errors.gateBookedAgain");
        }

        if (!GateInForce.Counts(gate, slot, booking, await AirportsAsync(gate.EventId, cancellationToken)))
        {
            return EventChildren.Refusal(StandField, "events:errors.gateFlightElsewhere");
        }

        if (isNew && !string.Equals(gate.SheetRead, GateInForce.OfTheSheet(slot, gate.AirportIcao), StringComparison.Ordinal))
        {
            return EventChildren.Refusal(StandField, "events:errors.gateSheetChanged");
        }

        gate.Stand = AirportGates.Named(gate.Stand, await StandsAsync(gate.AirportIcao, cancellationToken));
        gate.State = StandAssignmentState.Confirmed;

        // A gate left by a booking withdrawn holds the place of this one; of another FIR, when the network moved the airport, it is not the
        // writer's to take away.
        return await TakeStaleAsync(gate, cancellationToken) ? null : EventChildren.Refusal(StandField, "events:errors.gateOfAnotherFir");
    }

    /// <summary>A gate taken away: the flight goes back to the sheet's, or to none.</summary>
    public async Task DeleteAsync(EventStandAssignment gate, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(gate);

        await RefuseWhenClosedAsync(gate.EventId, cancellationToken);
        await TakeStaleAsync(gate, cancellationToken);
        database.StandAssignments.Remove(gate);
    }

    /// <summary>A closure is of a stand of its airport, at an airport of its event, and in hours that are some.</summary>
    public async Task<IReadOnlyDictionary<string, string[]>?> PrepareAsync(EventStandClosure closure, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(closure);

        if (await children.EventAsync(closure.EventId, cancellationToken) is not { } parent)
        {
            return EventChildren.Refusal("eventId", "events:errors.eventUnknown");
        }

        if (ClosedKey(parent, clock.UtcNow) is { } closed)
        {
            return EventChildren.Refusal(StandField, closed);
        }

        if (!(await AirportsAsync(closure.EventId, cancellationToken)).Contains(closure.AirportIcao))
        {
            return EventChildren.Refusal(StandField, "events:errors.closureElsewhere");
        }

        // Unlike a gate, which the staff may know better about, a closure of a stand that is not there closes nothing.
        var names = await StandsAsync(closure.AirportIcao, cancellationToken);
        closure.Stand = AirportGates.Named(closure.Stand, names);
        if (!names.Contains(closure.Stand))
        {
            return EventChildren.Refusal(StandField, "events:errors.closureStandUnknown");
        }

        var refusals = new Refusals();
        foreach (var (field, at) in new[] { ("fromUtc", closure.FromUtc), ("toUtc", closure.ToUtc) })
        {
            if (at is { } hour && !SlotWindow.Holds(hour, parent.StartsAtUtc, parent.EndsAtUtc))
            {
                refusals.Add(field, "events:errors.closureOutside");
            }
        }

        return refusals.IsEmpty ? null : refusals.Errors;
    }

    public async Task DeleteAsync(EventStandClosure closure, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(closure);

        await RefuseWhenClosedAsync(closure.EventId, cancellationToken);
        database.StandClosures.Remove(closure);
    }

    /// <summary>
    /// The gates of the event that no longer count (<see cref="GateInForce.Counts"/>) go with this save, the ones the writer may write; the
    /// others wait for whoever may. False when one of those holds the place of the gate being written.
    /// </summary>
    private async Task<bool> TakeStaleAsync(EventStandAssignment written, CancellationToken cancellationToken)
    {
        var others = (await database.StandAssignments.Where(gate => gate.EventId == written.EventId).ToListAsync(cancellationToken))
            .Where(gate => !ReferenceEquals(gate, written))
            .ToList();
        if (others.Count == 0)
        {
            return true;
        }

        var slotIds = others.Select(gate => gate.SlotId).Distinct().ToList();
        var slots = await database.Slots.AsNoTracking().Where(slot => slotIds.Contains(slot.Id)).ToDictionaryAsync(slot => slot.Id, cancellationToken);
        var bookings = await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
            .Where(booking => slotIds.Contains(booking.SlotId))
            .ToDictionaryAsync(booking => booking.SlotId, cancellationToken);
        var airports = await AirportsAsync(written.EventId, cancellationToken);
        var free = true;

        foreach (var gate in others)
        {
            if (slots.TryGetValue(gate.SlotId, out var slot) && GateInForce.Counts(gate, slot, bookings.GetValueOrDefault(gate.SlotId), airports))
            {
                continue;
            }

            RowCare.Adopt(database, gate, written.OwnerDepartment, written.OwnerDepartmentMask);
            if (await access.AllowsAsync(gate, EventsPermissions.GatesEdit))
            {
                database.StandAssignments.Remove(gate);
                continue;
            }

            // Read and not written: neither its care nor anything else of it.
            database.Entry(gate).State = EntityState.Detached;
            free &= gate.SlotId != written.SlotId || !string.Equals(gate.AirportIcao, written.AirportIcao, StringComparison.Ordinal);
        }

        return free;
    }

    private async Task RefuseWhenClosedAsync(long eventId, CancellationToken cancellationToken)
    {
        if (await children.EventAsync(eventId, cancellationToken) is { } parent && ClosedKey(parent, clock.UtcNow) is { } closed)
        {
            throw new DomainRefusalException("id", closed);
        }
    }

    private async Task<IReadOnlySet<string>> AirportsAsync(long eventId, CancellationToken cancellationToken) =>
        (await database.Airports.AsNoTracking()
            .Where(airport => airport.EventId == eventId)
            .Select(airport => airport.Icao)
            .ToListAsync(cancellationToken))
        .ToHashSet(StringComparer.Ordinal);

    private async Task<IReadOnlySet<string>> StandsAsync(string airportIcao, CancellationToken cancellationToken) =>
        (await database.Stands.AsNoTracking()
            .Where(stand => stand.AirportIcao == airportIcao)
            .Select(stand => stand.Name)
            .ToListAsync(cancellationToken))
        .ToHashSet(StringComparer.Ordinal);
}
