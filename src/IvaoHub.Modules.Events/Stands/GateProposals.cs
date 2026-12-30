using System.Data;
using System.Security.Cryptography;
using System.Text.Json;
using IvaoHub.Core.Data;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Modules;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Settings;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// A flight the proposal left without a gate, and why. The aircraft and its size are there for the reasons that are about them, an estimate
/// said to be one; <c>Stand</c> is where the other half of its stay is. Nothing says who booked.
/// </summary>
public sealed record GateLeftOutDto(
    long SlotId,
    string? Callsign,
    bool IsArrival,
    DateTime AtUtc,
    GateLeftOutReason Reason,
    IReadOnlyList<string> AircraftTypes,
    StandSize? Size,
    bool SizeEstimated,
    string? Stand);

/// <summary>What «Propose the gates» did: how many flights have a gate proposed, and the ones left without, by the hour.</summary>
public sealed record GateProposalDto(int Proposed, IReadOnlyList<GateLeftOutDto> Left);

/// <summary>«Confirm all»: the proposals that were shown, by their fingerprint.</summary>
public sealed record GateConfirmRequest(string? Fingerprint);

/// <summary>How many gates were confirmed.</summary>
public sealed record GateConfirmedDto(int Confirmed);

/// <summary>
/// The hub proposes the gates of an airport of an event, and the staff confirm them (design of phase 8, §5.3; 8.6).
/// <para>A proposal writes the <c>Proposed</c> rows the reader may write, and no other: a gate the staff confirmed or wrote in the sheet stays
/// and holds its stand, and so does a proposal of another FIR. What the last proposal said and this one does not goes away; what they both say
/// is not touched, so that pressing twice writes once.</para>
/// <para><b>Everything is read as of one moment and written at once</b>: the board and the rows come from one snapshot, and a row changed or
/// written since — by somebody giving a gate, or by the same button pressed by another — is a 409 and nothing is written: the row's version
/// for one that was there, the key of the flight and the airport for one that was not.</para>
/// </summary>
public sealed class GateProposals(EventsDbContext database, StandAccess access, GateReading reading, ModuleSettingsStore settingsStore, IClock clock)
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    /// <summary>
    /// The proposals among these flights that the reader may confirm, in one word; none when there is none. It is made of all the page shows of
    /// them — the gate, the hours, the aircraft, whether they are booked, the warnings —, so that whatever changes one of them since makes it
    /// another word: nobody confirms a conflict they did not see.
    /// </summary>
    public static string? Fingerprint(IReadOnlyList<GateFlightDto> flights)
    {
        var proposed = Confirmable(flights);
        return proposed.Count == 0 ? null : Convert.ToHexStringLower(SHA256.HashData(JsonSerializer.SerializeToUtf8Bytes(proposed, Json)));
    }

    /// <summary>The snapshot a proposal and a confirmation are read in: begun before the airport is.</summary>
    public Task<IDbContextTransaction> BeginAsync(CancellationToken cancellationToken) =>
        database.Database.BeginTransactionAsync(IsolationLevel.RepeatableRead, cancellationToken);

    public async Task<GateProposalDto> ProposeAsync(GateAirportRead airport, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        RefuseWhenClosed(airport.Event);
        var (row, board) = (airport.Event, airport.Board);
        var rows = await database.StandAssignments
            .Where(gate => gate.EventId == row.Id && gate.AirportIcao == board.Icao)
            .ToDictionaryAsync(gate => gate.SlotId, cancellationToken);
        var writable = await WritableAsync(row, rows.Values);

        // Asked again: the flights without a gate, and the ones with a proposal that is the reader's to change — unless a gate was written in
        // the sheet since, which holds its stand. A flight whose place is held by a row that no longer counts and is not theirs has no gate and
        // gets none, so it is in nobody's way.
        var blocked = board.Flights
            .Where(flight => flight.Gate is null && rows.TryGetValue(flight.Slot.Id, out var stale) && !writable.Contains(stale.Id))
            .ToList();
        var asked = board.Flights
            .Except(blocked)
            .Select(flight => flight.Origin == GateOrigin.Proposed && writable.Contains(rows[flight.Slot.Id].Id)
                ? flight.Rules with { Gate = GateInForce.OfTheSheet(flight.Slot, board.Icao) }
                : flight.Rules)
            .ToList();

        var settings = await settingsStore.GetAsync<EventsSettings>(EventsModule.ModuleKey, cancellationToken);
        var proposal = GateProposer.Propose(asked, board.Stands, board.Closures, GateMinutes.Of(settings));

        Write(airport, rows, writable, proposal);
        await database.SaveChangesAsync(cancellationToken);

        var flights = board.Flights.ToDictionary(flight => flight.Slot.Id);
        return new GateProposalDto(
            proposal.Proposed.Count,
            [
                .. proposal.Left
                    .Concat(blocked.Select(flight => new GateLeftOut(flight.Slot.Id, GateLeftOutReason.GateOfAnotherFir)))
                    .Select(left => ToDto(flights[left.SlotId], left))
                    .OrderBy(left => left.AtUtc)
                    .ThenBy(left => left.SlotId),
            ]);
    }

    /// <summary>Every proposal of the airport the reader may confirm, or none when they are no longer the ones of <paramref name="fingerprint"/>.</summary>
    public async Task<GateConfirmedDto?> ConfirmAsync(GateAirportRead airport, string? fingerprint, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        RefuseWhenClosed(airport.Event);
        var flights = await reading.FlightsAsync(airport, cancellationToken);
        if (Fingerprint(flights) is not { } now || !string.Equals(now, fingerprint, StringComparison.Ordinal))
        {
            return null;
        }

        var ids = Confirmable(flights).Select(flight => flight.AssignmentId!.Value).ToList();
        foreach (var gate in await database.StandAssignments.Where(gate => ids.Contains(gate.Id)).ToListAsync(cancellationToken))
        {
            RowCare.Adopt(database, gate, airport.Event.OwnerDepartment, airport.Event.OwnerDepartmentMask);
            gate.State = StandAssignmentState.Confirmed;
        }

        await database.SaveChangesAsync(cancellationToken);
        return new GateConfirmedDto(ids.Count);
    }

    /// <summary>
    /// The proposals «Confirm all» confirms. Not one over a gate written in the sheet since: that is the staff's word, which only somebody
    /// looking at that flight takes the place of, and the next proposal takes this one away.
    /// </summary>
    private static List<GateFlightDto> Confirmable(IReadOnlyList<GateFlightDto> flights) =>
        [.. flights.Where(flight => flight is { Origin: GateOrigin.Proposed, Editable: true, SheetGate: null })];

    /// <summary>The rows as the proposal wants them: its own, and none left of the last one or of what no longer counts here.</summary>
    private void Write(
        GateAirportRead airport,
        Dictionary<long, EventStandAssignment> rows,
        IReadOnlySet<long> writable,
        GateProposal proposal)
    {
        var (row, board) = (airport.Event, airport.Board);
        var flights = board.Flights.ToDictionary(flight => flight.Slot.Id);
        var stands = proposal.Proposed.ToDictionary(proposed => proposed.SlotId, proposed => proposed.Stand);

        foreach (var gate in rows.Values.Where(gate => writable.Contains(gate.Id)))
        {
            var counts = flights.GetValueOrDefault(gate.SlotId)?.Assignment is not null;
            if (counts && gate.State == StandAssignmentState.Confirmed)
            {
                continue;
            }

            if (counts && stands.TryGetValue(gate.SlotId, out var stand))
            {
                stands.Remove(gate.SlotId);
                if (!string.Equals(gate.Stand, stand, StringComparison.Ordinal))
                {
                    RowCare.Adopt(database, gate, row.OwnerDepartment, row.OwnerDepartmentMask);
                    gate.Stand = stand;
                }

                continue;
            }

            RowCare.Adopt(database, gate, row.OwnerDepartment, row.OwnerDepartmentMask);
            database.StandAssignments.Remove(gate);
        }

        // In the order of the flights, so that two proposals at once meet on the first and not halfway.
        database.StandAssignments.AddRange(stands.OrderBy(given => given.Key).Select(given => new EventStandAssignment
        {
            EventId = row.Id,
            SlotId = given.Key,
            AirportIcao = board.Icao,
            Fir = airport.Head.Fir,
            BookingId = flights[given.Key].Slot.Kind == SlotKind.Private ? flights[given.Key].Booking?.Id : null,
            Stand = given.Value,
            State = StandAssignmentState.Proposed,
            OwnerDepartment = row.OwnerDepartment,
            OwnerDepartmentMask = row.OwnerDepartmentMask,
        }));
    }

    /// <summary>Which of these gates the reader may write, by the FIR each was given with: the one handler, asked once for each FIR.</summary>
    private async Task<IReadOnlySet<long>> WritableAsync(Event row, IReadOnlyCollection<EventStandAssignment> gates)
    {
        var writable = new HashSet<long>();
        foreach (var fir in gates.GroupBy(gate => gate.Fir, StringComparer.OrdinalIgnoreCase))
        {
            if (await access.OnEventAsync(row, fir.Key, EventsPermissions.GatesEdit))
            {
                writable.UnionWith(fir.Select(gate => gate.Id));
            }
        }

        return writable;
    }

    private void RefuseWhenClosed(Event row)
    {
        if (GateSaving.ClosedKey(row, clock.UtcNow) is { } closed)
        {
            throw new DomainRefusalException("id", closed);
        }
    }

    private static GateLeftOutDto ToDto(BoardFlight flight, GateLeftOut left) => new(
        flight.Slot.Id,
        flight.Rules.Callsign,
        flight.Call.IsArrival,
        flight.Call.AtUtc,
        left.Reason,
        flight.Booking is { } booking ? [booking.AircraftIcao] : flight.Slot.AircraftTypes,
        flight.Rules.Size?.Size,
        flight.Rules.Size?.Estimated ?? false,
        left.Stand);
}

/// <summary>
/// The gates waiting for a confirmation of the reader's, by event, for the block of the staff's queue: the proposals of events neither
/// cancelled nor over that still say something of their flight, at the airports whose gates the reader writes. One query when there is no
/// proposal; otherwise three more and the airports' FIRs, whatever the number of them.
/// </summary>
public sealed class GatesToConfirm(EventsDbContext database, StandAccess access, IAirportDirectory directory)
{
    /// <summary>How many of each event, and the airport of the first one.</summary>
    public async Task<IReadOnlyDictionary<long, (int Count, string Airport)>> ReadAsync(DateTime now, int most, CancellationToken cancellationToken)
    {
        var proposed = await (
                from gate in database.StandAssignments.AsNoTracking()
                join row in CrudSource.BackOffice<Event>(database).AsNoTracking() on gate.EventId equals row.Id
                where gate.State == StandAssignmentState.Proposed && row.CancelledAt == null && row.EndsAtUtc > now
                orderby row.EndsAtUtc descending, gate.Id
                select new { Gate = gate, Event = row })
            .Take(most)
            .ToListAsync(cancellationToken);

        // Two FIRs, as «Confirm all» asks them: the airport's of today, which opens its page, and the one the gate was given with. They differ only
        // when the network moved the airport since.
        var known = proposed.Count == 0
            ? new Dictionary<string, AirportDto>()
            : await directory.FindAsync([.. proposed.Select(found => found.Gate.AirportIcao).Distinct(StringComparer.Ordinal)], cancellationToken);
        var mine = new List<EventStandAssignment>();
        foreach (var place in proposed.GroupBy(found => (found.Event.Id, found.Gate.AirportIcao, found.Gate.Fir)))
        {
            var row = place.First().Event;
            if (await access.OnEventAsync(row, known.GetValueOrDefault(place.Key.AirportIcao)?.Fir, EventsPermissions.GatesEdit)
                && await access.OnEventAsync(row, place.Key.Fir, EventsPermissions.GatesEdit))
            {
                mine.AddRange(place.Select(found => found.Gate));
            }
        }

        if (mine.Count == 0)
        {
            return new Dictionary<long, (int, string)>();
        }

        var slotIds = mine.Select(gate => gate.SlotId).Distinct().ToList();
        var eventIds = mine.Select(gate => gate.EventId).Distinct().ToList();
        var slots = await database.Slots.AsNoTracking().Where(slot => slotIds.Contains(slot.Id)).ToDictionaryAsync(slot => slot.Id, cancellationToken);
        var bookings = await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
            .Where(booking => slotIds.Contains(booking.SlotId))
            .ToDictionaryAsync(booking => booking.SlotId, cancellationToken);
        var airports = (await database.Airports.AsNoTracking()
                .Where(airport => eventIds.Contains(airport.EventId))
                .Select(airport => new { airport.EventId, airport.Icao })
                .ToListAsync(cancellationToken))
            .ToLookup(airport => airport.EventId, airport => airport.Icao);

        // As «Confirm all» counts them: not a proposal its flight has left, nor one under a gate written in the sheet since.
        return mine
            .Where(gate => slots.TryGetValue(gate.SlotId, out var slot)
                && GateInForce.OfTheSheet(slot, gate.AirportIcao) is null
                && GateInForce.Counts(gate, slot, bookings.GetValueOrDefault(slot.Id), airports[gate.EventId].ToHashSet(StringComparer.Ordinal)))
            .GroupBy(gate => gate.EventId)
            .ToDictionary(gates => gates.Key, gates => (gates.Count(), gates.MinBy(gate => gate.Id)!.AirportIcao));
    }
}
