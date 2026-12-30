using IvaoHub.Core.Auth.Permissions;

namespace IvaoHub.Modules.Events;

/// <summary>
/// The permissions of the events (design M4 §6.1, note 2026-09-29-chi-lavora-sugli-eventi): six areas, because every piece of
/// the work that another department does is a row of its own, with an area of its own. All of them are held on a department —
/// the base department of the module, which every event has — and who holds them is <c>division.json → positionGrants</c>
/// (§6.2), never this file.
/// <para>Three are denied to whoever a row is about, the super administrator included: nobody confirms their own no-show nor
/// approves handing over their own shift (<see cref="AtcEdit"/>), nobody takes their own booking not flown out of their record nor
/// decides on their own booking, registration or seat (<see cref="BookingsEdit"/>, E13b; note 2026-10-16-i-no-show-i-registri-e-i-limiti,
/// reading 6) — taking their own away they do as a member, by withdrawing —, and nobody validates their own report of support
/// (<see cref="ReportsEdit"/>).</para>
/// </summary>
public static class EventsPermissions
{
    /// <summary>The event itself, its airports and their capacity, its rules of award, the questions of an event in person.</summary>
    public const string Area = "Events";

    /// <summary>The routes of an event, which the flight operations write (§1.4).</summary>
    public const string RoutesArea = "EventRoutes";

    /// <summary>The slots and the bookings, and the registrations and activities of an event in person.</summary>
    public const string BookingsArea = "EventBookings";

    /// <summary>The ATC: the positions to open, the availability of the controllers, the shifts.</summary>
    public const string AtcArea = "EventAtc";

    /// <summary>The reports of support of the members who took part.</summary>
    public const string ReportsArea = "EventReports";

    /// <summary>
    /// The stands of the airports, and who gets which at an event (design of phase 8, §4): an area of its own, because whoever assigns the
    /// gates does not write the slots nor read who booked them. Its rows say their FIR, so the staff of a FIR hold it on their airports.
    /// </summary>
    public const string GatesArea = "EventGates";

    /// <summary>The events in the back office, drafts and past ones included, and their statistics.</summary>
    public const string View = "Events.View";

    /// <summary>Creating, changing, publishing and cancelling an event; its airports, their capacity, its rules of award.</summary>
    public const string Edit = "Events.Edit";

    /// <summary>
    /// Deleting an event nobody took part in yet. Only the coordinator and the assistant of the base department hold it, and no
    /// grant of a department that collaborates gives it: that is all "whoever collaborates does not delete" takes (§6.3).
    /// </summary>
    public const string Delete = "Events.Delete";

    public const string ManageSettings = "Events.ManageSettings";

    public const string RoutesView = "EventRoutes.View";

    public const string RoutesEdit = "EventRoutes.Edit";

    /// <summary>Slots, bookings, registrations and activities with the VIDs in them; the export the gate manager reads.</summary>
    public const string BookingsView = "EventBookings.View";

    /// <summary>
    /// Slots, the import, the generator, the activities; taking a booking or a registration away, and a booking not flown out of its pilot's
    /// record: never on a row about the one who holds it.
    /// </summary>
    public const string BookingsEdit = "EventBookings.Edit";

    /// <summary>Positions, availability, the roster and the register of reliability.</summary>
    public const string AtcView = "EventAtc.View";

    /// <summary>Positions, correcting the roster, confirming or excusing a no-show: never on a row about the one who holds it.</summary>
    public const string AtcEdit = "EventAtc.Edit";

    public const string ReportsView = "EventReports.View";

    /// <summary>Validating a report of support: never one's own.</summary>
    public const string ReportsEdit = "EventReports.Edit";

    /// <summary>
    /// The stands of the airports with their rules, the sizes of the aircraft, and the gates of the events with slots — the flights, never who
    /// booked them, which is <see cref="BookingsView"/>.
    /// </summary>
    public const string GatesView = "EventGates.View";

    /// <summary>
    /// Writing the stands and their rules, by hand, from a table or from their source; the sizes of the aircraft; the gates of the flights of
    /// an event and the stands closed for it.
    /// </summary>
    public const string GatesEdit = "EventGates.Edit";

    public static readonly IReadOnlyList<PermissionDescriptor> All =
    [
        new(View, IsGlobal: false),
        new(Edit, IsGlobal: false),
        new(Delete, IsGlobal: false),
        new(ManageSettings, IsGlobal: false),
        new(RoutesView, IsGlobal: false),
        new(RoutesEdit, IsGlobal: false),
        new(BookingsView, IsGlobal: false),
        new(BookingsEdit, IsGlobal: false, DeniedToStakeholder: true),
        new(AtcView, IsGlobal: false),
        new(AtcEdit, IsGlobal: false, DeniedToStakeholder: true),
        new(ReportsView, IsGlobal: false),
        new(ReportsEdit, IsGlobal: false, DeniedToStakeholder: true),
        new(GatesView, IsGlobal: false),
        new(GatesEdit, IsGlobal: false),
    ];
}
