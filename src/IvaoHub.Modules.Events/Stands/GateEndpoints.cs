using FluentValidation;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Data;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>A gate given to a flight at an airport of its event, as the engine reads and answers it. Who wrote it stays in the audit.</summary>
public sealed record EventStandAssignmentDto(
    long Id,
    long EventId,
    Department OwnerDepartment,
    long SlotId,
    string AirportIcao,
    string? Fir,
    long? BookingId,
    string Stand,
    StandAssignmentState State,
    DateTime UpdatedAt,
    DateTime RowVersion);

/// <summary>
/// What a client may set on a gate: the stand. The flight, the airport and — for a private slot — the booking the gate was chosen for are said
/// when it is created and never change; the event, the FIR and the state are the server's. <c>SheetGate</c> is the gate of the sheet as it was
/// read, asked of a new one alone.
/// </summary>
public sealed record EventStandAssignmentWriteDto(long SlotId, string AirportIcao, long? BookingId, string? SheetGate, string Stand, DateTime RowVersion);

/// <summary>A stand closed for an event, or for some of its hours, and whether the reader may write it.</summary>
public sealed record EventStandClosureDto(
    long Id,
    long EventId,
    Department OwnerDepartment,
    string AirportIcao,
    string? Fir,
    string Stand,
    DateTime? FromUtc,
    DateTime? ToUtc,
    string? Note,
    DateTime UpdatedAt,
    DateTime RowVersion,
    bool Editable);

/// <summary>What a client may set on a closure. The event and the airport are chosen when it is created; no hours is the whole event.</summary>
public sealed record EventStandClosureWriteDto(
    long EventId,
    string AirportIcao,
    string Stand,
    DateTime? FromUtc,
    DateTime? ToUtc,
    string? Note,
    DateTime RowVersion);

/// <summary>
/// An airport of an event in the section of the gates: how many of its flights have no gate and how many a warning, how many stands the hub
/// knows there — with none, no gate can be checked —, and whether the reader may write there now: the one handler's answer, and an event
/// neither cancelled nor over.
/// </summary>
public sealed record GateAirportDto(
    string Icao,
    string? Name,
    string? Fir,
    int Flights,
    int WithoutGate,
    int WithWarnings,
    int Stands,
    bool CanEdit);

/// <summary>
/// The head of an event with slots as the staff of the gates read it — who may not read the event —, with the airports whose gates the reader
/// reads, in the order the event has them. Its three numbers are of flights: one between two of those airports is one flight here, and one
/// at each of them (<see cref="GateAirportDto"/>).
/// </summary>
public sealed record GateEventDto(
    long Id,
    string Slug,
    Localized<string> Title,
    EventStateKind State,
    DateTime StartsAtUtc,
    DateTime EndsAtUtc,
    int Flights,
    int WithoutGate,
    int WithWarnings,
    IReadOnlyList<GateAirportDto> Airports);

/// <summary>
/// The flight the same aircraft arrives or goes on with at the same airport, one stay for the two (<see cref="Turnarounds"/>).
/// <c>SamePilot</c>: booked by one pilot, whom nothing here names; false when both are still free.
/// </summary>
public sealed record GateStayDto(long SlotId, string? Callsign, DateTime AtUtc, bool SamePilot);

/// <summary>
/// A flight of an event at one airport, with its gate and its warnings. It says <c>Booked</c> and never by whom: whoever holds the gates may
/// not read the bookings (design of phase 8, §4). <c>BookingId</c> is there for a private slot alone, for the gate to name what it was chosen
/// for. <c>Gate</c> is as somebody wrote it, and <c>Stand</c> the stand it means, spelled as the airport's: the line of the board it
/// is on. <c>OccupiesFromUtc</c> and <c>OccupiesToUtc</c> are how long its stand is taken, or would be.
/// </summary>
public sealed record GateFlightDto(
    long SlotId,
    long? BookingId,
    long? AssignmentId,
    SlotKind Kind,
    string? Callsign,
    string? FlightNumber,
    bool IsArrival,
    DateTime AtUtc,
    string? OtherIcao,
    IReadOnlyList<string> AircraftTypes,
    StandSize? Size,
    bool SizeEstimated,
    bool Booked,
    string? Gate,
    string? Stand,
    GateOrigin? Origin,
    string? SheetGate,
    DateTime OccupiesFromUtc,
    DateTime OccupiesToUtc,
    GateStayDto? Stay,
    IReadOnlyList<GateWarning> Warnings,
    DateTime? RowVersion,
    bool Editable);

/// <summary>A stand as the board of an airport draws its line.</summary>
public sealed record GateStandDto(string Name, StandSize? Size, StandUse? Use, bool Closed);

/// <summary>
/// One airport of an event: its flights by the hour, its stands in the order people read them, what is closed for the event.
/// <c>ProposalFingerprint</c> is what «Confirm all» sends back (<see cref="GateProposals"/>): none when there is no proposal the reader may
/// confirm.
/// </summary>
public sealed record GateBoardDto(
    GateAirportDto Airport,
    IReadOnlyList<GateFlightDto> Flights,
    IReadOnlyList<GateStandDto> Stands,
    IReadOnlyList<EventStandClosureDto> Closures,
    string? ProposalFingerprint);

/// <summary>A stand offered to a flight, with what would be wrong with it there.</summary>
public sealed record GateOfferDto(string Stand, StandSize? Size, IReadOnlyList<GateWarning> Warnings);

/// <summary>What the form of a gate needs: the flight as it is, and every stand of the airport, the ones with nothing wrong first.</summary>
public sealed record GateChoiceDto(GateAirportDto Airport, GateFlightDto Flight, IReadOnlyList<GateOfferDto> Offers);

/// <summary>The rules one payload can answer by itself; whether the flight is still there is the save's.</summary>
public sealed class EventStandAssignmentWriteDtoValidator : AbstractValidator<EventStandAssignmentWriteDto>
{
    public EventStandAssignmentWriteDtoValidator()
    {
        RuleFor(gate => gate.SlotId).GreaterThan(0).WithMessage("errors.required");
        RuleFor(gate => gate.AirportIcao).NotEmpty().WithMessage("errors.required");
        RuleFor(gate => gate.Stand).SetValidator(new StandNameValidator());
    }
}

/// <summary>The same for a closure; whether its stand is one of the airport's is the save's.</summary>
public sealed class EventStandClosureWriteDtoValidator : AbstractValidator<EventStandClosureWriteDto>
{
    public EventStandClosureWriteDtoValidator()
    {
        RuleFor(closure => closure.EventId).GreaterThan(0).WithMessage("errors.required");
        RuleFor(closure => closure.AirportIcao).NotEmpty().WithMessage("errors.required");
        RuleFor(closure => closure.Stand).SetValidator(new StandNameValidator());
        RuleFor(closure => closure.ToUtc)
            .GreaterThan(closure => closure.FromUtc)
            .When(closure => closure.FromUtc is not null && closure.ToUtc is not null)
            .WithMessage("events:errors.closureEndsBeforeItStarts");
        RuleFor(closure => closure.Note).MaximumLength(EventStandClosure.MaxNoteLength).WithMessage("errors.text.tooLong");
    }
}

/// <summary>A name that can be a stand's, as the form of a stand asks it.</summary>
internal sealed class StandNameValidator : AbstractValidator<string>
{
    public StandNameValidator()
    {
        RuleFor(name => name).Cascade(CascadeMode.Stop)
            .NotEmpty().WithMessage("errors.required")
            .Must(name => StandValues.Name(name).Length <= AirportStand.MaxNameLength).WithMessage("errors.text.tooLong")
            .Must(name => StandValues.IsName(StandValues.Name(name))).WithMessage("events:errors.standNameFormat");
    }
}

/// <summary>
/// The gates of an event in the staff's back office (design of phase 8, §4, §6; 8.4).
/// <list type="bullet">
/// <item><b>The gates given and the stands closed</b>: two resources of the CRUD engine, read with <c>EventGates.View</c> and written with
/// <c>EventGates.Edit</c> on the event's care and on the FIR of the airport, which the server writes — so the staff of a FIR write and list the
/// ones of their airports, and a grant on one event reaches that event's, the one handler, the guard and the list saying the same.</item>
/// <item><b>Four reads</b>: the events with slots still to end, the head of one, one airport of it, and one flight with the stands offered to
/// it. ⚠️ None of them names whoever booked, not even by a VID.</item>
/// </list>
/// </summary>
public static class GateEndpoints
{
    public const string AssignmentsPattern = "/api/events/gates/assignments";

    public const string ClosuresPattern = "/api/events/gates/closures";

    /// <summary>The events with slots, and under each its airports.</summary>
    public const string EventsPattern = "/api/events/gates/events";

    public static IEndpointRouteBuilder MapGateEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        app.MapCrud<EventStandAssignment, EventStandAssignmentDto, EventStandAssignmentDto, EventStandAssignmentWriteDto>(AssignmentsPattern, options =>
        {
            options.PermissionArea = EventsPermissions.GatesArea;
            options.Name = "EventGateAssignments";
            options.ContextType = typeof(EventsDbContext);
            options.DefaultOrder = gate => gate.Id;
            options.Filterable.Add(nameof(EventStandAssignment.EventId));
            options.Filterable.Add(nameof(EventStandAssignment.AirportIcao));
            options.SearchFields.Add(gate => gate.Stand);

            options.ToList = GateMapper.ToDto;
            options.ToDetail = GateMapper.ToDto;
            options.Apply = GateMapper.Apply;
            options.BeforeAuthorize = (gate, saving) => Saving(saving.Services).AdoptAsync(gate, saving.IsNew, saving.CancellationToken);
            options.BeforeSave = (gate, saving) => Saving(saving.Services).PrepareAsync(gate, saving.IsNew, saving.CancellationToken);
            options.Delete = (gate, services, cancellationToken) => Saving(services).DeleteAsync(gate, cancellationToken);
        });

        app.MapCrud<EventStandClosure, EventStandClosureDto, EventStandClosureDto, EventStandClosureWriteDto>(ClosuresPattern, options =>
        {
            options.PermissionArea = EventsPermissions.GatesArea;
            options.Name = "EventGateClosures";
            options.ContextType = typeof(EventsDbContext);
            options.DefaultOrder = closure => closure.AirportIcao + closure.Stand.PadLeft(AirportStand.MaxNameLength, ' ');
            options.Filterable.Add(nameof(EventStandClosure.EventId));
            options.Filterable.Add(nameof(EventStandClosure.AirportIcao));
            options.SearchFields.Add(closure => closure.Stand);
            options.SearchFields.Add(closure => closure.Note);

            options.ToList = closure => GateMapper.ToDto(closure, editable: false);
            options.ToListPage = ClosuresAsync;
            options.ToDetail = closure => GateMapper.ToDto(closure, editable: false);
            options.ToDetailPage = async (closure, services, cancellationToken) => (await ClosuresAsync([closure], services, cancellationToken)).Single();
            options.Apply = GateMapper.Apply;
            options.BeforeAuthorize = (closure, saving) => Saving(saving.Services).AdoptAsync(closure, saving.IsNew, saving.CancellationToken);
            options.BeforeSave = (closure, saving) => Saving(saving.Services).PrepareAsync(closure, saving.CancellationToken);
            options.Delete = (closure, services, cancellationToken) => Saving(services).DeleteAsync(closure, cancellationToken);
        });

        var events = app.MapGroup(EventsPattern).WithTags("EventGates").RequireAuthorization(EventsPermissions.GatesView);

        events.MapGet(string.Empty, EventsAsync)
            .WithName("EventsGateEvents")
            .Produces<PagedResult<GateEventDto>>();

        events.MapGet("/{id:long}", EventAsync)
            .WithName("EventsGateEvent")
            .Produces<GateEventDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound);

        events.MapGet("/{id:long}/airports/{icao}", AirportAsync)
            .WithName("EventsGateAirport")
            .Produces<GateBoardDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound);

        events.MapGet("/{id:long}/airports/{icao}/flights/{slotId:long}", FlightAsync)
            .WithName("EventsGateFlight")
            .Produces<GateChoiceDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound);

        return app;
    }

    private static GateSaving Saving(IServiceProvider services) => services.GetRequiredService<GateSaving>();

    private static async Task<IReadOnlyList<EventStandClosureDto>> ClosuresAsync(
        IReadOnlyList<EventStandClosure> closures,
        IServiceProvider services,
        CancellationToken cancellationToken)
    {
        var access = services.GetRequiredService<StandAccess>();
        var now = services.GetRequiredService<IClock>().UtcNow;
        var ids = closures.Select(closure => closure.EventId).Distinct().ToList();
        var open = (await CrudSource.BackOffice<Event>(services.GetRequiredService<EventsDbContext>()).AsNoTracking()
                .Where(row => ids.Contains(row.Id))
                .ToListAsync(cancellationToken))
            .Where(row => GateSaving.ClosedKey(row, now) is null)
            .Select(row => row.Id)
            .ToHashSet();

        var rows = new List<EventStandClosureDto>();
        foreach (var closure in closures)
        {
            rows.Add(GateMapper.ToDto(closure, open.Contains(closure.EventId) && await access.AllowsAsync(closure, EventsPermissions.GatesEdit)));
        }

        return rows;
    }

    /// <summary>
    /// The events with slots still to end, the soonest first, drafts too: the ones with an airport whose gates the reader reads. They are few,
    /// so which they are is asked row by row of the one handler, and the numbers are worked out for the events of the page alone.
    /// </summary>
    private static async Task<PagedResult<GateEventDto>> EventsAsync(
        int? page,
        int? pageSize,
        string? q,
        EventsDbContext database,
        GateReading reading,
        IClock clock,
        HttpContext http)
    {
        var now = clock.UtcNow;
        var size = Math.Clamp(pageSize ?? 20, 1, 100);
        var number = Math.Max(page ?? 1, 1);
        var query = CrudSource.BackOffice<Event>(database).AsNoTracking()
            .Where(row => (row.PublicSlots || row.PrivateSlots) && row.EndsAtUtc > now);

        // The list's search box: a piece of the event's address, which says its name in the division's words.
        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim().ToLowerInvariant();
            query = query.Where(row => row.Slug.Contains(term));
        }

        var readable = await reading.ReadableAsync(
            await query.OrderBy(row => row.StartsAtUtc).ThenBy(row => row.Id).ToListAsync(http.RequestAborted),
            http.RequestAborted);
        var heads = await reading.HeadsAsync([.. readable.Skip((number - 1) * size).Take(size)], now, http.RequestAborted);

        return new PagedResult<GateEventDto>(heads, number, size, readable.Count);
    }

    private static async Task<IResult> EventAsync(
        long id,
        GateReading reading,
        IClock clock,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        var (row, refusal) = await FindAsync(id, reading, currentUser, catalog, http);
        return row is null ? refusal! : Results.Ok((await reading.HeadsAsync([row], clock.UtcNow, http.RequestAborted)).Single());
    }

    /// <summary>The board of one airport of the event: 404 for an airport the event does not have, 403 for one whose gates are not the reader's to read.</summary>
    private static async Task<IResult> AirportAsync(
        long id,
        string icao,
        GateReading reading,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        var (found, refusal) = await FindAirportAsync(id, icao, reading, currentUser, catalog, http);
        if (found is null)
        {
            return refusal!;
        }

        var (head, board, services) = (found.Head, found.Board, http.RequestServices);
        var flights = await reading.FlightsAsync(found, http.RequestAborted);
        return Results.Ok(new GateBoardDto(
            head,
            flights,
            [.. board.Stands.Select(stand => new GateStandDto(stand.Name, stand.Size, stand.Use, stand.Closed))],
            await ClosuresAsync(board.Closures, services, http.RequestAborted),
            GateProposals.Fingerprint(flights)));
    }

    /// <summary>One flight, and the stands of the airport as they would be for it. 404 when it no longer calls there, or its pilot withdrew.</summary>
    private static async Task<IResult> FlightAsync(
        long id,
        string icao,
        long slotId,
        GateReading reading,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        var (found, refusal) = await FindAirportAsync(id, icao, reading, currentUser, catalog, http);
        if (found is null)
        {
            return refusal!;
        }

        var flight = (await reading.FlightsAsync(found, http.RequestAborted)).FirstOrDefault(candidate => candidate.SlotId == slotId);
        if (flight is null)
        {
            return Problem(StatusCodes.Status404NotFound, CrudProblems.NotFoundTitleKey, catalog, currentUser);
        }

        // Where the same aircraft already is, first; then the ones with nothing wrong, and the order people read stands in.
        var gates = found.Board.Gates;
        var stay = flight.Stay is { } other ? found.Board.Flights.First(candidate => candidate.Slot.Id == other.SlotId).Gate : null;
        var offers = found.Board.Stands
            .Select(stand => new GateOfferDto(stand.Name, stand.Size, gates.If(slotId, stand.Name)))
            .OrderByDescending(offer => string.Equals(offer.Stand, stay, StringComparison.Ordinal))
            .ThenBy(offer => offer.Warnings.Count > 0)
            .ToList();

        return Results.Ok(new GateChoiceDto(found.Head, flight, offers));
    }

    private static async Task<(Event? Event, IResult? Refusal)> FindAsync(
        long id,
        GateReading reading,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        if (await reading.EventAsync(id, http.RequestAborted) is not { } row)
        {
            return (null, Problem(StatusCodes.Status404NotFound, CrudProblems.NotFoundTitleKey, catalog, currentUser));
        }

        return await reading.ReachesAsync(row)
            ? (row, null)
            : (null, Problem(StatusCodes.Status403Forbidden, CrudProblems.ForbiddenTitleKey, catalog, currentUser));
    }

    internal static async Task<(GateAirportRead? Found, IResult? Refusal)> FindAirportAsync(
        long id,
        string icao,
        GateReading reading,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        var (row, refusal) = await FindAsync(id, reading, currentUser, catalog, http);
        if (row is null)
        {
            return (null, refusal);
        }

        var (known, found) = await reading.AirportAsync(row, icao, http.RequestAborted);
        return found is not null
            ? (found, null)
            : (null, known
                ? Problem(StatusCodes.Status403Forbidden, CrudProblems.ForbiddenTitleKey, catalog, currentUser)
                : Problem(StatusCodes.Status404NotFound, CrudProblems.NotFoundTitleKey, catalog, currentUser));
    }

    internal static IResult Problem(int status, string titleKey, LocaleCatalog catalog, ICurrentUser currentUser) =>
        Results.Problem(statusCode: status, title: catalog.Resolve(currentUser.Locale, titleKey));
}

/// <summary>Gates and closures to and from their payloads: by hand, the codes in upper case as the core writes them.</summary>
internal static class GateMapper
{
    public static EventStandAssignmentDto ToDto(EventStandAssignment gate) => new(
        gate.Id,
        gate.EventId,
        gate.OwnerDepartment,
        gate.SlotId,
        gate.AirportIcao,
        gate.Fir,
        gate.BookingId,
        gate.Stand,
        gate.State,
        gate.UpdatedAt,
        gate.RowVersion);

    public static void Apply(EventStandAssignmentWriteDto payload, EventStandAssignment gate)
    {
        if (gate.Id == 0)
        {
            gate.SlotId = payload.SlotId;
            gate.AirportIcao = StandValues.Name(payload.AirportIcao);
            gate.BookingId = payload.BookingId;
            gate.SheetRead = payload.SheetGate;
        }

        gate.Stand = StandValues.Name(payload.Stand);
        gate.RowVersion = payload.RowVersion;
    }

    public static EventStandClosureDto ToDto(EventStandClosure closure, bool editable) => new(
        closure.Id,
        closure.EventId,
        closure.OwnerDepartment,
        closure.AirportIcao,
        closure.Fir,
        closure.Stand,
        closure.FromUtc,
        closure.ToUtc,
        closure.Note,
        closure.UpdatedAt,
        closure.RowVersion,
        editable);

    public static void Apply(EventStandClosureWriteDto payload, EventStandClosure closure)
    {
        if (closure.Id == 0)
        {
            closure.EventId = payload.EventId;
            closure.AirportIcao = StandValues.Name(payload.AirportIcao);
        }

        closure.Stand = StandValues.Name(payload.Stand);
        closure.FromUtc = payload.FromUtc;
        closure.ToUtc = payload.ToUtc;
        closure.Note = string.IsNullOrWhiteSpace(payload.Note) ? null : payload.Note.Trim();
        closure.RowVersion = payload.RowVersion;
    }
}

/// <summary>An airport of an event the reader reads: its event, its head and its board.</summary>
public sealed record GateAirportRead(Event Event, GateAirportDto Head, AirportBoard Board);

/// <summary>
/// The section of the gates as one reader reads it: which events and which of their airports, by the one handler asked on a gate as it would be
/// there (<see cref="StandAccess.OnEventAsync"/>), and the boards (<see cref="GateBoards"/>) without whoever booked.
/// </summary>
public sealed class GateReading(EventsDbContext database, StandAccess access, GateBoards boards, IAirportDirectory directory, IClock clock)
{
    public Task<Event?> EventAsync(long id, CancellationToken cancellationToken) =>
        CrudSource.BackOffice<Event>(database).AsNoTracking()
            .FirstOrDefaultAsync(row => row.Id == id && (row.PublicSlots || row.PrivateSlots), cancellationToken);

    public Task<bool> ReachesAsync(Event row) => access.ReachesEventAsync(row);

    /// <summary>Of these events, the ones with an airport whose gates the reader reads, in the order they came.</summary>
    public async Task<IReadOnlyList<Event>> ReadableAsync(IReadOnlyList<Event> rows, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(rows);

        var ids = rows.Select(row => row.Id).ToList();
        var airports = (await database.Airports.AsNoTracking()
                .Where(airport => ids.Contains(airport.EventId))
                .Select(airport => new { airport.EventId, airport.Icao })
                .ToListAsync(cancellationToken))
            .ToLookup(airport => airport.EventId, airport => airport.Icao);
        var known = await directory.FindAsync([.. airports.SelectMany(own => own).Distinct(StringComparer.Ordinal)], cancellationToken);

        var readable = new List<Event>();
        foreach (var row in rows)
        {
            foreach (var fir in airports[row.Id].Select(icao => known.GetValueOrDefault(icao)?.Fir).Distinct(StringComparer.OrdinalIgnoreCase))
            {
                if (await access.OnEventAsync(row, fir, EventsPermissions.GatesView))
                {
                    readable.Add(row);
                    break;
                }
            }
        }

        return readable;
    }

    /// <summary>The heads of these events, each with the airports whose gates the reader reads and their numbers.</summary>
    public async Task<IReadOnlyList<GateEventDto>> HeadsAsync(IReadOnlyList<Event> rows, DateTime now, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(rows);

        var read = await boards.ReadAsync([.. rows.Select(row => row.Id)], cancellationToken);
        var known = await directory.FindAsync(
            [.. read.Values.SelectMany(own => own).Select(board => board.Icao).Distinct(StringComparer.Ordinal)],
            cancellationToken);

        var heads = new List<GateEventDto>();
        foreach (var row in rows)
        {
            var airports = new List<GateAirportDto>();
            var (flights, withoutGate, withWarnings) = (new HashSet<long>(), new HashSet<long>(), new HashSet<long>());
            foreach (var board in read[row.Id])
            {
                if (await AirportHeadAsync(row, board, known.GetValueOrDefault(board.Icao), now) is { } airport)
                {
                    airports.Add(airport);
                    flights.UnionWith(board.Flights.Select(flight => flight.Slot.Id));
                    withoutGate.UnionWith(board.WithoutGate);
                    withWarnings.UnionWith(board.WithWarnings);
                }
            }

            heads.Add(new GateEventDto(
                row.Id,
                row.Slug,
                row.Title,
                EventState.Of(row, now),
                row.StartsAtUtc,
                row.EndsAtUtc,
                flights.Count,
                withoutGate.Count,
                withWarnings.Count,
                airports));
        }

        return heads;
    }

    /// <summary>One airport of the event; not <c>Known</c> when the event does not have it, and none when its gates are not the reader's to read.</summary>
    public async Task<(bool Known, GateAirportRead? Found)> AirportAsync(Event row, string icao, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(row);

        var code = StandValues.Name(icao);
        var board = (await boards.ReadAsync([row.Id], cancellationToken))[row.Id].FirstOrDefault(candidate => string.Equals(candidate.Icao, code, StringComparison.Ordinal));
        if (board is null)
        {
            return (false, null);
        }

        var known = (await directory.FindAsync([code], cancellationToken)).GetValueOrDefault(code);
        return (true, await AirportHeadAsync(row, board, known, clock.UtcNow) is { } head ? new GateAirportRead(row, head, board) : null);
    }

    /// <summary>The flights of an airport as the reader reads them, by the hour.</summary>
    public async Task<IReadOnlyList<GateFlightDto>> FlightsAsync(GateAirportRead airport, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);
        cancellationToken.ThrowIfCancellationRequested();

        var open = GateSaving.ClosedKey(airport.Event, clock.UtcNow) is null;
        var bySlot = airport.Board.Flights.ToDictionary(flight => flight.Slot.Id);

        var rows = new List<GateFlightDto>();
        foreach (var flight in airport.Board.Flights)
        {
            // A gate given keeps the FIR it was given with; a new one takes the airport's of now.
            var editable = flight.Assignment is { } given ? open && await access.AllowsAsync(given, EventsPermissions.GatesEdit) : airport.Head.CanEdit;
            var stay = flight.Rules.WithSlotId is { } with ? bySlot[with] : null;
            var occupied = airport.Board.Gates.OccupationOf(flight.Slot.Id);

            rows.Add(new GateFlightDto(
                flight.Slot.Id,
                flight.Slot.Kind == SlotKind.Private ? flight.Booking?.Id : null,
                flight.Assignment?.Id,
                flight.Slot.Kind,
                flight.Rules.Callsign,
                flight.Slot.FlightNumber,
                flight.Call.IsArrival,
                flight.Call.AtUtc,
                flight.Call.OtherIcao,
                flight.Booking is { } booking ? [booking.AircraftIcao] : flight.Slot.AircraftTypes,
                flight.Rules.Size?.Size,
                flight.Rules.Size?.Estimated ?? false,
                flight.Booking is not null,
                flight.Gate,
                airport.Board.Gates.StandOf(flight.Slot.Id),
                flight.Origin,
                GateInForce.OfTheSheet(flight.Slot, flight.Call.AirportIcao),
                occupied.FromUtc,
                occupied.ToUtc,
                stay is null ? null : new GateStayDto(stay.Slot.Id, stay.Rules.Callsign, stay.Call.AtUtc, stay.Booking is not null),
                airport.Board.Gates.Of(flight.Slot.Id),
                flight.Assignment?.RowVersion,
                editable));
        }

        return rows;
    }

    /// <summary>The head of an airport, for whoever reads its gates; none otherwise.</summary>
    private async Task<GateAirportDto?> AirportHeadAsync(Event row, AirportBoard board, AirportDto? known, DateTime now) =>
        await access.OnEventAsync(row, known?.Fir, EventsPermissions.GatesView)
            ? new GateAirportDto(
                board.Icao,
                known?.Name,
                known?.Fir,
                board.Flights.Count,
                board.WithoutGate.Count,
                board.WithWarnings.Count,
                board.Stands.Count,
                GateSaving.ClosedKey(row, now) is null && await access.OnEventAsync(row, known?.Fir, EventsPermissions.GatesEdit))
            : null;
}
