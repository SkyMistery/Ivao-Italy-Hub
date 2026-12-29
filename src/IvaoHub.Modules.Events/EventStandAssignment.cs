using IvaoHub.Core.Division;

namespace IvaoHub.Modules.Events;

/// <summary>Whether the gate given to a flight is the staff's word, or still what the hub proposes.</summary>
public enum StandAssignmentState
{
    /// <summary>What «Propose the gates» wrote (phase 8.6): read in the staff's section alone, and never the gate that counts.</summary>
    Proposed,

    /// <summary>Written or confirmed by the staff.</summary>
    Confirmed,
}

/// <summary>
/// The gate of a flight at one airport of its event (design of phase 8, §3), <c>evt_stand_assignments</c>: a row per slot and per airport,
/// because a flight between two airports of the event has two gates, maybe in two FIRs — and not a column of the slot, which whoever
/// assigns the gates does not write.
/// <para><b>It counts only while it is true</b> (<see cref="Stands.GateInForce"/>): at an airport of the event the flight still touches and,
/// for a private slot, while the booking it was given for is there. Whoever corrects a slot may not hold the gates, and a pilot who
/// withdraws may not delete a row of the staff: what no longer counts is taken away by the next save of the gates.</para>
/// <para>A row of the staff in the care of its event (<see cref="IEventChild"/>), with the FIR of the airport written by the server
/// (<see cref="IHasFir"/>): the staff of a FIR write the gates of their airports alone, and a grant on one event reaches that event's.</para>
/// </summary>
[Audited]
[PermissionArea(EventsPermissions.GatesArea)]
public sealed class EventStandAssignment : IEventChild, IAuditable, IHasResourceScope, IHasFir
{
    public long Id { get; set; }

    public long EventId { get; set; }

    /// <summary>The flight. A slot deleted takes its gates with it.</summary>
    public long SlotId { get; set; }

    /// <summary>The airport the gate is at, upper case: once per slot.</summary>
    public string AirportIcao { get; set; } = string.Empty;

    /// <summary>The FIR of the airport as the core's directory said it when the gate was given; none for an airport the network gives none.</summary>
    public string? Fir { get; set; }

    /// <summary>A private slot only: the booking the gate was given for. Without it the flight is another one, or none.</summary>
    public long? BookingId { get; set; }

    /// <summary>The name of the stand, as text: it may be one the hub does not know, and then the staff's section says so.</summary>
    public string Stand { get; set; } = string.Empty;

    public StandAssignmentState State { get; set; }

    /// <summary>The gate of the sheet its writer read, while a new one is being written: not a column, see <c>GateSaving</c>.</summary>
    public string? SheetRead { get; set; }

    public Department OwnerDepartment { get; set; }

    public int OwnerDepartmentMask { get; set; }

    public DateTime CreatedAt { get; set; }

    public int CreatedBy { get; set; }

    public DateTime UpdatedAt { get; set; }

    public int UpdatedBy { get; set; }

    public DateTime RowVersion { get; set; }

    /// <summary>The event's: a permission granted on one event reaches its gates.</summary>
    public string ResourceScope => Event.ScopeOf(EventId);
}
