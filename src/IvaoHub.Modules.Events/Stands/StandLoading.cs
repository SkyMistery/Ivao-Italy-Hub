using FluentValidation;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Ivao;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Staff;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// The columns of the table of the stands of an airport (design of phase 8, §2.4), as its header names them, in any order and any case.
/// Only the name is required: a column the table leaves out is a thing it says nothing about, and what is written there stays.
/// </summary>
public static class StandColumns
{
    public const string Name = "name";
    public const string Size = "size";
    public const string Use = "use";
    public const string Airlines = "airlines";
    public const string Excludes = "excludes";
    public const string Closed = "closed";
    public const string Note = "note";
    public const string Latitude = "latitude";
    public const string Longitude = "longitude";

    public static readonly IReadOnlyList<string> Required = [Name];

    public static readonly IReadOnlyList<string> Optional = [Size, Use, Airlines, Excludes, Closed, Note, Latitude, Longitude];

    /// <summary>In the order the downloaded table has them.</summary>
    public static readonly IReadOnlyList<string> All = [.. Required, .. Optional];
}

/// <summary>
/// The stands of an airport as the table that is downloaded, corrected and pasted back: the columns, and a row of cells per stand. The
/// browser makes a sheet of it, and what the cells say is written and read here alone.
/// </summary>
public sealed record StandTableDto(IReadOnlyList<string> Columns, IReadOnlyList<IReadOnlyList<string>> Rows);

/// <summary>The table, and whether a name the airport does not have is a new stand or a mistake.</summary>
public sealed record StandLoadRequest(string? Text, bool AddNew);

/// <summary>What a table did: the stands it added, the ones it changed, and the ones it left as they were.</summary>
public sealed record StandLoadResultDto(int Added, int Changed, int Unchanged);

/// <summary>The limits of one request; what each row says is the load's to check, row by row.</summary>
public sealed class StandLoadRequestValidator : AbstractValidator<StandLoadRequest>
{
    public StandLoadRequestValidator()
    {
        RuleFor(request => request.Text).NotEmpty().WithMessage("errors.required");
        RuleFor(request => request.Text).MaximumLength(SlotLoadRequestValidator.MaxTextLength).WithMessage("errors.text.tooLong");
    }
}

/// <summary>
/// The table of the stands of an airport, written and read (design of phase 8, §2.4): the way of the slots' sheet (<see cref="PastedTable"/>),
/// all or nothing, every refusal on the row and the column it is about.
/// <para>A row is the stand of its name. A stand the table does not have stays as it is: a table never deletes. The position of a stand of
/// the source is the source's: the table leaves its cells empty, and refuses one that is written.</para>
/// </summary>
public sealed class StandLoading(EventsDbContext database)
{
    private const string Yes = "yes";
    private const string No = "no";

    /// <summary>How each use is written in a cell: words of the table, as its columns are, and not of a language.</summary>
    private static readonly Dictionary<StandUse, string> Uses = new()
    {
        [StandUse.Airline] = "airline",
        [StandUse.Cargo] = "cargo",
        [StandUse.GeneralAviation] = "general_aviation",
        [StandUse.Other] = "other",
    };

    public async Task<StandTableDto> TableAsync(string airportIcao, CancellationToken cancellationToken)
    {
        var stands = await database.Stands.AsNoTracking().Where(stand => stand.AirportIcao == airportIcao).ToListAsync(cancellationToken);

        return new StandTableDto(StandColumns.All, [.. StandValues.InOrder(stands, stand => stand.Name).Select(Cells)]);
    }

    public async Task<(StandLoadResultDto? Result, Refusals Problems)> LoadAsync(
        AirportDto airport,
        StandLoadRequest request,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);
        ArgumentNullException.ThrowIfNull(request);

        var table = PastedTable.Read(request.Text, StandColumns.Required, StandColumns.Optional);
        if (!table.Problems.IsEmpty)
        {
            return (null, table.Problems);
        }

        var problems = new Refusals();
        var stands = await database.Stands.Where(stand => stand.AirportIcao == airport.Icao).ToListAsync(cancellationToken);
        var there = stands.ToDictionary(stand => stand.Name, StringComparer.Ordinal);
        var stored = there.Keys.ToHashSet(StringComparer.Ordinal);

        // Which stand each row is, before what it says: a row may name a stand that another row of the table adds.
        var rows = new List<(PastedRow Row, AirportStand Stand)>();
        var named = new HashSet<string>(StringComparer.Ordinal);
        foreach (var row in table.Rows)
        {
            if (NameOf(row, stored, request.AddNew, problems) is not { } name)
            {
                continue;
            }

            if (!named.Add(name))
            {
                problems.Add(PastedTable.Field(row.Number, StandColumns.Name), "events:errors.standTwiceInTable");
                continue;
            }

            rows.Add((row, there.GetValueOrDefault(name) ?? new AirportStand { AirportIcao = airport.Icao, Name = name }));
        }

        stored.UnionWith(named);
        foreach (var (row, stand) in rows)
        {
            Apply(row, table.Columns, stand, stored, problems);
        }

        if (!problems.IsEmpty)
        {
            // What the rows that could be read changed is not kept: nothing of a refused table is saved, whoever saves next.
            database.ChangeTracker.Clear();
            return (null, problems);
        }

        // The FIR is the server's: every stand of the airport has the one the network gives it now.
        var added = rows.Select(row => row.Stand).Where(stand => stand.Id == 0).ToList();
        foreach (var stand in stands.Concat(added))
        {
            stand.Fir = airport.Fir;
        }

        database.Stands.AddRange(added);
        database.ChangeTracker.DetectChanges();
        var changed = rows.Count(row => row.Stand.Id != 0 && database.Entry(row.Stand).State == EntityState.Modified);
        await database.SaveChangesAsync(cancellationToken);

        return (new StandLoadResultDto(added.Count, changed, rows.Count - added.Count - changed), problems);
    }

    /// <summary>The name of the stand of a row, refused on its cell: one of the airport, or a new one when the table may add some.</summary>
    private static string? NameOf(PastedRow row, IReadOnlySet<string> stored, bool addNew, Refusals problems)
    {
        var name = StandValues.Name(row.Cells[StandColumns.Name]);
        if (StandValues.Known(name, stored) is { } known)
        {
            return known;
        }

        var refusal = name.Length == 0 ? "errors.required"
            : name.Length > AirportStand.MaxNameLength ? "errors.text.tooLong"
            : !StandValues.IsName(name) ? "events:errors.standNameFormat"
            : !addNew ? "events:errors.standNotThere"
            : null;

        if (refusal is null)
        {
            return name;
        }

        problems.Add(PastedTable.Field(row.Number, StandColumns.Name), refusal);
        return null;
    }

    /// <summary>What the cells of a row say, put on its stand; only the columns the table has.</summary>
    private static void Apply(PastedRow row, IReadOnlySet<string> columns, AirportStand stand, IReadOnlySet<string> names, Refusals problems)
    {
        void Refuse(string column, string key) => problems.Add(PastedTable.Field(row.Number, column), key);

        if (columns.Contains(StandColumns.Size))
        {
            var cell = row.Cells[StandColumns.Size].ToUpperInvariant();
            stand.Size = Enum.GetValues<StandSize>().Where(size => size.ToString() == cell).Select(size => (StandSize?)size).FirstOrDefault();
            if (cell.Length > 0 && stand.Size is null)
            {
                Refuse(StandColumns.Size, "events:errors.standSize");
            }
        }

        if (columns.Contains(StandColumns.Use))
        {
            var cell = row.Cells[StandColumns.Use].ToLowerInvariant();
            stand.Use = Uses.Where(use => use.Value == cell).Select(use => (StandUse?)use.Key).FirstOrDefault();
            if (cell.Length > 0 && stand.Use is null)
            {
                Refuse(StandColumns.Use, "events:errors.standUse");
            }
        }

        if (columns.Contains(StandColumns.Airlines))
        {
            stand.Airlines = StandValues.List(row.Cells[StandColumns.Airlines]);
            if (StandRules.Airlines(stand.Airlines) is { } refusal)
            {
                Refuse(StandColumns.Airlines, refusal);
            }
        }

        if (columns.Contains(StandColumns.Excludes))
        {
            stand.Excludes = StandRules.Named(StandValues.List(row.Cells[StandColumns.Excludes]), names);
            if (StandRules.Excludes(stand.Name, stand.Excludes, names) is { } refusal)
            {
                Refuse(StandColumns.Excludes, refusal);
            }
        }

        if (columns.Contains(StandColumns.Closed))
        {
            var cell = row.Cells[StandColumns.Closed].ToLowerInvariant();
            stand.Closed = cell == Yes;
            if (cell is not (Yes or No or ""))
            {
                Refuse(StandColumns.Closed, "events:errors.standClosed");
            }
        }

        if (columns.Contains(StandColumns.Note))
        {
            var cell = row.Cells[StandColumns.Note];
            stand.Note = cell.Length == 0 ? null : cell;
            if (cell.Length > AirportStand.MaxNoteLength)
            {
                Refuse(StandColumns.Note, "errors.text.tooLong");
            }
        }

        ApplyPosition(row, columns, stand, Refuse);
    }

    private static void ApplyPosition(PastedRow row, IReadOnlySet<string> columns, AirportStand stand, Action<string, string> refuse)
    {
        if (!columns.Contains(StandColumns.Latitude) && !columns.Contains(StandColumns.Longitude))
        {
            return;
        }

        var latitude = row.Cells.GetValueOrDefault(StandColumns.Latitude, string.Empty);
        var longitude = row.Cells.GetValueOrDefault(StandColumns.Longitude, string.Empty);

        if (stand.FromSource)
        {
            if (latitude.Length + longitude.Length > 0)
            {
                refuse(latitude.Length > 0 ? StandColumns.Latitude : StandColumns.Longitude, "events:errors.standPositionOfSource");
            }

            return;
        }

        if (latitude.Length == 0 && longitude.Length == 0)
        {
            (stand.Latitude, stand.Longitude) = (null, null);
            return;
        }

        stand.Latitude = Read(StandColumns.Latitude, latitude, isLatitude: true);
        stand.Longitude = Read(StandColumns.Longitude, longitude, isLatitude: false);

        double? Read(string column, string cell, bool isLatitude)
        {
            if (cell.Length == 0)
            {
                refuse(column, "events:errors.standHalfPosition");
                return null;
            }

            var degrees = StandValues.Degrees(cell, isLatitude);
            if (degrees is null)
            {
                refuse(column, "events:errors.standPosition");
            }

            return degrees;
        }
    }

    /// <summary>A stand as a row of the table. The position only of a stand written by hand: the source's is not the table's to say.</summary>
    private static IReadOnlyList<string> Cells(AirportStand stand) =>
    [
        stand.Name,
        stand.Size?.ToString() ?? string.Empty,
        stand.Use is { } use ? Uses[use] : string.Empty,
        string.Join(StandValues.ListSeparator, stand.Airlines),
        string.Join(StandValues.ListSeparator, stand.Excludes),
        stand.Closed ? Yes : string.Empty,
        stand.Note ?? string.Empty,
        !stand.FromSource && stand.Latitude is { } latitude ? StandValues.Degrees(latitude, latitude: true) : string.Empty,
        !stand.FromSource && stand.Longitude is { } longitude ? StandValues.Degrees(longitude, latitude: false) : string.Empty,
    ];
}

/// <summary>What the lists of a stand may hold, the same from its form and from the table: the key of the refusal, or none.</summary>
public static class StandRules
{
    public static string? Airlines(IReadOnlyList<string> airlines)
    {
        ArgumentNullException.ThrowIfNull(airlines);

        return !airlines.All(StandValues.IsAirline) ? "events:errors.standAirlines"
            : airlines.Count > AirportStand.MaxAirlines ? "events:errors.standAirlinesTooMany"
            : null;
    }

    /// <summary>The stands a list names, as the airport calls them (<see cref="StandValues.Known"/>); a name it does not have stays as written.</summary>
    public static IReadOnlyList<string> Named(IReadOnlyList<string> excludes, IReadOnlySet<string> names)
    {
        ArgumentNullException.ThrowIfNull(excludes);

        return [.. excludes.Select(name => StandValues.Known(name, names) ?? name).Distinct(StringComparer.Ordinal)];
    }

    /// <summary>The stands not used together with one are other stands of its airport.</summary>
    public static string? Excludes(string name, IReadOnlyList<string> excludes, IReadOnlySet<string> names)
    {
        ArgumentNullException.ThrowIfNull(excludes);
        ArgumentNullException.ThrowIfNull(names);

        return excludes.Contains(name, StringComparer.Ordinal) ? "events:errors.standExcludesItself"
            : !excludes.All(names.Contains) ? "events:errors.standExcludesUnknown"
            : excludes.Count > AirportStand.MaxExcludes ? "events:errors.standExcludesTooMany"
            : null;
    }
}
