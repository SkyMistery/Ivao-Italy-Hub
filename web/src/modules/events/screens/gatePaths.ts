import type { Bootstrap } from '../../../shared/api/bootstrap';
import { readsEvent } from '../permissions';
import type { GatesSearch } from '../schemas';

/** The section of the back office where the gates of the events live for whoever does not read the events (8.4). */
export const GATES_SECTION = '/staff/events/gates';

/** What the page of an airport was narrowed to: carried by the address of a form, which goes back to the same page. */
export type GatesNarrowed = Omit<GatesSearch, 'airport'>;

/**
 * Where the gates of an event at an airport live for this reader: the tab of its page, for whoever reads the event, and its own page
 * otherwise.
 */
export function gatesHome(
  bootstrap: Bootstrap,
  eventId: number,
  airport: string,
  narrowed: GatesNarrowed = {},
): string {
  const at = asked(airport, narrowed);

  return readsEvent(bootstrap, eventId)
    ? `/staff/events/${eventId}?tab=gates&${at}`
    : `${GATES_SECTION}/${eventId}?${at}`;
}

/** The page of the gate of a flight, which is at one airport of the event: a flight between two of them has two. */
export function gateHref(
  eventId: number,
  slotId: number,
  airport: string,
  narrowed: GatesNarrowed = {},
): string {
  return `${GATES_SECTION}/${eventId}/flights/${slotId}?${asked(airport, narrowed)}`;
}

export function closureHref(
  eventId: number,
  closureId: number | 'new',
  airport: string,
  narrowed: GatesNarrowed = {},
): string {
  return `${GATES_SECTION}/${eventId}/closures/${closureId}?${asked(airport, narrowed)}`;
}

function asked(airport: string, { show, stands, standSize }: GatesNarrowed): string {
  return new URLSearchParams(
    Object.entries({ airport, show, stands, standSize }).filter(
      (entry): entry is [string, string] => entry[1] !== undefined,
    ),
  ).toString();
}

/**
 * A query whose error counts only while it has nothing to show: a form somebody is writing in does not go away because reading it again, in
 * the background, failed.
 */
export function unanswered<T>({ data, error }: { data: T | undefined; error: Error | null }) {
  return { data, error: data === undefined ? error : null };
}
