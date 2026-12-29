using IvaoHub.Core.Data;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Modules;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Settings;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Staff;

/// <summary>
/// What a write of an event may refuse only by looking at other rows (design M4 §1.2), run by the CRUD engine before every
/// save: an address no other event has, a kind the calendar has and still offers and that is a kind of the events — one with a
/// row in the settings' presets, or any kind while they have none (note 2026-10-06-i-tipi-che-un-evento-sceglie) —, asked when
/// it is chosen, as a calendar entry's is, so an event whose kind the division retired or took off its presets since stays
/// saveable; an event about the whole division with no airports of its own (§1.3); its public slots switched off only once it
/// has none (E5), and its private slots switched from on to off only once it has none (E7), as its roster (E11a). A published event stays one that
/// could be published (E3b): a change that it could not be published with is refused, with the refusals of «Publish».
/// <para>And what follows a save (E6a): new times of an event somebody booked are told to whoever booked
/// (<see cref="EventsNotifications.EventChanged"/>), once the save is done.</para>
/// </summary>
public sealed class EventSaving(
    EventsDbContext database,
    HubDbContext hub,
    EventPublishing publishing,
    ModuleSettingsStore settings,
    EventsMail mail,
    IClock clock)
{
    /// <summary>The refusal of a move of the event that would leave one of its activities outside it (E17).</summary>
    public const string ActivitiesOutsideKey = "events:errors.eventActivitiesOutside";

    /// <summary>An event started more than <see cref="DeletableAfterStart"/> ago: it is kept, and cancelled if it must go.</summary>
    public const string StartedKey = "events:errors.eventStarted";

    /// <summary>
    /// How long after its start an event may still be deleted (Carmine's answer on reading 13 of note 2026-10-17-il-pirep-di-supporto, on
    /// #289): a mistake caught in its first half hour goes; after that the event is history, kept — cancelled if it must not be seen as held.
    /// </summary>
    public static readonly TimeSpan DeletableAfterStart = TimeSpan.FromMinutes(30);

    /// <summary>Whether an event started too long ago to be deleted: more than <see cref="DeletableAfterStart"/> before <paramref name="now"/>.</summary>
    public static bool StartedTooLongAgo(Event row, DateTime now)
    {
        ArgumentNullException.ThrowIfNull(row);

        return now > row.StartsAtUtc + DeletableAfterStart;
    }

    /// <summary>Whether the save being prepared moves the start or the end of a published event: what <see cref="AfterSaveAsync"/> tells.</summary>
    private bool _timesChanged;

    public async Task<IReadOnlyDictionary<string, string[]>?> PrepareAsync(Event row, bool isNew, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        var problems = new Refusals();

        // Read before anything is refused, and told only after the save (§8.3): a cancelled event has told its pilots already.
        _timesChanged = !isNew
            && row.Status == PublishStatus.Published
            && row.CancelledAt is null
            && (database.Entry(row).Property(nameof(Event.StartsAtUtc)).OriginalValue is DateTime starts && starts != row.StartsAtUtc
                || database.Entry(row).Property(nameof(Event.EndsAtUtc)).OriginalValue is DateTime ends && ends != row.EndsAtUtc);

        if (await CrudSource.BackOffice<Event>(database).AnyAsync(other => other.Slug == row.Slug && other.Id != row.Id, cancellationToken))
        {
            problems.Add("slug", "events:errors.slugTaken");
        }

        if (isNew || !string.Equals((string)database.Entry(row).Property(nameof(Event.Kind)).OriginalValue!, row.Kind, StringComparison.Ordinal))
        {
            // Spelled as the calendar spells it: the database would find "RFO" for "rfo", the browser would not (note of E1, §3).
            var known = await hub.CalendarKinds.AsNoTracking()
                .Where(kind => kind.Key == row.Kind && kind.IsActive)
                .Select(kind => kind.Key)
                .ToListAsync(cancellationToken);

            if (!known.Contains(row.Kind, StringComparer.Ordinal))
            {
                problems.Add("kind", "errors.calendar.kindUnknown");
            }
            else if ((await settings.GetAsync<EventsSettings>(EventsModule.ModuleKey, cancellationToken)).KindPresets is { Count: > 0 } presets
                && !presets.Any(preset => string.Equals(preset.Kind, row.Kind, StringComparison.Ordinal)))
            {
                // A kind of the calendar that is not one of the events': the training's, an exam, a deadline.
                problems.Add("kind", "events:errors.kindNotOfEvents");
            }
        }

        if (row.WholeDivision && !isNew && await database.Airports.AnyAsync(airport => airport.EventId == row.Id, cancellationToken))
        {
            problems.Add("wholeDivision", "events:errors.wholeDivisionHasAirports");
        }

        // The switch says what the event has (E5): it is not turned off under public slots it still has — they go first.
        if (!row.PublicSlots && !isNew
            && await database.Slots.AnyAsync(slot => slot.EventId == row.Id && slot.Kind == SlotKind.Public, cancellationToken))
        {
            problems.Add("publicSlots", "events:errors.hasPublicSlots");
        }

        // The same for the private slots, and only the change from on to off (Carmine's answer 2 on #246): off with private slots
        // there, the switch would hide nothing and stop nothing, and take the generator away from the staff. They delete the free
        // ones and take the bookings away first; an event that never had the switch on is not asked.
        if (!row.PrivateSlots && !isNew
            && database.Entry(row).Property(nameof(Event.PrivateSlots)).OriginalValue is true
            && await database.Slots.AnyAsync(slot => slot.EventId == row.Id && slot.Kind == SlotKind.Private, cancellationToken))
        {
            problems.Add("privateSlots", "events:errors.hasPrivateSlots");
        }

        // The same for an event in person (E16): off with questions or registrations there, the switch would hide what the members
        // answered. The staff take the registrations away and delete the questions first — and the activities (E17).
        if (!row.InPerson && !isNew
            && database.Entry(row).Property(nameof(Event.InPerson)).OriginalValue is true
            && (await database.Questions.AnyAsync(question => question.EventId == row.Id, cancellationToken)
                || await database.Activities.AnyAsync(activity => activity.EventId == row.Id, cancellationToken)
                || await CrudSource.BackOffice<EventRegistration>(database).AnyAsync(registration => registration.EventId == row.Id, cancellationToken)))
        {
            problems.Add("inPerson", "events:errors.inPersonHasQuestions");
        }

        // The same for the roster (E11a): off with positions, availabilities or shifts (E11b) there, the switch would hide the positions
        // the staff opened, the hours the controllers gave and the roster. The staff delete the positions first; the availabilities stop
        // it for good.
        if (!row.HasRoster && !isNew
            && database.Entry(row).Property(nameof(Event.HasRoster)).OriginalValue is true
            && (await database.AtcPositions.AnyAsync(position => position.EventId == row.Id, cancellationToken)
                || await CrudSource.BackOffice<EventAtcAvailability>(database).AnyAsync(availability => availability.EventId == row.Id, cancellationToken)
                || await CrudSource.BackOffice<EventAtcShift>(database).AnyAsync(shift => shift.EventId == row.Id, cancellationToken)))
        {
            problems.Add("hasRoster", "events:errors.hasRosterRows");
        }

        // Its parallel activities stay inside it (E17; the review of #271, point 4): an event moved or shortened past one of them would leave
        // its turns outside the event, still offered. The staff move the activity first.
        if (!isNew)
        {
            if (await database.Activities.AnyAsync(activity => activity.EventId == row.Id && activity.FromUtc < row.StartsAtUtc, cancellationToken))
            {
                problems.Add("startsAtUtc", ActivitiesOutsideKey);
            }

            if (await database.Activities.AnyAsync(activity => activity.EventId == row.Id && activity.ToUtc > row.EndsAtUtc, cancellationToken))
            {
                problems.Add("endsAtUtc", ActivitiesOutsideKey);
            }
        }

        // A published event is let out as it is at its release: an edit does not take it back below what «Publish» asked.
        if (problems.IsEmpty && row.Status == PublishStatus.Published)
        {
            var published = await publishing.ProblemsAsync(row, cancellationToken);
            if (!published.IsEmpty)
            {
                return published.Errors;
            }
        }

        return problems.IsEmpty ? null : problems.Errors;
    }

    /// <summary>
    /// What follows a save that moved the start or the end of a published event (§8.3, E6a): whoever booked one of its slots is told
    /// the new times, once each. Nothing when the times did not move, and nothing for an event nobody booked.
    /// </summary>
    public async Task AfterSaveAsync(Event row, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        if (!_timesChanged)
        {
            return;
        }

        _timesChanged = false;
        await mail.EventChangedAsync(row, await PeopleToTellAsync(row.Id, cancellationToken), cancellationToken);
    }

    /// <summary>
    /// Whoever booked a slot of an event, registered to it (E16) or has a shift of its roster (E12; note
    /// 2026-10-14-la-pubblicazione-del-roster-e-la-cessione, reading 4 — before the publication too: they gave their availability), each
    /// once — one mail per person, whatever they hold: whoever is told when it changes or is cancelled (§8.3, §4-bis.2).
    /// </summary>
    public async Task<List<int>> PeopleToTellAsync(long eventId, CancellationToken cancellationToken)
    {
        var bookers = await CrudSource.BackOffice<EventBooking>(database)
            .Where(booking => booking.EventId == eventId)
            .Select(booking => booking.BookerVid)
            .Distinct()
            .ToListAsync(cancellationToken);
        var registered = await CrudSource.BackOffice<EventRegistration>(database)
            .Where(registration => registration.EventId == eventId)
            .Select(registration => registration.Vid)
            .ToListAsync(cancellationToken);
        var controllers = await CrudSource.BackOffice<EventAtcShift>(database)
            .Where(shift => shift.EventId == eventId)
            .Select(shift => shift.ControllerVid)
            .Distinct()
            .ToListAsync(cancellationToken);

        return [.. bookers.Union(registered).Union(controllers)];
    }

    /// <summary>
    /// Deleting an event (§2.3): only one nobody took part in — no row of a member points at it. The bookings (E6a) are the first
    /// table of them and refuse here, and every later one adds its own check, so whoever took part is never deleted with the event:
    /// it is cancelled instead. Its airports, its routes (E4), its slots (E5) and its ATC positions (E11a) go with it, through the same unit of work, so each
    /// leaves its row in the audit — and each is a write of its own area, which whoever deletes an event holds (§6.2: the coordinator
    /// and the assistant of the base department hold every area of the events).
    /// <para>And never an event that started more than half an hour ago, or one with a report of support, whichever comes first, rows or
    /// none (E14a; Carmine's answer on reading 13, on #289): it is cancelled instead, and stays with its bookings and its data.</para>
    /// </summary>
    public async Task DeleteAsync(Event row, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        if (StartedTooLongAgo(row, clock.UtcNow))
        {
            throw new DomainRefusalException("id", StartedKey);
        }

        if (await CrudSource.BackOffice<EventBooking>(database).AnyAsync(booking => booking.EventId == row.Id, cancellationToken))
        {
            throw new DomainRefusalException("id", "events:errors.eventHasBookings");
        }

        if (await CrudSource.BackOffice<EventRegistration>(database).AnyAsync(registration => registration.EventId == row.Id, cancellationToken))
        {
            throw new DomainRefusalException("id", "events:errors.eventHasRegistrations");
        }

        if (await CrudSource.BackOffice<EventAtcAvailability>(database).AnyAsync(availability => availability.EventId == row.Id, cancellationToken))
        {
            throw new DomainRefusalException("id", "events:errors.eventHasAvailabilities");
        }

        // A shift names a controller (E11b): one written by the staff for somebody who never gave availability is still a member's row.
        if (await CrudSource.BackOffice<EventAtcShift>(database).AnyAsync(shift => shift.EventId == row.Id, cancellationToken))
        {
            throw new DomainRefusalException("id", "events:errors.eventHasShifts");
        }

        // A report of support (E14a) is a member's row with a decision of the staff on it: an event that has one stays.
        if (await CrudSource.BackOffice<EventReport>(database).AnyAsync(report => report.EventId == row.Id, cancellationToken))
        {
            throw new DomainRefusalException("id", "events:errors.eventHasReports");
        }

        database.AtcPositions.RemoveRange(await database.AtcPositions.Where(position => position.EventId == row.Id).ToListAsync(cancellationToken));
        database.Airports.RemoveRange(await database.Airports.Where(airport => airport.EventId == row.Id).ToListAsync(cancellationToken));
        database.Routes.RemoveRange(await database.Routes.Where(route => route.EventId == row.Id).ToListAsync(cancellationToken));
        // Its gates before its slots, and its closures (8.4): the key of the slot would take the gates along with no row in the audit.
        database.StandAssignments.RemoveRange(await database.StandAssignments.Where(gate => gate.EventId == row.Id).ToListAsync(cancellationToken));
        database.StandClosures.RemoveRange(await database.StandClosures.Where(closure => closure.EventId == row.Id).ToListAsync(cancellationToken));
        database.Slots.RemoveRange(await database.Slots.Where(slot => slot.EventId == row.Id).ToListAsync(cancellationToken));
        database.Questions.RemoveRange(await database.Questions.Where(question => question.EventId == row.Id).ToListAsync(cancellationToken));

        // Its rules of award (E14b), in the event's own area: an event that reached them has no report, so no signal came from them.
        database.AwardRules.RemoveRange(await database.AwardRules.Where(rule => rule.EventId == row.Id).ToListAsync(cancellationToken));

        // Its activities (E17): none has a seat, since a seat needs a registration and an event with one was refused above.
        database.Activities.RemoveRange(await database.Activities.Where(activity => activity.EventId == row.Id).ToListAsync(cancellationToken));
        database.Events.Remove(row);
    }
}

/// <summary>
/// What every row of the staff of an event shares on its way through the CRUD engine (<see cref="IEventChild"/>): its event
/// found, and its care taken from it, before the permission is asked (<c>CrudOptions.BeforeAuthorize</c>), as the rows of a
/// tour take their tour's.
/// </summary>
public sealed class EventChildren(EventsDbContext database)
{
    /// <summary>The event of the row, from the back office's rows.</summary>
    public Task<Event?> EventAsync(long eventId, CancellationToken cancellationToken) =>
        CrudSource.BackOffice<Event>(database).AsNoTracking().FirstOrDefaultAsync(row => row.Id == eventId, cancellationToken);

    /// <summary>The event's department and care on the row; a refusal when the event does not exist.</summary>
    public async Task<(Event? Event, IReadOnlyDictionary<string, string[]>? Refusal)> AdoptAsync(
        IEventChild row,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        var parent = await EventAsync(row.EventId, cancellationToken);
        if (parent is null)
        {
            return (null, Refusal("eventId", "events:errors.eventUnknown"));
        }

        // As if stored with it: the write guard judges the row on its event as it is now (note
        // 2026-11-05-la-cura-che-una-riga-prende-dal-genitore).
        RowCare.Adopt(database, row, parent.OwnerDepartment, parent.OwnerDepartmentMask);

        return (parent, null);
    }

    public static IReadOnlyDictionary<string, string[]> Refusal(string field, string key) =>
        new Dictionary<string, string[]>(StringComparer.Ordinal) { [field] = [key] };
}
