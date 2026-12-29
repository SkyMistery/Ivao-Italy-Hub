using System.Security.Claims;
using System.Text.Json.Nodes;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Content;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Modules;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Atc;
using IvaoHub.Modules.Events.Bookings;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Settings;
using IvaoHub.Modules.Events.Stands;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Public;

/// <summary>
/// An airport as a card and the page of an event name it: its ICAO, and the name the core knows — none for one it no longer knows.
/// </summary>
public sealed record PublicEventAirportDto(string Icao, string? Name);

/// <summary>A route of an event as its page shows it (design M4 §1.4): the two airports, the route to file, the remarks.</summary>
public sealed record PublicEventRouteDto(
    long Id,
    PublicEventAirportDto Departure,
    PublicEventAirportDto Arrival,
    string Route,
    Localized<string>? Remarks);

/// <summary>
/// A public slot as the page of its event shows it (design M4 §7.1, E5): the flight — callsign, flight number, the aircraft types
/// allowed, its main one first, from and to with their times, the stand —, its rotation and its place in it, whether it arrives at
/// the event or leaves it, and whether it is taken: to whoever reads the page, never who took it (plan §9.7). A slot is taken once
/// a booking names it (E6a). The page draws from this alone the airport of the event a slot is at, its table of departures or
/// arrivals and its detail with the legs of its rotation (note 2026-10-07-gli-slot-sulla-pagina-dell-evento): no read of its own.
/// </summary>
public sealed record PublicEventSlotDto(
    long Id,
    string Callsign,
    string? FlightNumber,
    IReadOnlyList<string> AircraftTypes,
    PublicEventAirportDto Departure,
    PublicEventAirportDto Arrival,
    DateTime OffBlockUtc,
    DateTime OnBlockUtc,
    string? Stand,
    string? Rotation,
    int? Leg,
    bool IsArrival,
    bool Taken);

/// <summary>
/// A private slot as the page of its event offers it (design M4 §3.4, §7.1, E7): an airport of the event, arriving there or leaving
/// it, the time there, and whether it is taken — never by whom (plan §9.7). The page groups them by airport, direction and hour, and
/// the pilot who books one writes the rest of the flight.
/// </summary>
public sealed record PublicPrivateSlotDto(long Id, string AirportIcao, bool IsArrival, DateTime TimeUtc, bool Taken);

/// <summary>
/// An event as a card of <c>/events</c> and of the block <c>events.eventList</c> shows it (design M4 §7.1, §7.3): what fits on a
/// tile, the same for whoever is looking. <c>Airports</c> are its own, in their order and with their names; an event of the whole
/// division has none.
/// <para><c>BookingOpensAtUtc</c> is when its pilots book from, none for an event that takes no booking. <c>FreeSlots</c> is how many
/// slots a pilot may still take (phase 8.1): zero when every slot still to come is taken, and null while the number says nothing — the
/// bookings are not open, or no slot is still to come. <c>SeeksControllers</c> is whether it takes availabilities now
/// (<see cref="AtcRules.IsOpen"/>), whoever reads: the page of the event says who may give one.</para>
/// </summary>
public sealed record PublicEventCardDto(
    long Id,
    string Slug,
    string Kind,
    Localized<string> Title,
    Localized<string> Summary,
    long? BannerMediaId,
    EventStateKind State,
    DateTime StartsAtUtc,
    DateTime EndsAtUtc,
    bool WholeDivision,
    IReadOnlyList<PublicEventAirportDto> Airports,
    DateTime? BookingOpensAtUtc,
    int? FreeSlots,
    bool SeeksControllers);

/// <summary>
/// An event as its page shows it (design M4 §7.1, E4): the banner, the title, when — in UTC, as every moment the hub keeps —, the
/// kind, who organises it, the airports, the routes — in the order the flight operations wrote them — and the description; a
/// cancelled one with its note; and its public slots (E5), by their off block, free or taken; and when its pilots book from (E6b), which
/// the page says and counts down to until then — none for an event without slots; and its private slots (E7), by airport, direction
/// and time, free or taken; and for an event in person (E16) its venue and the questions a member answers to register; and for an event
/// with a roster (E11a) its positions and what the reader may do with their availability.
/// <para><c>Unseen</c> is null for whoever the event is for. It says why only to the staff of the events, who read the page of an
/// event in every state — a draft, one not seen yet, one that is over —, and the page tells them that nobody else does, and why.</para>
/// </summary>
public sealed record PublicEventDto(
    long Id,
    string Slug,
    string Kind,
    EventOrganizer Organizer,
    string? ExternalUrl,
    Localized<string> Title,
    Localized<string> Summary,
    JsonNode Body,
    long? BannerMediaId,
    DateTime StartsAtUtc,
    DateTime EndsAtUtc,
    DateTime? BookingOpensAtUtc,
    EventStateKind State,
    EventUnseen? Unseen,
    bool WholeDivision,
    IReadOnlyList<PublicEventAirportDto> Airports,
    IReadOnlyList<PublicEventRouteDto> Routes,
    IReadOnlyList<PublicEventSlotDto> Slots,
    IReadOnlyList<PublicPrivateSlotDto> PrivateSlots,
    DateTime? CancelledAt,
    Localized<string>? CancellationNote,
    bool InPerson,
    Localized<string>? Venue,
    IReadOnlyList<PublicQuestionDto> Questions,
    PublicEventAtcDto? Atc,
    IReadOnlyList<PublicActivityDto> Activities);

/// <summary>
/// A parallel activity of an event in person as its page shows it (§4-bis, §7.1, E17): its words, how long a turn lasts and how many seats
/// it has, and each turn with the seats still free — to whoever reads the page, never who took them, as a slot is free or taken.
/// </summary>
public sealed record PublicActivityDto(
    long Id,
    Localized<string> Name,
    Localized<string>? Place,
    int SlotMinutes,
    int SeatsPerSlot,
    IReadOnlyList<PublicTurnDto> Turns);

/// <summary>A turn of an activity: when it starts and ends, and how many of its seats are free.</summary>
public sealed record PublicTurnDto(DateTime StartsAtUtc, DateTime EndsAtUtc, int Free);

/// <summary>
/// The ATC of an event with a roster as its page shows it (design M4 §4.2, §7.1, E11a): the positions it opens — to everybody, with the name
/// the core knows and their hours —, until when a controller gives their availability, whether they still can, the least ATC rating it asks
/// as the staff say it (none, any member), and whether the reader has it: null for a visitor, whom the page asks to sign in. And when its
/// roster is published, and whether it is (E12): the page links to <c>/events/{slug}/roster</c> once it is.
/// </summary>
public sealed record PublicEventAtcDto(
    IReadOnlyList<PublicAtcPositionDto> Positions,
    DateTime ClosesAtUtc,
    bool Open,
    string? MinimumRating,
    bool? RatedEnough,
    DateTime RosterPublishesAtUtc,
    bool RosterPublished);

/// <summary>A position an event opens, as its page shows it: the callsign, the name the core knows — none for one it no longer knows —, the hours.</summary>
public sealed record PublicAtcPositionDto(long Id, string Callsign, string? Name, DateTime FromUtc, DateTime ToUtc);

/// <summary>
/// A question of an event in person as its page asks it (§4-bis, E16): what the member's form is built from. Read by whoever reads the
/// page — the questions are no secret —, answered by a signed in member.
/// </summary>
public sealed record PublicQuestionDto(long Id, QuestionType Type, Localized<string> Label, IReadOnlyList<QuestionChoice> Choices, bool Required)
{
    /// <summary>A question as a page asks it: the event's page, and a member's own registrations (E16).</summary>
    public static PublicQuestionDto Of(EventQuestion question)
    {
        ArgumentNullException.ThrowIfNull(question);
        return new(question.Id, question.Type, question.Label, question.Choices, question.Required);
    }
}

/// <summary>
/// The events as the site shows them (design M4 §7.1, §7.3, E4): the cards of the events to come and of those in progress, for
/// <c>/events</c> and the block <c>events.eventList</c>, and one event by its address, for its page — where its calendar entry and
/// its line in the search already point (E3b). Composed once here, as the tours' public side is.
/// <para>What the public sees is <see cref="EventState.IsSeen"/> and nothing else, read through the global query filter — published,
/// and for everybody or, for one of the members, for a signed in reader —: from its «seen from», or its publication, to its end,
/// cancelled or not. <b>No archive</b> (§2.4, c2): after its end an event is not on the list and its page answers 404 — to everybody
/// but the staff of the events, who hold <c>Events.View</c> on it and read its page in every state, through the one handler.</para>
/// </summary>
public sealed class PublicEvents(
    EventsDbContext database,
    IAirportDirectory airports,
    IAtcPositionDirectory atcPositions,
    IAuthorizationService authorization,
    ModuleSettingsStore settingsStore,
    RatingVocabulary vocabulary,
    EventsPeople people,
    SlotGates gates,
    ICurrentUser currentUser,
    IClock clock)
{
    /// <summary>Never more cards than this, whatever is asked: the site has no archive, and a list is not an export.</summary>
    public const int MaxItems = DataBlockScope.MaxItems;

    /// <summary>
    /// The events seen now — to come and in progress, cancelled ones included until their end —, the soonest first: of the kinds
    /// named, or of every kind when none is, and at most <paramref name="limit"/> of them.
    /// </summary>
    public async Task<IReadOnlyList<PublicEventCardDto>> CardsAsync(
        IReadOnlyCollection<string> kinds,
        int limit,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(kinds);

        var now = clock.UtcNow;
        var query = database.Events.AsNoTracking().Where(EventState.Seen(now));

        if (kinds.Count > 0)
        {
            var wanted = kinds.ToArray();
            query = query.Where(row => wanted.Contains(row.Kind));
        }

        var rows = await query
            .OrderBy(row => row.StartsAtUtc)
            .ThenBy(row => row.Id)
            .Take(Math.Clamp(limit, 1, MaxItems))
            .ToListAsync(cancellationToken);

        // The airports of the page of cards in one query, not one per card, and their names in one question to the core.
        var ids = rows.Select(row => row.Id).ToList();
        var byEvent = (await database.Airports.AsNoTracking()
                .Where(airport => ids.Contains(airport.EventId))
                .OrderBy(airport => airport.Ordinal)
                .ThenBy(airport => airport.Id)
                .ToListAsync(cancellationToken))
            .ToLookup(airport => airport.EventId, airport => airport.Icao);
        var named = await NamesAsync(byEvent.SelectMany(own => own), cancellationToken);

        // And what a pilot and a controller look for (8.1), each in one query for all the cards.
        var freeSlots = await FreeSlotsAsync(rows, now, cancellationToken);
        var seeking = await SeekingControllersAsync(rows, now, cancellationToken);

        return
        [
            .. rows.Select(row => new PublicEventCardDto(
                row.Id,
                row.Slug,
                row.Kind,
                row.Title,
                row.Summary,
                row.BannerMediaId,
                EventState.Of(row, now),
                row.StartsAtUtc,
                row.EndsAtUtc,
                row.WholeDivision,
                [.. byEvent[row.Id].Select(named)],
                row.BookingOpensAtUtc,
                freeSlots.TryGetValue(row.Id, out var free) ? free : null,
                seeking.Contains(row.Id))),
        ];
    }

    /// <summary>
    /// How many slots of each event a pilot may still take (8.1): of the events whose bookings are open, the slots whose time is still to
    /// come and no booking names. An event with no slot to come is not in the answer; one with all of them taken is, with zero.
    /// </summary>
    private async Task<Dictionary<long, int>> FreeSlotsAsync(IReadOnlyList<Event> rows, DateTime now, CancellationToken cancellationToken)
    {
        var open = rows.Where(row => BookingRules.EventClosed(row, now) is null).Select(row => row.Id).ToList();
        if (open.Count == 0)
        {
            return [];
        }

        // A booking is a row of a member, which the global filter hides from a visitor: read past it, and only the counts leave this
        // query. The events are the ones the reader sees already.
        var bookings = CrudSource.BackOffice<EventBooking>(database);

        return await database.Slots.AsNoTracking()
            .Where(slot => open.Contains(slot.EventId))
            .Where(BookingRules.StillToCome(now))
            .Select(slot => new { slot.EventId, Free = bookings.Any(booking => booking.SlotId == slot.Id) ? 0 : 1 })
            .GroupBy(slot => slot.EventId)
            .Select(slots => new { EventId = slots.Key, Free = slots.Sum(slot => slot.Free) })
            .ToDictionaryAsync(slots => slots.EventId, slots => slots.Free, cancellationToken);
    }

    /// <summary>
    /// The events that take availabilities now (8.1), by the rules the member's verbs ask (<see cref="AtcRules.IsOpen"/>): the ones they
    /// would take if they had a position, then which of those have one.
    /// </summary>
    private async Task<HashSet<long>> SeekingControllersAsync(IReadOnlyList<Event> rows, DateTime now, CancellationToken cancellationToken)
    {
        if (!rows.Any(row => row.HasRoster))
        {
            return [];
        }

        var settings = await settingsStore.GetAsync<EventsSettings>(EventsModule.ModuleKey, cancellationToken);
        var open = rows.Where(row => AtcRules.IsOpen(row, settings, hasPositions: true, now)).Select(row => row.Id).ToList();

        return open.Count == 0
            ? []
            : (await database.AtcPositions.AsNoTracking()
                .Where(position => open.Contains(position.EventId))
                .Select(position => position.EventId)
                .Distinct()
                .ToListAsync(cancellationToken))
            .ToHashSet();
    }

    /// <summary>
    /// One event by its address, with everything its page shows; null when <paramref name="reader"/> may not see it — not seen, or
    /// for the members and read by a visitor —, unless they hold <c>Events.View</c> on it.
    /// </summary>
    /// <summary>
    /// The event at this address, if <paramref name="reader"/> may see it — seen by them, or read by the staff of the events in every state —,
    /// and whether it is seen: the page of an event and the page of its roster (E12) ask the same.
    /// </summary>
    public async Task<(Event? Row, bool Seen)> FindAsync(string slug, ClaimsPrincipal reader, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(reader);

        var row = await database.Events.AsNoTracking()
            .Where(EventState.Seen(clock.UtcNow))
            .FirstOrDefaultAsync(candidate => candidate.Slug == slug, cancellationToken);
        if (row is not null)
        {
            return (row, true);
        }

        // Not the reader's to see: the staff of the events read it all the same, a draft or an ended one included.
        var staff = await CrudSource.BackOffice<Event>(database).AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Slug == slug, cancellationToken);

        return staff is not null && (await authorization.AuthorizeAsync(reader, staff, EventsPermissions.View)).Succeeded
            ? (staff, false)
            : (null, false);
    }

    public async Task<PublicEventDto?> ReadAsync(string slug, ClaimsPrincipal reader, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(reader);

        var now = clock.UtcNow;
        var (row, seen) = await FindAsync(slug, reader, cancellationToken);
        if (row is null)
        {
            return null;
        }

        var own = await database.Airports.AsNoTracking()
            .Where(airport => airport.EventId == row.Id)
            .OrderBy(airport => airport.Ordinal)
            .ThenBy(airport => airport.Id)
            .Select(airport => airport.Icao)
            .ToListAsync(cancellationToken);

        // In the order the flight operations wrote them: a way back written after its way out comes after it.
        var routes = await database.Routes.AsNoTracking()
            .Where(route => route.EventId == row.Id)
            .OrderBy(route => route.Id)
            .ToListAsync(cancellationToken);

        // The slots, one query even for the hundreds of a big event (§10.1): the public ones by their off block, the private ones by
        // their airport, direction and time there, which the page groups by the hour (E7).
        var all = await database.Slots.AsNoTracking()
            .Where(slot => slot.EventId == row.Id)
            .ToListAsync(cancellationToken);
        var slots = all
            .Where(slot => slot.Kind == SlotKind.Public)
            .OrderBy(slot => slot.OffBlockUtc)
            .ThenBy(slot => slot.Id)
            .ToList();
        var privateSlots = all
            .Where(slot => slot.Kind == SlotKind.Private && (slot.IsArrival ? slot.OnBlockUtc : slot.OffBlockUtc) is not null)
            .OrderBy(slot => slot.EventAirportIcao, StringComparer.Ordinal)
            .ThenBy(slot => slot.IsArrival)
            .ThenBy(slot => slot.IsArrival ? slot.OnBlockUtc : slot.OffBlockUtc)
            .ThenBy(slot => slot.Id)
            .ToList();

        // Which of them are taken (E6a), whoever reads the page — a booking is a row of a member, which the global filter hides from
        // a visitor —, and never by whom: only the slots it names leave this query.
        var taken = (await CrudSource.BackOffice<EventBooking>(database).AsNoTracking()
                .Where(booking => booking.EventId == row.Id)
                .Select(booking => booking.SlotId)
                .ToListAsync(cancellationToken))
            .ToHashSet();

        // The gate a pilot is told (8.4). The booking of a public slot changes nothing of it, so none is asked.
        var gateOf = await gates.ReadAsync(slots, GateReader.Pilot, cancellationToken);

        // The questions of an event in person (E16), in the order of the member's form.
        var questions = row.InPerson
            ? await database.Questions.AsNoTracking()
                .Where(question => question.EventId == row.Id)
                .OrderBy(question => question.Ordinal)
                .ThenBy(question => question.Id)
                .ToListAsync(cancellationToken)
            : [];

        var named = await NamesAsync(
            own.Concat(routes.SelectMany(route => new[] { route.DepartureIcao, route.ArrivalIcao }))
                .Concat(slots.SelectMany(slot => new[] { slot.DepartureIcao!, slot.ArrivalIcao! })),
            cancellationToken);

        return new PublicEventDto(
            row.Id,
            row.Slug,
            row.Kind,
            row.Organizer,
            row.ExternalUrl,
            row.Title,
            row.Summary,
            JsonNode.Parse(row.BodyJson) ?? JsonNode.Parse(Event.EmptyBody)!,
            row.BannerMediaId,
            row.StartsAtUtc,
            row.EndsAtUtc,
            row.BookingOpensAtUtc,
            EventState.Of(row, now),
            seen ? null : EventState.Unseen(row, now),
            row.WholeDivision,
            [.. own.Select(named)],
            [
                .. routes.Select(route => new PublicEventRouteDto(
                    route.Id,
                    named(route.DepartureIcao),
                    named(route.ArrivalIcao),
                    route.Route,
                    route.Remarks)),
            ],
            [
                .. slots.Select(slot => new PublicEventSlotDto(
                    slot.Id,
                    slot.Callsign!,
                    slot.FlightNumber,
                    slot.AircraftTypes,
                    named(slot.DepartureIcao!),
                    named(slot.ArrivalIcao!),
                    slot.OffBlockUtc!.Value,
                    slot.OnBlockUtc!.Value,
                    gateOf(slot, null),
                    slot.RotationCode,
                    slot.RotationLeg,
                    slot.IsArrival,
                    Taken: taken.Contains(slot.Id))),
            ],
            [
                .. privateSlots.Select(slot => new PublicPrivateSlotDto(
                    slot.Id,
                    slot.EventAirportIcao,
                    slot.IsArrival,
                    (slot.IsArrival ? slot.OnBlockUtc : slot.OffBlockUtc)!.Value,
                    Taken: taken.Contains(slot.Id))),
            ],
            row.CancelledAt,
            row.CancellationNote,
            row.InPerson,
            row.Venue,
            [.. questions.Select(PublicQuestionDto.Of)],
            row.HasRoster ? await AtcAsync(row, now, cancellationToken) : null,
            row.InPerson ? await ActivitiesAsync(row, cancellationToken) : []);
    }

    /// <summary>
    /// The parallel activities of an event in person (E17), by the hour they start, each turn with its free seats: the seats are rows of the
    /// members, which the global filter hides from a visitor, so they are counted past it, and only the counts leave this query.
    /// </summary>
    private async Task<IReadOnlyList<PublicActivityDto>> ActivitiesAsync(Event row, CancellationToken cancellationToken)
    {
        var activities = await database.Activities.AsNoTracking()
            .Where(activity => activity.EventId == row.Id)
            .OrderBy(activity => activity.FromUtc)
            .ThenBy(activity => activity.Id)
            .ToListAsync(cancellationToken);
        if (activities.Count == 0)
        {
            return [];
        }

        var taken = (await CrudSource.BackOffice<EventActivitySeat>(database).AsNoTracking()
                .Where(seat => seat.EventId == row.Id)
                .GroupBy(seat => new { seat.ActivityId, seat.StartsAtUtc })
                .Select(turn => new { turn.Key.ActivityId, turn.Key.StartsAtUtc, Count = turn.Count() })
                .ToListAsync(cancellationToken))
            .ToDictionary(turn => (turn.ActivityId, turn.StartsAtUtc), turn => turn.Count);

        return
        [
            .. activities.Select(activity => new PublicActivityDto(
                activity.Id,
                activity.Name,
                activity.Place,
                activity.SlotMinutes,
                activity.SeatsPerSlot,
                [
                    .. activity.Turns().Take(EventActivity.MaxTurns).Select(start => new PublicTurnDto(
                        start,
                        start.AddMinutes(activity.SlotMinutes),
                        Math.Max(0, activity.SeatsPerSlot - taken.GetValueOrDefault((activity.Id, start))))),
                ])),
        ];
    }

    /// <summary>
    /// The ATC of an event with a roster (E11a): its positions by the hour they open, and what the reader may do with their availability —
    /// the same rules the member's verbs ask (<see cref="AtcRules"/>), so the page offers only what the server takes.
    /// </summary>
    private async Task<PublicEventAtcDto> AtcAsync(Event row, DateTime now, CancellationToken cancellationToken)
    {
        var positions = await database.AtcPositions.AsNoTracking()
            .Where(position => position.EventId == row.Id)
            .OrderBy(position => position.FromUtc)
            .ThenBy(position => position.Callsign)
            .ToListAsync(cancellationToken);
        var named = await atcPositions.FindAsync([.. positions.Select(position => position.Callsign).Distinct()], cancellationToken);
        var settings = await settingsStore.GetAsync<EventsSettings>(EventsModule.ModuleKey, cancellationToken);

        bool? rated = currentUser.IsAuthenticated
            ? AtcRules.IsRatedEnough(vocabulary, settings, await people.AtcRatingAsync(currentUser.Vid, cancellationToken))
            : null;

        return new PublicEventAtcDto(
            [
                .. positions.Select(position => new PublicAtcPositionDto(
                    position.Id,
                    position.Callsign,
                    named.GetValueOrDefault(position.Callsign)?.Name,
                    position.FromUtc,
                    position.ToUtc)),
            ],
            AtcRules.ClosesAt(row, settings),
            AtcRules.IsOpen(row, settings, positions.Count > 0, now),
            vocabulary.Find(RatingKind.Atc, settings.MinimumAtcRating)?.ShortName,
            rated,
            RosterPublication.PublishesAt(row, settings),
            row.RosterPublishedAt is not null);
    }

    /// <summary>Every airport named, with the name the core knows, in one question to the core.</summary>
    private async Task<Func<string, PublicEventAirportDto>> NamesAsync(IEnumerable<string> icaos, CancellationToken cancellationToken)
    {
        var known = await airports.FindAsync([.. icaos.Distinct(StringComparer.Ordinal)], cancellationToken);

        return icao => new PublicEventAirportDto(icao, known.GetValueOrDefault(icao)?.Name);
    }
}

/// <summary>
/// The read of the site (design M4 §7.1, E4): one event by its address, <c>/events/{slug}</c>, where its calendar entry and its line in
/// the search point. Anonymous, and answered for whoever asks. The list of <c>/events</c> is the block <c>events.eventList</c>, read
/// live like any block — as <c>/calendar</c> reads the calendar's —, so it has no address of its own.
/// </summary>
public static class PublicEventEndpoints
{
    public const string Pattern = "/api/events/public";

    public static IEndpointRouteBuilder MapPublicEventEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        app.MapGet($"{Pattern}/{{slug}}", async (string slug, PublicEvents events, HttpContext http) =>
                await events.ReadAsync(slug, http.User, http.RequestAborted) is { } page ? Results.Ok(page) : Results.NotFound())
            .WithName("EventsPublicEvent")
            .WithTags("Events")
            .Produces<PublicEventDto>()
            .Produces(StatusCodes.Status404NotFound)
            .AllowAnonymous();

        return app;
    }
}
