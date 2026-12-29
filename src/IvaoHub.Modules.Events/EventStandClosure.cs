using IvaoHub.Core.Division;

namespace IvaoHub.Modules.Events;

/// <summary>
/// A stand closed for an event, or for some of its hours (design of phase 8, §3), <c>evt_stand_closures</c>. Of that evening: «Duplicate»
/// does not copy it. A stand closed for good is <see cref="AirportStand.Closed"/>.
/// <para>In the care of its event, with the FIR of the airport, as the gates are (<see cref="EventStandAssignment"/>).</para>
/// </summary>
[Audited]
[PermissionArea(EventsPermissions.GatesArea)]
public sealed class EventStandClosure : IEventChild, IAuditable, IHasResourceScope, IHasFir
{
    /// <summary>The longest note of the staff: a sentence or two.</summary>
    public const int MaxNoteLength = 500;

    public long Id { get; set; }

    public long EventId { get; set; }

    /// <summary>The airport, upper case. A closure never moves to another.</summary>
    public string AirportIcao { get; set; } = string.Empty;

    /// <summary>The FIR of the airport as the core's directory said it when the closure was written.</summary>
    public string? Fir { get; set; }

    /// <summary>A stand of the airport, by its name.</summary>
    public string Stand { get; set; } = string.Empty;

    /// <summary>From when; empty, from the first flight.</summary>
    public DateTime? FromUtc { get; set; }

    /// <summary>Until when; empty, to the last flight.</summary>
    public DateTime? ToUtc { get; set; }

    /// <summary>Why, for the staff.</summary>
    public string? Note { get; set; }

    public Department OwnerDepartment { get; set; }

    public int OwnerDepartmentMask { get; set; }

    public DateTime CreatedAt { get; set; }

    public int CreatedBy { get; set; }

    public DateTime UpdatedAt { get; set; }

    public int UpdatedBy { get; set; }

    public DateTime RowVersion { get; set; }

    /// <summary>The event's: a permission granted on one event reaches its closures.</summary>
    public string ResourceScope => Event.ScopeOf(EventId);
}
