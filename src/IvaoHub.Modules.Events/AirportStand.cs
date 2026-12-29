using System.Text.Json;
using IvaoHub.Core.Division;

namespace IvaoHub.Modules.Events;

/// <summary>
/// The size of a stand and of an aircraft: the code letter aerodromes are designed by, which goes by the wingspan (design of phase 8,
/// §2.4). A is under 15 m, B under 24, C under 36, D under 52, E under 65, F under 80. An aircraft fits a stand of its letter and of
/// every later one, so the order of the values is the order of the sizes.
/// </summary>
public enum StandSize
{
    A,
    B,
    C,
    D,
    E,
    F,
}

/// <summary>What a stand is used for.</summary>
public enum StandUse
{
    Airline,
    Cargo,
    GeneralAviation,
    Other,
}

/// <summary>
/// A stand of an airport (design of phase 8, §3), <c>evt_stands</c>: its name and its position, which come from the source of the stands
/// or from the staff, and what the staff know of it — how large an aircraft it takes, what it is for, whose it usually is, which stands
/// are not used together with it.
/// <para>Of the airport and not of an event, so a grant on one event does not reach it. It says its FIR (<see cref="IHasFir"/>), the one
/// the core's directory gives the airport, written by the server and never by the client: with <c>firStaffScope: own</c> the staff of a
/// FIR see and write the stands of their FIR's airports alone, through the one handler, the write guard and the generated list. ⚠️ The
/// network gives no FIR to some airports: a stand there has none, and only who is not held to a FIR writes it.</para>
/// </summary>
[Audited]
[PermissionArea(EventsPermissions.GatesArea)]
public sealed class AirportStand : IOwnedByDepartment, IAuditable, IHasFir
{
    /// <summary>The longest name of a stand: what the stand of a slot holds, since that is where it is written.</summary>
    public const int MaxNameLength = EventSlot.MaxStandLength;

    /// <summary>The longest note of the staff on a stand: a sentence or two.</summary>
    public const int MaxNoteLength = 500;

    /// <summary>The most airlines of a stand: more is a stand of everybody.</summary>
    public const int MaxAirlines = 50;

    /// <summary>The most stands one is not used together with.</summary>
    public const int MaxExcludes = 20;

    private static readonly JsonSerializerOptions ListJson = new(JsonSerializerDefaults.Web);

    public long Id { get; set; }

    /// <summary>The airport, upper case. A stand never moves to another.</summary>
    public string AirportIcao { get; set; } = string.Empty;

    /// <summary>Upper case, once in its airport, and never changed: an update from the source finds a stand by it.</summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>The FIR of the airport as the core's directory says it; none for an airport the network gives no FIR.</summary>
    public string? Fir { get; set; }

    /// <summary>Decimal degrees, north positive: the source's for a stand of the source, the staff's otherwise. With the longitude or not at all.</summary>
    public double? Latitude { get; set; }

    /// <summary>Decimal degrees, east positive.</summary>
    public double? Longitude { get; set; }

    /// <summary>The largest aircraft it takes; none until somebody says it.</summary>
    public StandSize? Size { get; set; }

    public StandUse? Use { get; set; }

    /// <summary>The airlines that usually have it, as a JSON array: the column.</summary>
    public string AirlinesJson { get; set; } = "[]";

    /// <summary>The names of the stands not used together with it, as a JSON array: the column.</summary>
    public string ExcludesJson { get; set; } = "[]";

    /// <summary>The ICAO codes of the airlines that usually have it.</summary>
    public IReadOnlyList<string> Airlines
    {
        get => Read(AirlinesJson);
        set => AirlinesJson = Write(value);
    }

    /// <summary>
    /// The stands of the same airport that are not used together with it. Written on one of the two is enough: whoever reads it reads it
    /// both ways.
    /// </summary>
    public IReadOnlyList<string> Excludes
    {
        get => Read(ExcludesJson);
        set => ExcludesJson = Write(value);
    }

    /// <summary>Closed always, not for one evening.</summary>
    public bool Closed { get; set; }

    /// <summary>What the staff note about it, for the staff.</summary>
    public string? Note { get; set; }

    /// <summary>Whether it comes from the source of the stands: its position is then the source's.</summary>
    public bool FromSource { get; set; }

    /// <summary>Since when the source no longer has it. It stays: somebody may have written its rules.</summary>
    public DateTime? SourceMissingSince { get; set; }

    /// <summary>The base department of the module, written by the interceptor.</summary>
    public Department OwnerDepartment { get; set; }

    public int OwnerDepartmentMask { get; set; }

    public DateTime CreatedAt { get; set; }

    public int CreatedBy { get; set; }

    public DateTime UpdatedAt { get; set; }

    public int UpdatedBy { get; set; }

    public DateTime RowVersion { get; set; }

    private static IReadOnlyList<string> Read(string json) => JsonSerializer.Deserialize<string[]>(json, ListJson) ?? [];

    private static string Write(IReadOnlyList<string>? values) => JsonSerializer.Serialize(values ?? [], ListJson);
}

/// <summary>
/// The size of an aircraft type where the estimate from its wake category is wrong (design of phase 8, §2.4), <c>evt_aircraft_sizes</c>.
/// One row per type, and only for the types that need it (<c>AircraftSizing</c>). It has no FIR, so the staff of a FIR neither write it nor
/// list it: it is the same for every airport.
/// </summary>
[Audited]
[PermissionArea(EventsPermissions.GatesArea)]
public sealed class AircraftSize : IOwnedByDepartment, IAuditable
{
    public long Id { get; set; }

    /// <summary>The ICAO type designator, one of the types the core knows.</summary>
    public string AircraftIcao { get; set; } = string.Empty;

    public StandSize Size { get; set; }

    /// <summary>The base department of the module, written by the interceptor.</summary>
    public Department OwnerDepartment { get; set; }

    public int OwnerDepartmentMask { get; set; }

    public DateTime CreatedAt { get; set; }

    public int CreatedBy { get; set; }

    public DateTime UpdatedAt { get; set; }

    public int UpdatedBy { get; set; }

    public DateTime RowVersion { get; set; }
}
