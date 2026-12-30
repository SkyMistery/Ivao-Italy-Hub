import type { Bootstrap } from '../../shared/api/bootstrap';

/**
 * The permissions of the events the screens ask about, spelled as `EventsPermissions` spells them on the server
 * (design M4 §6.1).
 */
export const EVENTS_VIEW = 'Events.View';
export const EVENTS_EDIT = 'Events.Edit';
export const EVENTS_DELETE = 'Events.Delete';
export const EVENTS_MANAGE_SETTINGS = 'Events.ManageSettings';

/** The routes of an event, which the flight operations write (§1.4, E4). */
export const EVENT_ROUTES_VIEW = 'EventRoutes.View';
export const EVENT_ROUTES_EDIT = 'EventRoutes.Edit';

/** The slots and the bookings of an event (§1.5, E5): who reads them with whoever booked, who loads and corrects them. */
export const EVENT_BOOKINGS_VIEW = 'EventBookings.View';
export const EVENT_BOOKINGS_EDIT = 'EventBookings.Edit';

/**
 * The ATC of an event (§4.1, E11a): who reads its positions and who is available on them, who opens them — the ATC operations and the
 * staff of the FIRs, each on the FIR the server says.
 */
export const EVENT_ATC_VIEW = 'EventAtc.View';
export const EVENT_ATC_EDIT = 'EventAtc.Edit';

/** The reports of support of the members who took part (§5.3, E14a): read by the events' staff, validated by the members' department. */
export const EVENT_REPORTS_VIEW = 'EventReports.View';

/**
 * The stands of the airports and the sizes of the aircraft (8.3), and the gates of the events with slots (8.4): read and written by the events department at every airport and by the staff
 * of a FIR at the airports of theirs — which, the server says.
 */
export const EVENT_GATES_VIEW = 'EventGates.View';
export const EVENT_GATES_EDIT = 'EventGates.Edit';

/**
 * Whether the reader reads this event, as far as the bootstrap can say it: the permission without a row scope, or granted on this event. A
 * grant on another event is not one, and its holder is not sent to a page that refuses them. The scope is the server's `Event.ScopeOf`.
 */
export function readsEvent(bootstrap: Bootstrap, eventId: number): boolean {
  return bootstrap.permissions.some(
    ({ name, resourceScope }) =>
      name === EVENTS_VIEW && (resourceScope ?? `events:event:${eventId}`) === `events:event:${eventId}`,
  );
}
