using FluentValidation;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Localization;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Staff;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>Where a stand comes from.</summary>
public enum StandOrigin
{
    /// <summary>The source has it.</summary>
    Source,

    /// <summary>It came from the source, which no longer has it.</summary>
    SourceGone,

    /// <summary>The staff wrote it.</summary>
    ByHand,
}

/// <summary>A stand as its list and its form show it, and whether the reader may write it, as the one handler answers.</summary>
public sealed record AirportStandDto(
    long Id,
    Department OwnerDepartment,
    string AirportIcao,
    string Name,
    string? Fir,
    double? Latitude,
    double? Longitude,
    StandSize? Size,
    StandUse? Use,
    IReadOnlyList<string> Airlines,
    IReadOnlyList<string> Excludes,
    bool Closed,
    string? Note,
    StandOrigin Origin,
    DateTime? SourceMissingSince,
    DateTime UpdatedAt,
    DateTime RowVersion,
    bool Editable);

/// <summary>
/// What a client may set on a stand. The airport and the name are chosen when it is created and never change; the FIR is the server's; the
/// position of a stand of the source is the source's, whatever is sent. The two lists are written as the table writes them.
/// </summary>
public sealed record AirportStandWriteDto(
    string AirportIcao,
    string Name,
    StandSize? Size,
    StandUse? Use,
    string? Airlines,
    string? Excludes,
    bool Closed,
    string? Note,
    double? Latitude,
    double? Longitude,
    DateTime RowVersion);

/// <summary>An airport with stands, in the choice of the list: how many it has, and how many nobody gave a size.</summary>
public sealed record StandAirportRowDto(string Icao, string? Name, int Stands, int WithoutSize);

/// <summary>
/// What the page of the stands needs before anything is chosen: the airports with stands the reader reads, whether the division has a
/// source, whether the reader writes the stands of some airport, and whether they read and write the sizes of the aircraft.
/// </summary>
public sealed record StandsOverviewDto(
    bool HasSource,
    bool CanEdit,
    bool CanViewSizes,
    bool CanEditSizes,
    IReadOnlyList<StandAirportRowDto> Airports);

/// <summary>
/// One airport as the pages that write its stands show it: its name, its FIR — none when the network gives it none, and then only who is
/// not held to a FIR writes its stands —, whether the reader may add one, and whether they may write them all at once, by an update or a
/// table. The two part when the network has moved the airport (<c>MovedFir</c>): its stands carry the FIR of before until somebody who
/// writes both brings them to the one of now.
/// </summary>
public sealed record StandAirportDto(string Icao, string Name, string? Fir, bool HasSource, bool CanAdd, bool CanEdit, bool MovedFir);

/// <summary>The rules one payload can answer by itself; whether the airport is known, the name is free and the excluded stands exist is the save's.</summary>
public sealed class AirportStandWriteDtoValidator : AbstractValidator<AirportStandWriteDto>
{
    public AirportStandWriteDtoValidator()
    {
        RuleFor(stand => stand.AirportIcao).NotEmpty().WithMessage("errors.required");
        RuleFor(stand => stand.Name).NotEmpty().WithMessage("errors.required");
        RuleFor(stand => stand.Name)
            .Must(name => StandValues.Name(name).Length <= AirportStand.MaxNameLength).WithMessage("errors.text.tooLong")
            .Must(name => StandValues.IsName(StandValues.Name(name))).WithMessage("events:errors.standNameFormat")
            .When(stand => !string.IsNullOrWhiteSpace(stand.Name));
        RuleFor(stand => stand.Size).IsInEnum().WithMessage("events:errors.standSize");
        RuleFor(stand => stand.Use).IsInEnum().WithMessage("events:errors.standUse");
        RuleFor(stand => stand.Airlines).Custom((airlines, context) =>
        {
            if (StandRules.Airlines(StandValues.List(airlines)) is { } refusal)
            {
                context.AddFailure(refusal);
            }
        });
        RuleFor(stand => stand.Note).MaximumLength(AirportStand.MaxNoteLength).WithMessage("errors.text.tooLong");
        RuleFor(stand => stand.Latitude).InclusiveBetween(-90, 90).WithMessage("events:errors.standPosition");
        RuleFor(stand => stand.Longitude).InclusiveBetween(-180, 180).WithMessage("events:errors.standPosition");
        RuleFor(stand => stand.Latitude).NotNull().When(stand => stand.Longitude is not null).WithMessage("events:errors.standHalfPosition");
        RuleFor(stand => stand.Longitude).NotNull().When(stand => stand.Latitude is not null).WithMessage("events:errors.standHalfPosition");
    }
}

/// <summary>Stands to and from their payloads: by hand, the codes in upper case as the core writes them.</summary>
internal static class StandMapper
{
    public static AirportStandDto ToDto(AirportStand stand) => Row(stand, editable: false);

    public static AirportStandDto Row(AirportStand stand, bool editable) => new(
        stand.Id,
        stand.OwnerDepartment,
        stand.AirportIcao,
        stand.Name,
        stand.Fir,
        stand.Latitude,
        stand.Longitude,
        stand.Size,
        stand.Use,
        stand.Airlines,
        stand.Excludes,
        stand.Closed,
        stand.Note,
        !stand.FromSource ? StandOrigin.ByHand : stand.SourceMissingSince is null ? StandOrigin.Source : StandOrigin.SourceGone,
        stand.SourceMissingSince,
        stand.UpdatedAt,
        stand.RowVersion,
        editable);

    /// <summary>The airport and the name only on a new row; the position only on a stand that is not the source's.</summary>
    public static void Apply(AirportStandWriteDto payload, AirportStand stand)
    {
        if (stand.Id == 0)
        {
            stand.AirportIcao = StandValues.Name(payload.AirportIcao);
            stand.Name = StandValues.Name(payload.Name);
        }

        if (!stand.FromSource)
        {
            stand.Latitude = payload.Latitude is { } latitude ? StandValues.Rounded(latitude) : null;
            stand.Longitude = payload.Longitude is { } longitude ? StandValues.Rounded(longitude) : null;
        }

        stand.Size = payload.Size;
        stand.Use = payload.Use;
        stand.Airlines = StandValues.List(payload.Airlines);
        stand.Excludes = StandValues.List(payload.Excludes);
        stand.Closed = payload.Closed;
        stand.Note = string.IsNullOrWhiteSpace(payload.Note) ? null : payload.Note.Trim();
        stand.RowVersion = payload.RowVersion;
    }
}

/// <summary>
/// The stands of the airports in the staff's back office (design of phase 8, §2, §4, §6).
/// <list type="bullet">
/// <item><b>The stands</b>: a resource of the CRUD engine, read with <c>EventGates.View</c> and written with <c>EventGates.Edit</c> on the
/// base department and on the FIR of the airport, which the server takes from the core's directory before the permission is asked — so the
/// staff of a FIR write and list the stands of their FIR's airports alone, the one handler, the guard and the list saying the same.</item>
/// <item><b>Two verbs</b> on the stands of one airport: the update from the source, shown and then confirmed (<see cref="StandUpdating"/>),
/// and the table pasted back (<see cref="StandLoading"/>), with the table to correct beside it.</item>
/// <item><b>Two reads</b> the pages need before there is a stand: the airports with stands, and one airport.</item>
/// </list>
/// </summary>
public static class StandEndpoints
{
    public const string Pattern = "/api/events/stands";

    /// <summary>The airports with stands, and under each the verbs on its stands.</summary>
    public const string AirportsPattern = "/api/events/stand-airports";

    /// <summary>The value of <c>filter[size]</c> for the stands nobody gave a size.</summary>
    public const string NoSize = "none";

    public static IEndpointRouteBuilder MapStandEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        app.MapCrud<AirportStand, AirportStandDto, AirportStandDto, AirportStandWriteDto>(Pattern, options =>
        {
            options.PermissionArea = EventsPermissions.GatesArea;
            options.Name = "EventStands";
            options.ContextType = typeof(EventsDbContext);

            // By airport, and in one the order people read stands in (StandValues.InOrder): the shorter name first, so 2 before 10.
            options.DefaultOrder = stand => stand.AirportIcao + stand.Name.PadLeft(AirportStand.MaxNameLength, ' ');
            options.Sortable.Add(nameof(AirportStand.Size));
            options.Sortable.Add(nameof(AirportStand.UpdatedAt));
            options.Filterable.Add(nameof(AirportStand.AirportIcao));
            options.CustomFilters.Add("size", (query, value) =>
                string.Equals(value, NoSize, StringComparison.OrdinalIgnoreCase) ? query.Where(stand => stand.Size == null)
                : Enum.TryParse<StandSize>(value, ignoreCase: true, out var size) && Enum.IsDefined(size) ? query.Where(stand => stand.Size == size)
                : null);
            options.SearchFields.Add(stand => stand.Name);
            options.SearchFields.Add(stand => stand.AirportIcao);
            options.SearchFields.Add(stand => stand.Note);

            options.ToList = StandMapper.ToDto;
            options.ToListPage = PageAsync;
            options.ToDetail = StandMapper.ToDto;
            options.ToDetailPage = async (stand, services, cancellationToken) => (await PageAsync([stand], services, cancellationToken)).Single();
            options.Apply = StandMapper.Apply;
            options.BeforeAuthorize = AdoptAsync;
            options.BeforeSave = SaveAsync;
            options.Delete = DeleteAsync;
        });

        var airports = app.MapGroup(AirportsPattern).WithTags("EventStands");

        airports.MapGet(string.Empty, OverviewAsync)
            .WithName("EventsStandAirports")
            .Produces<StandsOverviewDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .RequireAuthorization(EventsPermissions.GatesView);

        airports.MapGet("/{icao}", AirportAsync)
            .WithName("EventsStandAirport")
            .Produces<StandAirportDto>()
            .Produces(StatusCodes.Status404NotFound)
            .RequireAuthorization(EventsPermissions.GatesView);

        airports.MapGet("/{icao}/table", (string icao, StandAccess access, StandLoading loading, ICurrentUser currentUser, LocaleCatalog catalog, HttpContext http) =>
                OnAirportAsync(icao, access, currentUser, catalog, http, async airport =>
                    Results.Ok(await loading.TableAsync(airport.Icao, http.RequestAborted))))
            .WithName("EventsStandTable")
            .Produces<StandTableDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .RequireAuthorization(EventsPermissions.GatesEdit);

        airports.MapPost("/{icao}/table", LoadAsync)
            .WithName("EventsStandTableLoad")
            .Produces<StandLoadResultDto>()
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status409Conflict)
            .RequireAuthorization(EventsPermissions.GatesEdit);

        airports.MapGet("/{icao}/source", (string icao, StandAccess access, StandUpdating updating, ICurrentUser currentUser, LocaleCatalog catalog, HttpContext http) =>
                OnAirportAsync(icao, access, currentUser, catalog, http, async airport =>
                    Results.Ok(await updating.ShowAsync(airport, http.RequestAborted))))
            .WithName("EventsStandSource")
            .Produces<StandUpdateDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .RequireAuthorization(EventsPermissions.GatesEdit);

        airports.MapPost("/{icao}/source", ConfirmAsync)
            .WithName("EventsStandSourceConfirm")
            .Produces<StandUpdateDto>()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status409Conflict)
            .RequireAuthorization(EventsPermissions.GatesEdit);

        return app;
    }

    // ---- the resource ---------------------------------------------------------------------------------------------------------

    private static async Task<IReadOnlyList<AirportStandDto>> PageAsync(
        IReadOnlyList<AirportStand> stands,
        IServiceProvider services,
        CancellationToken cancellationToken)
    {
        var access = services.GetRequiredService<StandAccess>();
        var rows = new List<AirportStandDto>();
        foreach (var stand in stands)
        {
            rows.Add(StandMapper.Row(stand, await access.AllowsAsync(stand, EventsPermissions.GatesEdit)));
        }

        return rows;
    }

    /// <summary>
    /// The FIR of a new stand, the one the core's directory gives its airport, before the permission is asked on it: never the client's to
    /// say. A stand that exists keeps the FIR it was written with, as a position of an event does; an update from the source or a table,
    /// which write every stand of the airport, bring it to the one of now.
    /// </summary>
    private static async Task<IReadOnlyDictionary<string, string[]>?> AdoptAsync(AirportStand stand, CrudSaving saving)
    {
        if (!saving.IsNew)
        {
            return null;
        }

        if (await saving.Services.GetRequiredService<StandAccess>().AirportAsync(stand.AirportIcao, saving.CancellationToken) is not { } airport)
        {
            return EventChildren.Refusal("airportIcao", "events:errors.airportUnknown");
        }

        stand.AirportIcao = airport.Icao;
        stand.Fir = airport.Fir;
        return null;
    }

    /// <summary>A name once in its airport, and the stands not used together with it are others of the same airport.</summary>
    private static async Task<IReadOnlyDictionary<string, string[]>?> SaveAsync(AirportStand stand, CrudSaving saving)
    {
        var names = (await saving.Database.Set<AirportStand>().AsNoTracking()
                .Where(other => other.AirportIcao == stand.AirportIcao && other.Id != stand.Id)
                .Select(other => other.Name)
                .ToListAsync(saving.CancellationToken))
            .ToHashSet(StringComparer.Ordinal);

        var refusals = new Refusals();
        if (names.Contains(stand.Name))
        {
            refusals.Add("name", "events:errors.standTwice");
        }

        names.Add(stand.Name);
        stand.Excludes = StandRules.Named(stand.Excludes, names);
        if (StandRules.Excludes(stand.Name, stand.Excludes, names) is { } refusal)
        {
            refusals.Add("excludes", refusal);
        }

        return refusals.IsEmpty ? null : refusals.Errors;
    }

    /// <summary>A stand deleted goes from the lists of the others of its airport too: a list never names a stand that is not there.</summary>
    private static async Task DeleteAsync(AirportStand stand, IServiceProvider services, CancellationToken cancellationToken)
    {
        var database = services.GetRequiredService<EventsDbContext>();
        var others = await database.Stands
            .Where(other => other.AirportIcao == stand.AirportIcao && other.Id != stand.Id)
            .ToListAsync(cancellationToken);

        foreach (var other in others.Where(other => other.Excludes.Contains(stand.Name, StringComparer.Ordinal)))
        {
            other.Excludes = [.. other.Excludes.Where(name => !string.Equals(name, stand.Name, StringComparison.Ordinal))];
        }

        database.Stands.Remove(stand);
    }

    // ---- the airports ---------------------------------------------------------------------------------------------------------

    /// <summary>
    /// The airports with stands, of those the reader reads: the one handler asked on the FIR of each. Refused to a grant on single events,
    /// which reaches no stand (design of phase 8, §4).
    /// </summary>
    private static async Task<IResult> OverviewAsync(
        EventsDbContext database,
        StandAccess access,
        IStandSource source,
        IAirportDirectory directory,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        if (!currentUser.HasUnscoped(EventsPermissions.GatesView))
        {
            return Problem(StatusCodes.Status403Forbidden, CrudProblems.ForbiddenTitleKey, catalog, currentUser);
        }

        var groups = await database.Stands.AsNoTracking()
            .GroupBy(stand => new { stand.AirportIcao, stand.Fir })
            .Select(group => new
            {
                group.Key.AirportIcao,
                group.Key.Fir,
                Stands = group.Count(),
                WithoutSize = group.Count(stand => stand.Size == null),
            })
            .ToListAsync(http.RequestAborted);

        var readable = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var fir in groups.Select(group => group.Fir ?? string.Empty).Distinct(StringComparer.OrdinalIgnoreCase))
        {
            if (await access.OnFirAsync(fir.Length == 0 ? null : fir, EventsPermissions.GatesView))
            {
                readable.Add(fir);
            }
        }

        var read = groups.Where(group => readable.Contains(group.Fir ?? string.Empty)).GroupBy(group => group.AirportIcao).ToList();
        var known = await directory.FindAsync([.. read.Select(airport => airport.Key)], http.RequestAborted);

        return Results.Ok(new StandsOverviewDto(
            source.HasSource,
            currentUser.HasUnscoped(EventsPermissions.GatesEdit),
            await access.OnSizesAsync(EventsPermissions.GatesView),
            await access.OnSizesAsync(EventsPermissions.GatesEdit),
            [
                .. read
                    .OrderBy(airport => airport.Key, StringComparer.Ordinal)
                    .Select(airport => new StandAirportRowDto(
                        airport.Key,
                        known.GetValueOrDefault(airport.Key)?.Name,
                        airport.Sum(group => group.Stands),
                        airport.Sum(group => group.WithoutSize))),
            ]));
    }

    /// <summary>
    /// One airport, whoever's FIR it is: whether the reader writes its stands is an answer here and not a refusal, so that the page can say
    /// whose they are, or that the network gives the airport no FIR.
    /// </summary>
    private static async Task<IResult> AirportAsync(
        string icao,
        StandAccess access,
        IStandSource source,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http) =>
        await access.AirportAsync(icao, http.RequestAborted) is { } airport
            ? Results.Ok(new StandAirportDto(
                airport.Icao,
                airport.Name,
                airport.Fir,
                source.HasSource,
                await access.OnFirAsync(airport.Fir, EventsPermissions.GatesEdit),
                await access.MayWriteAllAsync(airport, http.RequestAborted),
                (await access.WrittenFirsAsync(airport, http.RequestAborted))
                    .Any(fir => !string.Equals(fir, airport.Fir, StringComparison.OrdinalIgnoreCase))))
            : Problem(StatusCodes.Status404NotFound, "events:errors.airportUnknown", catalog, currentUser);

    /// <summary>The table pasted back. Another write of the same stands in the same moment is a 409, as everywhere (the core's handler).</summary>
    private static Task<IResult> LoadAsync(
        string icao,
        StandLoadRequest request,
        StandAccess access,
        StandLoading loading,
        IValidator<StandLoadRequest> validator,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http) =>
        OnAirportAsync(icao, access, currentUser, catalog, http, async airport =>
        {
            var validation = await validator.ValidateAsync(request, http.RequestAborted);
            if (!validation.IsValid)
            {
                return CrudProblems.Validation(validation, catalog, currentUser.Locale);
            }

            var (result, problems) = await loading.LoadAsync(airport, request, http.RequestAborted);
            return result is null ? CrudProblems.Validation(problems, catalog, currentUser.Locale) : Results.Ok(result);
        });

    /// <summary>The update that was shown, written; a 409 when it is no longer the same one.</summary>
    private static Task<IResult> ConfirmAsync(
        string icao,
        StandUpdateRequest request,
        StandAccess access,
        StandUpdating updating,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http) =>
        OnAirportAsync(icao, access, currentUser, catalog, http, async airport =>
            await updating.ConfirmAsync(airport, request.Fingerprint, http.RequestAborted) is { } written
                ? Results.Ok(written)
                : Problem(StatusCodes.Status409Conflict, "events:errors.standSourceChanged", catalog, currentUser));

    /// <summary>The work on the stands of an airport, when they are the reader's to write: 404 for no airport, 403 for one that is not theirs.</summary>
    private static async Task<IResult> OnAirportAsync(
        string icao,
        StandAccess access,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http,
        Func<AirportDto, Task<IResult>> work)
    {
        if (await access.AirportAsync(icao, http.RequestAborted) is not { } airport)
        {
            return Problem(StatusCodes.Status404NotFound, "events:errors.airportUnknown", catalog, currentUser);
        }

        return await access.MayWriteAllAsync(airport, http.RequestAborted)
            ? await work(airport)
            : Problem(StatusCodes.Status403Forbidden, CrudProblems.ForbiddenTitleKey, catalog, currentUser);
    }

    private static IResult Problem(int status, string titleKey, LocaleCatalog catalog, ICurrentUser currentUser) =>
        Results.Problem(statusCode: status, title: catalog.Resolve(currentUser.Locale, titleKey));
}
