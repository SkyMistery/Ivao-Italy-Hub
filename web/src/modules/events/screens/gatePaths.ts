import { holdsPermissionAnywhere, type Bootstrap } from '../../../shared/api/bootstrap';
import { EVENTS_VIEW } from '../permissions';

/** The section of the back office where the gates of the events live for whoever does not read the events (8.4). */
export const GATES_SECTION = '/staff/events/gates';

/**
 * Where the gates of an event at an airport live for this reader: the tab of its page, for whoever reads the event, and its own page
 * otherwise.
 */
export function gatesHome(bootstrap: Bootstrap, eventId: number, airport: string): string {
  const at = `airport=${encodeURIComponent(airport)}`;

  return holdsPermissionAnywhere(bootstrap, EVENTS_VIEW)
    ? `/staff/events/${eventId}?tab=gates&${at}`
    : `${GATES_SECTION}/${eventId}?${at}`;
}

/** The page of the gate of a flight, which is at one airport of the event: a flight between two of them has two. */
export function gateHref(eventId: number, slotId: number, airport: string): string {
  return `${GATES_SECTION}/${eventId}/flights/${slotId}?airport=${encodeURIComponent(airport)}`;
}

export function closureHref(eventId: number, closureId: number | 'new', airport: string): string {
  return `${GATES_SECTION}/${eventId}/closures/${closureId}?airport=${encodeURIComponent(airport)}`;
}
