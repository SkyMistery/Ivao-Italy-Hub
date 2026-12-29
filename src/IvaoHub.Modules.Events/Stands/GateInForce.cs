using IvaoHub.Core.Data.Crud;
using IvaoHub.Modules.Events.Bookings;
using IvaoHub.Modules.Events.Data;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>A flight at one airport of its event: whether it lands there or leaves, and when.</summary>
public sealed record FlightCall(string AirportIcao, bool IsArrival, DateTime AtUtc, string? OtherIcao);

/// <summary>Who a gate is told to. The staff and the export read it as soon as it is confirmed; the hour it is seen from is the pilot's.</summary>
public enum GateReader
{
    Staff,
    Pilot,
}

/// <summary>
/// The gate that counts (design of phase 8, §3), said in this one place to everybody who reads it: the page of the event, a pilot's
/// bookings, the reminder of the day before, the staff's list and the export. It is the <b>confirmed</b> assignment when there is one, else
/// the gate of the sheet (<see cref="EventSlot.Stand"/>), which is at the airport of the slot. A proposal never counts.
/// <para><b>What a pilot reads until phase 8.7</b>: a gate of the sheet, and at once the confirmed correction written over it (§5.4). A gate
/// given to a flight the sheet gives none is not told yet — the hour it is seen from comes with 8.7, and <see cref="GateReader.Pilot"/> is
/// where it will be asked.</para>
/// </summary>
public static class GateInForce
{
    /// <summary>
    /// Where the flight of a slot calls among the airports of its event: one, or two for a flight between two of them. None for a private
    /// slot nobody booked, which is a time and not a flight.
    /// </summary>
    public static IReadOnlyList<FlightCall> Calls(EventSlot slot, EventBooking? booking, IReadOnlySet<string> eventAirports)
    {
        ArgumentNullException.ThrowIfNull(slot);
        ArgumentNullException.ThrowIfNull(eventAirports);

        if (slot.Kind == SlotKind.Private && booking is null)
        {
            return [];
        }

        var flight = BookedFlight.Of(slot, booking);
        var calls = new List<FlightCall>(2);

        if (flight.DepartureIcao is { } departure && flight.OffBlockUtc is { } offBlock && eventAirports.Contains(departure))
        {
            calls.Add(new FlightCall(departure, IsArrival: false, offBlock, flight.ArrivalIcao));
        }

        if (flight.ArrivalIcao is { } arrival && flight.OnBlockUtc is { } onBlock && eventAirports.Contains(arrival))
        {
            calls.Add(new FlightCall(arrival, IsArrival: true, onBlock, flight.DepartureIcao));
        }

        return calls;
    }

    /// <summary>
    /// Whether an assignment still says something of its flight, proposed or confirmed: the flight calls at its airport, and a private slot
    /// has the booking the gate was given for.
    /// </summary>
    public static bool Counts(EventStandAssignment assignment, EventSlot slot, EventBooking? booking, IReadOnlySet<string> eventAirports)
    {
        ArgumentNullException.ThrowIfNull(assignment);
        ArgumentNullException.ThrowIfNull(slot);

        return assignment.SlotId == slot.Id
            && (slot.Kind == SlotKind.Public || (booking is not null && assignment.BookingId == booking.Id))
            && Calls(slot, booking, eventAirports).Any(call => string.Equals(call.AirportIcao, assignment.AirportIcao, StringComparison.Ordinal));
    }

    /// <summary>The gate the sheet gives a flight at an airport: the slot's stand is at the slot's airport, and nowhere else.</summary>
    public static string? OfTheSheet(EventSlot slot, string airportIcao)
    {
        ArgumentNullException.ThrowIfNull(slot);

        return string.Equals(slot.EventAirportIcao, airportIcao, StringComparison.Ordinal) && !string.IsNullOrWhiteSpace(slot.Stand)
            ? slot.Stand
            : null;
    }

    /// <summary>
    /// The gate that counts for a flight at an airport of its event, for this reader; none when there is none to tell. Assignments of other
    /// slots are passed over.
    /// </summary>
    public static string? Of(
        EventSlot slot,
        EventBooking? booking,
        string airportIcao,
        IEnumerable<EventStandAssignment> assignments,
        IReadOnlySet<string> eventAirports,
        GateReader reader)
    {
        ArgumentNullException.ThrowIfNull(assignments);

        var sheet = OfTheSheet(slot, airportIcao);
        if (sheet is null && reader == GateReader.Pilot)
        {
            return null;
        }

        return Confirmed(slot, booking, airportIcao, assignments, eventAirports) ?? sheet;
    }

    /// <summary>The confirmed gate of a flight at an airport, which counts in place of the sheet's; none while the sheet's is the one.</summary>
    public static string? Confirmed(
        EventSlot slot,
        EventBooking? booking,
        string airportIcao,
        IEnumerable<EventStandAssignment> assignments,
        IReadOnlySet<string> eventAirports)
    {
        ArgumentNullException.ThrowIfNull(assignments);

        return assignments
            .FirstOrDefault(assignment => assignment.State == StandAssignmentState.Confirmed
                && string.Equals(assignment.AirportIcao, airportIcao, StringComparison.Ordinal)
                && Counts(assignment, slot, booking, eventAirports))
            ?.Stand;
    }
}

/// <summary>
/// The rows <see cref="GateInForce"/> asks, read once for many slots: two queries, whatever their number. What it answers is the gate at the
/// airport of the slot, the only one a list with one gate per flight has room for (§5.5).
/// </summary>
public sealed class SlotGates(EventsDbContext database)
{
    public async Task<Func<EventSlot, EventBooking?, string?>> ReadAsync(
        IReadOnlyCollection<EventSlot> slots,
        GateReader reader,
        CancellationToken cancellationToken)
    {
        var (given, airportsOf) = await RowsAsync(slots, cancellationToken);
        return (slot, booking) => GateInForce.Of(slot, booking, slot.EventAirportIcao, given[slot.Id], airportsOf(slot), reader);
    }

    /// <summary>
    /// The confirmed gates alone, by slot: what the staff who write the sheet are told of, since where there is one the sheet's no longer
    /// counts. The bookings are read here: a private slot's gate counts for one of them.
    /// </summary>
    public async Task<IReadOnlyDictionary<long, string>> ConfirmedAsync(IReadOnlyCollection<EventSlot> slots, CancellationToken cancellationToken)
    {
        var (given, airportsOf) = await RowsAsync(slots, cancellationToken);
        var withOne = slots.Where(slot => given.Contains(slot.Id)).ToList();
        var ofBookings = withOne.Where(slot => slot.Kind == SlotKind.Private).Select(slot => slot.Id).ToList();
        var bookings = ofBookings.Count == 0
            ? []
            : await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
                .Where(booking => ofBookings.Contains(booking.SlotId))
                .ToDictionaryAsync(booking => booking.SlotId, cancellationToken);

        return withOne
            .Select(slot => (slot.Id, Gate: GateInForce.Confirmed(slot, bookings.GetValueOrDefault(slot.Id), slot.EventAirportIcao, given[slot.Id], airportsOf(slot))))
            .Where(slot => slot.Gate is not null)
            .ToDictionary(slot => slot.Id, slot => slot.Gate!);
    }

    /// <summary>The confirmed rows of these slots, and the airports of their events.</summary>
    private async Task<(ILookup<long, EventStandAssignment> Given, Func<EventSlot, IReadOnlySet<string>> AirportsOf)> RowsAsync(
        IReadOnlyCollection<EventSlot> slots,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(slots);

        var slotIds = slots.Select(slot => slot.Id).Distinct().ToList();
        var given = slotIds.Count == 0
            ? []
            : await database.StandAssignments.AsNoTracking()
                .Where(assignment => slotIds.Contains(assignment.SlotId) && assignment.State == StandAssignmentState.Confirmed)
                .ToListAsync(cancellationToken);

        // Nobody was given a gate: the sheet's is the one, and the airports need not be read.
        var eventIds = given.Select(assignment => assignment.EventId).Distinct().ToList();
        var airports = eventIds.Count == 0
            ? []
            : (await database.Airports.AsNoTracking()
                    .Where(airport => eventIds.Contains(airport.EventId))
                    .Select(airport => new { airport.EventId, airport.Icao })
                    .ToListAsync(cancellationToken))
                .GroupBy(airport => airport.EventId)
                .ToDictionary(own => own.Key, own => (IReadOnlySet<string>)own.Select(airport => airport.Icao).ToHashSet(StringComparer.Ordinal));
        var none = new HashSet<string>(StringComparer.Ordinal);

        return (given.ToLookup(assignment => assignment.SlotId), slot => airports.GetValueOrDefault(slot.EventId) ?? none);
    }
}
