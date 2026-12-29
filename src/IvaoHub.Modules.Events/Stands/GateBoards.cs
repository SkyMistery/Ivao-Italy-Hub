using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Modules;
using IvaoHub.Modules.Events.Bookings;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Settings;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>Where the gate of a flight comes from, in the staff's section.</summary>
public enum GateOrigin
{
    /// <summary>Written by the staff here, or confirmed.</summary>
    Confirmed,

    /// <summary>What the hub proposes: nobody else reads it.</summary>
    Proposed,

    /// <summary>The one the sheet of the slots has.</summary>
    Sheet,
}

/// <summary>A flight at one airport of its event, with its gate and what the rules say of it. Whose it is stays in here.</summary>
public sealed record BoardFlight(
    EventSlot Slot,
    EventBooking? Booking,
    FlightCall Call,
    EventStandAssignment? Assignment,
    string? Gate,
    GateOrigin? Origin,
    GateFlight Rules);

/// <summary>One airport of an event: its flights by the hour, its stands in the order people read them, and the rules asked of the two.</summary>
public sealed record AirportBoard(
    string Icao,
    IReadOnlyList<BoardFlight> Flights,
    IReadOnlyList<AirportStand> Stands,
    IReadOnlyList<EventStandClosure> Closures,
    AirportGates Gates)
{
    /// <summary>The flights without a gate here, by slot.</summary>
    public IReadOnlyList<long> WithoutGate { get; } = [.. Flights.Where(flight => flight.Gate is null).Select(flight => flight.Slot.Id)];

    /// <summary>The flights something is wrong with here, by slot.</summary>
    public IReadOnlyList<long> WithWarnings { get; } = [.. Flights.Where(flight => Gates.Of(flight.Slot.Id).Count > 0).Select(flight => flight.Slot.Id)];
}

/// <summary>
/// The gates of an event as its staff read them (design of phase 8, §5, §6): every flight at every airport of it, with the gate that counts or
/// the one proposed, and the warnings worked out from the rows as they are now. The same number of queries for one event and for a page of
/// them, and whatever their flights.
/// </summary>
public sealed class GateBoards(
    EventsDbContext database,
    AircraftSizing sizing,
    ModuleSettingsStore settingsStore)
{
    /// <summary>The boards of these events, by event and then by airport, in the order the event has its airports.</summary>
    public async Task<IReadOnlyDictionary<long, IReadOnlyList<AirportBoard>>> ReadAsync(
        IReadOnlyCollection<long> eventIds,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(eventIds);

        var ids = eventIds.Distinct().ToList();
        var airports = (await database.Airports.AsNoTracking()
                .Where(airport => ids.Contains(airport.EventId))
                .OrderBy(airport => airport.Ordinal)
                .ThenBy(airport => airport.Id)
                .Select(airport => new { airport.EventId, airport.Icao })
                .ToListAsync(cancellationToken))
            .ToLookup(airport => airport.EventId, airport => airport.Icao);
        var slots = (await database.Slots.AsNoTracking().Where(slot => ids.Contains(slot.EventId)).ToListAsync(cancellationToken))
            .ToLookup(slot => slot.EventId);

        // A booking is a row of a member: read past the filter, for the aircraft, the hours and whether two flights are one pilot's. Who
        // booked never leaves this class but as «booked» and «same pilot» (§4).
        var bookings = (await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
                .Where(booking => ids.Contains(booking.EventId))
                .ToListAsync(cancellationToken))
            .ToLookup(booking => booking.EventId);
        var assignments = (await database.StandAssignments.AsNoTracking()
                .Where(assignment => ids.Contains(assignment.EventId))
                .ToListAsync(cancellationToken))
            .ToLookup(assignment => assignment.EventId);
        var closures = (await database.StandClosures.AsNoTracking()
                .Where(closure => ids.Contains(closure.EventId))
                .ToListAsync(cancellationToken))
            .ToLookup(closure => closure.EventId);

        var codes = airports.SelectMany(own => own).Distinct(StringComparer.Ordinal).ToList();
        var stands = (await database.Stands.AsNoTracking().Where(stand => codes.Contains(stand.AirportIcao)).ToListAsync(cancellationToken))
            .ToLookup(stand => stand.AirportIcao, StringComparer.Ordinal);

        var types = slots.SelectMany(own => own).SelectMany(slot => slot.AircraftTypes)
            .Concat(bookings.SelectMany(own => own).Select(booking => booking.AircraftIcao))
            .Distinct(StringComparer.Ordinal)
            .ToList();
        var sizes = await sizing.OfAsync(types, cancellationToken);

        var settings = await settingsStore.GetAsync<EventsSettings>(EventsModule.ModuleKey, cancellationToken);
        var minutes = new GateMinutes(settings.GateMinutesAfterArrival, settings.GateMinutesBeforeDeparture, settings.GateGapMinutes);

        return ids.ToDictionary(
            id => id,
            id => Boards([.. airports[id]], [.. slots[id]], [.. bookings[id]], [.. assignments[id]], [.. closures[id]], stands, sizes, minutes));
    }

    private static IReadOnlyList<AirportBoard> Boards(
        IReadOnlyList<string> airports,
        IReadOnlyList<EventSlot> slots,
        IReadOnlyList<EventBooking> bookings,
        IReadOnlyList<EventStandAssignment> assignments,
        IReadOnlyList<EventStandClosure> closures,
        ILookup<string, AirportStand> stands,
        IReadOnlyDictionary<string, AircraftSizeAnswer> sizes,
        GateMinutes minutes)
    {
        var own = airports.ToHashSet(StringComparer.Ordinal);
        var bySlot = bookings.ToDictionary(booking => booking.SlotId);
        var slotOfBooking = bookings.ToDictionary(booking => booking.Id, booking => booking.SlotId);
        var pairs = BookingPairs.Of(bookings);
        var given = assignments.ToLookup(assignment => assignment.SlotId);

        var calls = slots
            .Select(slot => (Slot: slot, Booking: bySlot.GetValueOrDefault(slot.Id)))
            .SelectMany(flight => GateInForce.Calls(flight.Slot, flight.Booking, own).Select(call => (flight.Slot, flight.Booking, Call: call)))
            .ToList();
        var legs = calls
            .Select(flight => new TurnaroundLeg(
                flight.Slot.Id,
                flight.Call,
                flight.Booking?.BookerVid,
                flight.Booking is { } booking && pairs.TryGetValue(booking.Id, out var paired) ? slotOfBooking[paired] : null,
                flight.Slot.RotationCode,
                flight.Slot.RotationLeg))
            .ToList();

        return
        [
            .. airports.Select(icao =>
            {
                var stays = Turnarounds.At(icao, legs);
                var flights = calls
                    .Where(flight => string.Equals(flight.Call.AirportIcao, icao, StringComparison.Ordinal))
                    .OrderBy(flight => flight.Call.AtUtc)
                    .ThenBy(flight => flight.Slot.Id)
                    .Select(flight => Flight(flight.Slot, flight.Booking, flight.Call, given[flight.Slot.Id], own, sizes, stays))
                    .ToList();
                IReadOnlyList<AirportStand> here = [.. StandValues.InOrder(stands[icao], stand => stand.Name)];
                IReadOnlyList<EventStandClosure> closed = [.. closures.Where(closure => string.Equals(closure.AirportIcao, icao, StringComparison.Ordinal))];

                return new AirportBoard(icao, flights, here, closed, new AirportGates([.. flights.Select(flight => flight.Rules)], here, closed, minutes));
            }),
        ];
    }

    private static BoardFlight Flight(
        EventSlot slot,
        EventBooking? booking,
        FlightCall call,
        IEnumerable<EventStandAssignment> given,
        IReadOnlySet<string> own,
        IReadOnlyDictionary<string, AircraftSizeAnswer> sizes,
        IReadOnlyDictionary<long, long> stays)
    {
        // In this section, and nowhere else, a proposal is read too: the database holds one row per flight and airport, so it is one or the other.
        var assignment = given.FirstOrDefault(row => string.Equals(row.AirportIcao, call.AirportIcao, StringComparison.Ordinal)
            && GateInForce.Counts(row, slot, booking, own));
        var sheet = GateInForce.OfTheSheet(slot, call.AirportIcao);
        var gate = assignment?.Stand ?? sheet;
        GateOrigin? origin = assignment is not null
            ? assignment.State == StandAssignmentState.Confirmed ? GateOrigin.Confirmed : GateOrigin.Proposed
            : sheet is null ? null : GateOrigin.Sheet;

        return new BoardFlight(slot, booking, call, assignment, gate, origin, new GateFlight(
            slot.Id,
            BookedFlight.Of(slot, booking).Callsign,
            call.IsArrival,
            call.AtUtc,
            gate,
            FlightSize.Largest(booking is null ? slot.AircraftTypes : [booking.AircraftIcao], sizes),
            stays.TryGetValue(slot.Id, out var with) ? with : null));
    }
}
