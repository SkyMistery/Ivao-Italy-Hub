using System.Globalization;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Notifications;
using IvaoHub.Modules.Events.Bookings;
using IvaoHub.Modules.Events.Stands;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace IvaoHub.Modules.Events;

/// <summary>
/// The mails of the events (design M4 §8.3), each member in their language: what the event is — its title —, the page it is read on,
/// and what the sentence of the type needs besides. Through the one notification service, which drops whoever switched the type off
/// or has no address; never to the pseudonym of somebody whose data was erased. One place for what every mail of the module says of
/// an event, so that a cancellation, new times and a booking taken away say it alike. A moment is written in UTC, and the sentence
/// around it says so.
/// </summary>
public sealed class EventsMail(
    HubDbContext hub,
    SlotGates gates,
    INotificationService notifications,
    LocaleCatalog catalog,
    IOptions<DivisionOptions> division)
{
    /// <summary>
    /// A moment as a mail writes it, the day — in the division's order, the core's <see cref="HubDates"/> — and the time in UTC; the
    /// sentence around it says UTC.
    /// </summary>
    public static string Moment(DateTime utc, DateOrder order) => HubDates.Moment(utc, order);

    /// <summary>The order the division writes a date in, for <see cref="Moment"/>.</summary>
    public DateOrder Dates => division.Value.ResolveDateOrder();

    /// <summary>The page of an event, where a mail about it points.</summary>
    public static string PathOf(Event row)
    {
        ArgumentNullException.ThrowIfNull(row);
        return $"/events/{row.Slug}";
    }

    /// <summary>An event cancelled (§2.3): to whoever booked one of its slots, with the note, in their language.</summary>
    public Task EventCancelledAsync(Event row, IEnumerable<int> vids, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.EventCancelled, row, vids, (data, locale) =>
            data["note"] = row.CancellationNote?.Resolve(locale, division.Value.DefaultLocale) ?? string.Empty, cancellationToken);
    }

    /// <summary>The times of an event changed (§8.3): to whoever booked one of its slots, with the new ones.</summary>
    public Task EventChangedAsync(Event row, IEnumerable<int> vids, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.EventChanged, row, vids, (data, _) =>
        {
            data["starts"] = Moment(row.StartsAtUtc, Dates);
            data["ends"] = Moment(row.EndsAtUtc, Dates);
        }, cancellationToken);
    }

    /// <summary>
    /// The reminder of the day before (§3.8, E6b): to one pilot, their flights of one event in one mail — each with its callsign and
    /// flight number, the aircraft they chose, where and when it leaves and lands and the gate they are told at that moment (8.4), and under it the routes the flight
    /// operations wrote for its two airports, with their remarks in the pilot's language. The template says the rest: the times are in
    /// UTC, and a callsign taken on the network is flown with another.
    /// </summary>
    public async Task BookingReminderAsync(
        Event row,
        int vid,
        IReadOnlyList<(EventBooking Booking, EventSlot Slot)> flights,
        IReadOnlyList<EventRoute> routes,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);
        ArgumentNullException.ThrowIfNull(flights);
        ArgumentNullException.ThrowIfNull(routes);

        var gateOf = await gates.ReadAsync([.. flights.Select(flight => flight.Slot)], GateReader.Pilot, cancellationToken);

        await SendAsync(EventsNotifications.BookingReminder, row, [vid], (data, locale) =>
        {
            data["count"] = flights.Count.ToString(CultureInfo.InvariantCulture);
            data["flights"] = string.Join('\n', flights.Select(flight => Flight(flight.Booking, flight.Slot, gateOf(flight.Slot, flight.Booking), routes, locale)));
            data["mine"] = $"https://{division.Value.Domain}{MinePath}";
        }, cancellationToken);
    }

    /// <summary>The member's own page of the events (§7.1), where a booking is withdrawn.</summary>
    public const string MinePath = $"/events/{Staff.EventWriteDtoValidator.MinePage}";

    /// <summary>
    /// A booking taken away by the staff (§3.6): to its pilot, with the flight — a private one's as they wrote it (E7) — and the
    /// reason, as the staff wrote it, in their words.
    /// </summary>
    public Task BookingRemovedAsync(Event row, EventSlot slot, EventBooking booking, string reason, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);
        ArgumentNullException.ThrowIfNull(slot);
        ArgumentNullException.ThrowIfNull(booking);

        var flight = BookedFlight.Of(slot, booking);

        return SendAsync(EventsNotifications.BookingRemoved, row, [booking.BookerVid], (data, _) =>
        {
            data["callsign"] = flight.Callsign ?? string.Empty;
            data["departure"] = flight.DepartureIcao ?? string.Empty;
            data["arrival"] = flight.ArrivalIcao ?? string.Empty;
            data["offBlock"] = flight.OffBlockUtc is { } offBlock ? Moment(offBlock, Dates) : string.Empty;
            data["reason"] = reason;
        }, cancellationToken);
    }

    /// <summary>
    /// The flight of a booked slot corrected by the staff (E6a, Carmine's answer 3 on #233): to its pilot, with the flight as it is
    /// now — callsign, airports, times, the types it admits — and the aircraft they chose, which the booking keeps.
    /// </summary>
    public Task BookingChangedAsync(Event row, EventSlot slot, EventBooking booking, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);
        ArgumentNullException.ThrowIfNull(slot);
        ArgumentNullException.ThrowIfNull(booking);

        return SendAsync(EventsNotifications.BookingChanged, row, [booking.BookerVid], (data, _) =>
        {
            data["callsign"] = slot.Callsign ?? booking.Callsign ?? string.Empty;
            data["departure"] = slot.DepartureIcao ?? string.Empty;
            data["arrival"] = slot.ArrivalIcao ?? string.Empty;
            data["offBlock"] = slot.OffBlockUtc is { } offBlock ? Moment(offBlock, Dates) : string.Empty;
            data["onBlock"] = slot.OnBlockUtc is { } onBlock ? Moment(onBlock, Dates) : string.Empty;
            data["types"] = string.Join('/', slot.AircraftTypes);
            data["aircraft"] = booking.AircraftIcao;
        }, cancellationToken);
    }

    /// <summary>
    /// A registration to an event in person received or changed (§4-bis.2, E16): to its member, with the venue and their answers as
    /// they are now, one line each, written in their language — and since E17 the turns of the activities they hold, under their own
    /// heading, which a member with none does not read (design §4-bis.2: «with a summary of the answers and of the turns»). Sent at every
    /// change, a seat taken or given back included, so that the last mail says the registration as it is.
    /// </summary>
    public Task RegistrationReceivedAsync(
        Event row,
        int vid,
        Func<string, IReadOnlyList<string>> answers,
        Func<string, IReadOnlyList<string>> seats,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);
        ArgumentNullException.ThrowIfNull(answers);
        ArgumentNullException.ThrowIfNull(seats);

        return SendAsync(EventsNotifications.RegistrationReceived, row, [vid], (data, locale) =>
        {
            var turns = seats(locale);

            data["starts"] = Moment(row.StartsAtUtc, Dates);
            data["venue"] = row.Venue?.Resolve(locale, division.Value.DefaultLocale) ?? string.Empty;
            data["answers"] = string.Join('\n', answers(locale).Select(line => $"- {line}"));
            data["seats"] = turns.Count == 0
                ? string.Empty
                : $"\n\n{catalog.Resolve(locale, SeatsKey)}\n{string.Join('\n', turns.Select(line => $"- {line}"))}";
            data["mine"] = $"https://{division.Value.Domain}{MinePath}";
        }, cancellationToken);
    }

    /// <summary>The heading of the turns of the activities in the mail of a registration (E17).</summary>
    public const string SeatsKey = "events:mail.events.registrationReceived.seats";

    /// <summary>The shape of one turn in the mail of a registration, with the activity's place and without (E17).</summary>
    public const string SeatLineKey = "events:mail.events.registrationReceived.seatLine";

    public const string SeatLinePlaceKey = "events:mail.events.registrationReceived.seatLinePlace";

    /// <summary>
    /// The turns a member holds, one line each, by their start, in this language: the shape of the line — and the word for the zone — are
    /// the language file's (the review of #271, point 7), the activity, its place and the turn's interval fill it — the core's
    /// <see cref="HubDates.Interval"/>, the day of its end when it is the next one (#548). What the mail of a registration says; the pages
    /// write their own words from the seats, in the language on screen.
    /// </summary>
    public static IReadOnlyList<string> SeatLines(
        IReadOnlyList<(EventActivitySeat Seat, EventActivity Activity)> seats,
        string locale,
        string fallback,
        LocaleCatalog catalog,
        DateOrder order)
    {
        ArgumentNullException.ThrowIfNull(seats);
        ArgumentNullException.ThrowIfNull(catalog);

        return
        [
            .. seats
                .OrderBy(entry => entry.Seat.StartsAtUtc)
                .ThenBy(entry => entry.Activity.Id)
                .Select(entry =>
                {
                    var place = entry.Activity.Place?.Resolve(locale, fallback);
                    var shape = catalog.Resolve(locale, string.IsNullOrEmpty(place) ? SeatLineKey : SeatLinePlaceKey);
                    return shape
                        .Replace("{{activity}}", entry.Activity.Name.Resolve(locale, fallback) ?? string.Empty, StringComparison.Ordinal)
                        .Replace("{{place}}", place ?? string.Empty, StringComparison.Ordinal)
                        .Replace(
                            "{{when}}",
                            HubDates.Interval(entry.Seat.StartsAtUtc, entry.Seat.StartsAtUtc.AddMinutes(entry.Activity.SlotMinutes), order),
                            StringComparison.Ordinal);
                }),
        ];
    }

    /// <summary>A registration taken away by the staff (E16): to its member, with the reason, as the staff wrote it.</summary>
    public Task RegistrationRemovedAsync(Event row, int vid, string reason, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.RegistrationRemoved, row, [vid], (data, _) => data["reason"] = reason, cancellationToken);
    }

    /// <summary>The page of an event's roster (§4.4, E12), where a mail about a shift points too.</summary>
    public static string RosterPathOf(Event row) => $"{PathOf(row)}/roster";

    /// <summary>
    /// One shift as a mail writes it: the callsign and its hours, in UTC — the sentence around it says so —, the day of its end only when it
    /// is not the day it starts, as the core's <see cref="HubDates.Interval"/> writes it.
    /// </summary>
    public static string Shift(string callsign, DateTime fromUtc, DateTime toUtc, DateOrder order) =>
        $"{callsign} {HubDates.Interval(fromUtc, toUtc, order)}";

    /// <summary>
    /// A controller's shifts of a roster (§4.4, E12): at its publication, every shift of theirs not told yet in one mail; after it, a shift
    /// added or handed to them. One line each, by their start, and the way to the roster and to their own page.
    /// </summary>
    public Task AtcShiftAssignedAsync(Event row, int vid, IReadOnlyList<(string Callsign, DateTime FromUtc, DateTime ToUtc)> shifts, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);
        ArgumentNullException.ThrowIfNull(shifts);

        return SendAsync(EventsNotifications.AtcShiftAssigned, row, [vid], (data, _) =>
        {
            data["count"] = shifts.Count.ToString(CultureInfo.InvariantCulture);
            data["shifts"] = string.Join('\n', shifts.OrderBy(shift => shift.FromUtc).Select(shift => $"- {Shift(shift.Callsign, shift.FromUtc, shift.ToUtc, Dates)}"));
            data["roster"] = $"https://{division.Value.Domain}{RosterPathOf(row)}";
            data["mine"] = $"https://{division.Value.Domain}{MinePath}";
        }, cancellationToken);
    }

    /// <summary>A shift of a published roster moved to other hours or another position (§4.4, E12): to its controller, as it was and as it is.</summary>
    public Task AtcShiftChangedAsync(
        Event row,
        int vid,
        (string Callsign, DateTime FromUtc, DateTime ToUtc) before,
        (string Callsign, DateTime FromUtc, DateTime ToUtc) after,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.AtcShiftChanged, row, [vid], (data, _) =>
        {
            data["before"] = Shift(before.Callsign, before.FromUtc, before.ToUtc, Dates);
            data["after"] = Shift(after.Callsign, after.FromUtc, after.ToUtc, Dates);
            data["roster"] = $"https://{division.Value.Domain}{RosterPathOf(row)}";
        }, cancellationToken);
    }

    /// <summary>A shift of a published roster taken away from its controller, or given to somebody else (§4.4, E12).</summary>
    public Task AtcShiftRemovedAsync(Event row, int vid, (string Callsign, DateTime FromUtc, DateTime ToUtc) shift, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.AtcShiftRemoved, row, [vid], (data, _) =>
        {
            data["shift"] = Shift(shift.Callsign, shift.FromUtc, shift.ToUtc, Dates);
            data["roster"] = $"https://{division.Value.Domain}{RosterPathOf(row)}";
        }, cancellationToken);
    }

    /// <summary>The words of a decision on a request to hand a shift over, in the language of whoever asked.</summary>
    public const string TransferApprovedKey = "events:mail.events.atcShiftTransferDecided.approved";

    /// <summary>The words of a refusal of a request to hand a shift over.</summary>
    public const string TransferRefusedKey = "events:mail.events.atcShiftTransferDecided.refused";

    /// <summary>
    /// The staff decided a request to hand a shift over (§4.4-bis, E12): to whoever asked, with the shift, what was decided — in their
    /// language, and for an approval who took the shift (<paramref name="taker"/>, Carmine's answer on #268: the staff may give it to another
    /// member than the one asked) — and the staff's note, as they wrote it.
    /// <para>The taker's VID goes under <c>takerVid</c> too, a name the erasure reads as a person's (note
    /// <c>2026-09-25-la-cancellazione-dei-dati-di-una-persona</c> §7), as the training's mails carry theirs: without it, the erasure of the taker
    /// would leave their name in the mail to whoever asked (#322, item 6).</para>
    /// </summary>
    public Task AtcShiftTransferDecidedAsync(
        Event row,
        int vid,
        (string Callsign, DateTime FromUtc, DateTime ToUtc) shift,
        (int Vid, string Name)? taker,
        string? note,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.AtcShiftTransferDecided, row, [vid], (data, locale) =>
        {
            data["shift"] = Shift(shift.Callsign, shift.FromUtc, shift.ToUtc, Dates);
            data["decision"] = taker is not { } took
                ? catalog.Resolve(locale, TransferRefusedKey)
                : catalog.Resolve(locale, TransferApprovedKey).Replace("{{taker}}", took.Name, StringComparison.Ordinal);
            if (taker is { } named)
            {
                data["takerVid"] = named.Vid.ToString(CultureInfo.InvariantCulture);
            }

            data["note"] = string.IsNullOrWhiteSpace(note) ? "-" : note;
            data["mine"] = $"https://{division.Value.Domain}{MinePath}";
        }, cancellationToken);
    }

    /// <summary>The words of a report's kind, in the language of its member.</summary>
    public const string PilotReportKey = "events:mail.events.reportDecided.kinds.Pilot";

    public const string AtcReportKey = "events:mail.events.reportDecided.kinds.Atc";

    /// <summary>The words of a decision on a report.</summary>
    public const string AcceptedKey = "events:mail.events.reportDecided.states.Accepted";

    public const string RejectedKey = "events:mail.events.reportDecided.states.Rejected";

    /// <summary>
    /// A report of support decided (§5.3, E14a): to its member, with the event, the kind of the report and the decision — in their language —,
    /// and the validator's note, as they wrote it.
    /// </summary>
    public Task ReportDecidedAsync(Event row, int vid, ReportKind kind, ReportState state, string? note, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        return SendAsync(EventsNotifications.ReportDecided, row, [vid], (data, locale) =>
        {
            data["kind"] = catalog.Resolve(locale, kind == ReportKind.Pilot ? PilotReportKey : AtcReportKey);
            data["decision"] = catalog.Resolve(locale, state == ReportState.Accepted ? AcceptedKey : RejectedKey);
            data["note"] = string.IsNullOrWhiteSpace(note) ? "-" : note;
            data["mine"] = $"https://{division.Value.Domain}{MinePath}";
        }, cancellationToken);
    }

    /// <summary>
    /// One intent per language of the people told, each with the event's title in that language and its page: a cancellation of an
    /// event of four hundred slots is one or two intents, not four hundred.
    /// </summary>
    private async Task SendAsync(
        string type,
        Event row,
        IEnumerable<int> vids,
        Action<IDictionary<string, string>, string> fill,
        CancellationToken cancellationToken)
    {
        var options = division.Value;

        // Never the pseudonym of somebody whose data was erased: a negative VID, nobody's.
        var wanted = vids.Where(vid => vid > 0).Distinct().ToList();
        if (wanted.Count == 0)
        {
            return;
        }

        var locales = await hub.Users.AsNoTracking()
            .Where(user => wanted.Contains(user.Vid))
            .Select(user => new { user.Vid, user.Locale })
            .ToDictionaryAsync(user => user.Vid, user => user.Locale, cancellationToken);

        foreach (var language in wanted.GroupBy(vid => locales.GetValueOrDefault(vid) ?? options.DefaultLocale, StringComparer.OrdinalIgnoreCase))
        {
            var data = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["title"] = row.Title.Resolve(language.Key, options.DefaultLocale) ?? row.Slug,
                ["url"] = $"https://{options.Domain}{PathOf(row)}",
            };
            fill(data, language.Key);

            await notifications.QueueAsync(
                new NotificationIntent(type, [.. language.Select(NotificationRecipient.Member)], data),
                cancellationToken);
        }
    }

    /// <summary>The word before the stand of a flight, in a reminder.</summary>
    public const string StandKey = "events:mail.events.bookingReminder.stand";

    /// <summary>The word before a route of the flight operations, in a reminder.</summary>
    public const string RouteKey = "events:mail.events.bookingReminder.route";

    /// <summary>
    /// One flight of a reminder: callsign and flight number, the aircraft, where and when it leaves and lands — a private one's as its
    /// pilot wrote it (E7) —, the stand — the two words in the pilot's language —, and under it each route of the flight operations
    /// from its departure to its arrival, with its remarks.
    /// </summary>
    private string Flight(EventBooking booking, EventSlot slot, string? gate, IReadOnlyList<EventRoute> routes, string locale)
    {
        var flight = BookedFlight.Of(slot, booking);
        var number = slot.FlightNumber is { Length: > 0 } flightNumber ? $" ({flightNumber})" : string.Empty;
        var stand = gate is { Length: > 0 } place ? $", {catalog.Resolve(locale, StandKey)} {place}" : string.Empty;
        var off = flight.OffBlockUtc is { } offBlock ? Moment(offBlock, Dates) : string.Empty;
        var on = flight.OnBlockUtc is { } onBlock ? Moment(onBlock, Dates) : string.Empty;

        List<string> lines =
        [
            $"- {flight.Callsign}{number}, {booking.AircraftIcao}: {flight.DepartureIcao} {off} → {flight.ArrivalIcao} {on}{stand}",
        ];

        foreach (var route in routes.Where(route => route.DepartureIcao == flight.DepartureIcao && route.ArrivalIcao == flight.ArrivalIcao))
        {
            var remarks = route.Remarks?.Resolve(locale, division.Value.DefaultLocale) is { Length: > 0 } text ? $" ({text})" : string.Empty;
            lines.Add($"  {catalog.Resolve(locale, RouteKey)}: {route.Route}{remarks}");
        }

        return string.Join('\n', lines);
    }
}
