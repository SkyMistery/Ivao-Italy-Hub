using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using IvaoHub.Core.Airspace;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Services;
using IvaoHub.Modules.Events.Data;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>Why something the source says gave no stand: the source's own reasons, and the two of the hub's names.</summary>
public enum StandLeftOutReason
{
    NotAStand,
    NoName,
    OtherAirport,
    BadPosition,
    RepeatedName,

    /// <summary>The name is longer than the hub keeps one (<see cref="AirportStand.MaxNameLength"/>).</summary>
    NameTooLong,

    /// <summary>The name has a sign the hub does not keep in one (<see cref="StandValues.IsName"/>).</summary>
    NameNotUsable,
}

/// <summary>
/// Something of the source that gave no stand: what it says, and why. The number is its line, none when the line was read and its name is
/// what the hub cannot keep.
/// </summary>
public sealed record StandLeftOutDto(int? Line, string Text, StandLeftOutReason Reason);

/// <summary>A stand the source has somewhere else: how far, in metres; none for one that had no position.</summary>
public sealed record StandMovedDto(string Name, int? Metres);

/// <summary>
/// What an update of the stands of an airport from their source would change (design of phase 8, §2.3): the stands that are new, the ones
/// written by hand that the source has too, the ones it has again, the ones that moved, the ones it no longer has — they stay, marked —,
/// and the lines left out. <c>Fingerprint</c> is what the confirmation sends back: none when there is nothing to confirm.
/// </summary>
public sealed record StandUpdateDto(
    StandSourceOutcome Outcome,
    string? Fingerprint,
    IReadOnlyList<string> Added,
    IReadOnlyList<string> Recognised,
    IReadOnlyList<string> Returned,
    IReadOnlyList<StandMovedDto> Moved,
    IReadOnlyList<string> Gone,
    int Unchanged,
    int AlreadyGone,
    int FirChanged,
    IReadOnlyList<StandLeftOutDto> LeftOut);

/// <summary>«Confirm»: the update that was shown, by its fingerprint.</summary>
public sealed record StandUpdateRequest(string? Fingerprint);

/// <summary>
/// The update of the stands of one airport, worked out from the stands there and the answer of the source: a pure function, the same to
/// show it and to write it.
/// </summary>
public sealed class StandUpdatePlan
{
    /// <summary>What a line left out shows of itself: enough to find it in the source, never a file of one line.</summary>
    private const int MaxShownText = 120;

    private readonly Dictionary<string, SourceStand> _source;

    private StandUpdatePlan(StandSourceOutcome outcome, Dictionary<string, SourceStand> source, IReadOnlyList<StandLeftOutDto> leftOut)
    {
        Outcome = outcome;
        _source = source;
        LeftOut = leftOut;
    }

    public StandSourceOutcome Outcome { get; }

    public IReadOnlyList<StandLeftOutDto> LeftOut { get; }

    public IReadOnlyList<string> Added { get; private init; } = [];

    /// <summary>Written by hand, and the source has them too: they become the source's, with its position.</summary>
    public IReadOnlyList<string> Recognised { get; private init; } = [];

    /// <summary>Gone from the source at an update before this one, and there again.</summary>
    public IReadOnlyList<string> Returned { get; private init; } = [];

    public IReadOnlyList<StandMovedDto> Moved { get; private init; } = [];

    public IReadOnlyList<string> Gone { get; private init; } = [];

    public int Unchanged { get; private init; }

    public int AlreadyGone { get; private init; }

    /// <summary>How many stands are written with another FIR than the airport's of now.</summary>
    public int FirChanged { get; private init; }

    /// <summary>
    /// Whether there is something to write. ⚠️ Never when the source gave no stand at all: a file whose every line was left out would
    /// mark every stand of the airport as gone, and it is the file that is wrong.
    /// </summary>
    public bool HasChanges =>
        _source.Count > 0 && Added.Count + Recognised.Count + Returned.Count + Moved.Count + Gone.Count + FirChanged > 0;

    public static StandUpdatePlan Of(string? fir, IReadOnlyCollection<AirportStand> stands, StandSourceAnswer answer)
    {
        ArgumentNullException.ThrowIfNull(stands);
        ArgumentNullException.ThrowIfNull(answer);

        var leftOut = answer.LeftOut.Select(line => new StandLeftOutDto(line.Number, Shown(line.Text), ReasonOf(line.Problem))).ToList();
        var source = new Dictionary<string, SourceStand>(StringComparer.Ordinal);
        foreach (var stand in answer.Stands)
        {
            var name = StandValues.Name(stand.Name);
            if (name.Length > AirportStand.MaxNameLength)
            {
                leftOut.Add(new StandLeftOutDto(null, Shown(name), StandLeftOutReason.NameTooLong));
            }
            else if (!StandValues.IsName(name))
            {
                leftOut.Add(new StandLeftOutDto(null, Shown(name), StandLeftOutReason.NameNotUsable));
            }
            else if (!source.TryAdd(name, stand with { Name = name, Latitude = StandValues.Rounded(stand.Latitude), Longitude = StandValues.Rounded(stand.Longitude) }))
            {
                leftOut.Add(new StandLeftOutDto(null, Shown(name), StandLeftOutReason.RepeatedName));
            }
        }

        if (source.Count == 0)
        {
            return new StandUpdatePlan(answer.Outcome, source, leftOut);
        }

        var there = stands.ToDictionary(stand => stand.Name, StringComparer.Ordinal);
        var both = StandValues.InOrder(stands.Where(stand => source.ContainsKey(stand.Name)), stand => stand.Name).ToList();
        var known = both.Where(stand => stand.FromSource && stand.SourceMissingSince is null).ToList();
        var moved = known.Where(stand => !IsAt(stand, source[stand.Name])).ToList();
        var absent = stands.Where(stand => stand.FromSource && !source.ContainsKey(stand.Name)).ToList();

        return new StandUpdatePlan(answer.Outcome, source, leftOut)
        {
            Added = [.. StandValues.InOrder(source.Keys.Where(name => !there.ContainsKey(name)), name => name)],
            Recognised = [.. both.Where(stand => !stand.FromSource).Select(stand => stand.Name)],
            Returned = [.. both.Where(stand => stand is { FromSource: true, SourceMissingSince: not null }).Select(stand => stand.Name)],
            Moved = [.. moved.Select(stand => new StandMovedDto(stand.Name, Metres(stand, source[stand.Name])))],
            Gone = [.. StandValues.InOrder(absent.Where(stand => stand.SourceMissingSince is null), stand => stand.Name).Select(stand => stand.Name)],
            Unchanged = known.Count - moved.Count,
            AlreadyGone = absent.Count(stand => stand.SourceMissingSince is not null),
            FirChanged = stands.Count(stand => !string.Equals(stand.Fir, fir, StringComparison.OrdinalIgnoreCase)),
        };
    }

    /// <summary>
    /// What this update writes, in one word: the same stands and the same source give the same one. The confirmation sends back the one it
    /// was shown, so nobody confirms an update they did not see.
    /// </summary>
    public string Fingerprint()
    {
        var text = new StringBuilder();
        foreach (var (group, names) in new (string, IEnumerable<string>)[]
        {
            ("added", Added),
            ("recognised", Recognised),
            ("returned", Returned),
            ("moved", Moved.Select(stand => stand.Name)),
        })
        {
            text.Append(group).Append('\n');
            foreach (var name in names)
            {
                text.Append(CultureInfo.InvariantCulture, $"{name}\t{_source[name].Latitude:F6}\t{_source[name].Longitude:F6}\n");
            }
        }

        text.Append("gone\n").AppendJoin('\n', Gone);
        text.Append(CultureInfo.InvariantCulture, $"\nfir\t{FirChanged}");

        return Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(text.ToString())));
    }

    /// <summary>
    /// Writes the update on the stands of the airport, and gives the new ones: the position and the marks of the source, and the FIR the
    /// server keeps. Nothing the staff wrote — the size, the use, the airlines, the incompatible stands, closed, the note.
    /// </summary>
    public IReadOnlyList<AirportStand> Write(string airportIcao, string? fir, IReadOnlyCollection<AirportStand> stands, DateTime now)
    {
        ArgumentNullException.ThrowIfNull(stands);

        foreach (var stand in stands)
        {
            stand.Fir = fir;
            if (_source.TryGetValue(stand.Name, out var said))
            {
                Mark(stand, said);
            }
            else if (stand.FromSource)
            {
                stand.SourceMissingSince ??= now;
            }
        }

        return
        [
            .. Added.Select(name =>
            {
                var stand = new AirportStand { AirportIcao = airportIcao, Name = name, Fir = fir };
                Mark(stand, _source[name]);
                return stand;
            }),
        ];
    }

    public StandUpdateDto ToDto() => new(
        Outcome,
        HasChanges ? Fingerprint() : null,
        Added,
        Recognised,
        Returned,
        Moved,
        Gone,
        Unchanged,
        AlreadyGone,
        FirChanged,
        LeftOut);

    private static void Mark(AirportStand stand, SourceStand said)
    {
        stand.Latitude = said.Latitude;
        stand.Longitude = said.Longitude;
        stand.FromSource = true;
        stand.SourceMissingSince = null;
    }

    /// <summary>Whether a stand is where the source says, to what the hub keeps of a coordinate.</summary>
    private static bool IsAt(AirportStand stand, SourceStand said) =>
        stand.Latitude is { } latitude && stand.Longitude is { } longitude
        && StandValues.Rounded(latitude).Equals(said.Latitude) && StandValues.Rounded(longitude).Equals(said.Longitude);

    private static int? Metres(AirportStand stand, SourceStand said) =>
        stand.Latitude is { } latitude && stand.Longitude is { } longitude
            ? (int)Math.Round(GreatCircle.DistanceNm(new GeoPoint(latitude, longitude), new GeoPoint(said.Latitude, said.Longitude)) * 1852)
            : null;

    private static string Shown(string text) => text.Length <= MaxShownText ? text : $"{text[..MaxShownText]}…";

    private static StandLeftOutReason ReasonOf(StandLineProblem problem) => problem switch
    {
        StandLineProblem.NoName => StandLeftOutReason.NoName,
        StandLineProblem.OtherAirport => StandLeftOutReason.OtherAirport,
        StandLineProblem.BadPosition => StandLeftOutReason.BadPosition,
        StandLineProblem.RepeatedName => StandLeftOutReason.RepeatedName,
        _ => StandLeftOutReason.NotAStand,
    };
}

/// <summary>
/// «Update from the source» (design of phase 8, §2.3): read when somebody asks, shown first, written when they confirm. The confirmation
/// asks the source again and writes only what was shown: a source or a stand that changed in between is said, and nothing is written.
/// </summary>
public sealed class StandUpdating(EventsDbContext database, IStandSource source, IClock clock)
{
    public async Task<StandUpdateDto> ShowAsync(AirportDto airport, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        var answer = await source.GetAsync(airport.Icao, cancellationToken);
        var stands = await database.Stands.AsNoTracking().Where(stand => stand.AirportIcao == airport.Icao).ToListAsync(cancellationToken);

        return StandUpdatePlan.Of(airport.Fir, stands, answer).ToDto();
    }

    /// <summary>What was written, or none when it is no longer the update of <paramref name="fingerprint"/>.</summary>
    public async Task<StandUpdateDto?> ConfirmAsync(AirportDto airport, string? fingerprint, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        // The source first: nothing of the database is held while it answers.
        var answer = await source.GetAsync(airport.Icao, cancellationToken);
        var stands = await database.Stands.Where(stand => stand.AirportIcao == airport.Icao).ToListAsync(cancellationToken);
        var plan = StandUpdatePlan.Of(airport.Fir, stands, answer);

        if (!plan.HasChanges || !string.Equals(plan.Fingerprint(), fingerprint, StringComparison.Ordinal))
        {
            return null;
        }

        var written = plan.ToDto();
        database.Stands.AddRange(plan.Write(airport.Icao, airport.Fir, stands, clock.UtcNow));
        await database.SaveChangesAsync(cancellationToken);

        return written;
    }
}
