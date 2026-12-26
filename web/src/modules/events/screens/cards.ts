import type { LocalizedString } from '../../../shared/api/bootstrap';
import { intervalText, onSameDay, type MomentFormat } from '../../../shared/i18n/useMoment';
import type { CalendarItem, CalendarKindColour } from '../../../shared/ui';

/**
 * The cards of the events (design M4 §7.1, §7.3, E4) as data: what the block `events.eventList` answers, and the questions
 * `/events` asks of it — narrowed to a kind and an airport, the choices of the two filters, the same events as entries of the
 * calendar. Plain TypeScript beside the components, so that a test reads it without drawing anything.
 */

/** The block's type, as `EventListProvider.BlockType` spells it on the server. */
export const EVENT_LIST_BLOCK = 'events.eventList';

/** The page of an event, where a card, a calendar entry and a line of the search all lead (E3b). */
export function eventHref(slug: string): string {
  return `/events/${slug}`;
}

/** The page of the roster of an event (E12), where its page and the mails of the shifts lead once it is published. */
export function rosterHref(slug: string): string {
  return `${eventHref(slug)}/roster`;
}

/** An airport of an event: its ICAO, and the name the hub knows — none for one it no longer knows. */
export interface EventAirport {
  readonly icao: string;
  readonly name: string | null;
}

/** An airport in one line, as a choice of a filter names it: its code and, when the hub knows it, its name. */
export function airportLabel(airport: EventAirport): string {
  return airport.name === null || airport.name === '' ? airport.icao : `${airport.icao} · ${airport.name}`;
}

/** One event as the block answers it: what fits on a card, the same for whoever is looking. */
export interface EventCard {
  readonly id: number;
  readonly slug: string;
  /** A key of the calendar's kinds: the bootstrap carries its word and its colour. */
  readonly kind: string;
  readonly title: LocalizedString | null;
  readonly summary: LocalizedString | null;
  readonly bannerMediaId: number | null;
  /** Announced, BookingOpen, InProgress or Cancelled: an event the public sees is in one of the four. */
  readonly state: string;
  readonly startsAtUtc: string;
  readonly endsAtUtc: string;
  /** About every airport of the division, as an online day is: it names none of its own. */
  readonly wholeDivision: boolean;
  /** Its own airports, in their order, with their names. */
  readonly airports: readonly EventAirport[];
  /** When its pilots book from; null for an event that takes no booking. */
  readonly bookingOpensAtUtc: string | null;
  /** The slots a pilot may still take, zero when all are taken; null while the number says nothing (8.1, `PublicEvents`). */
  readonly freeSlots: number | null;
  /** Whether it takes availabilities of controllers now, whoever is looking. */
  readonly seeksControllers: boolean;
}

/** What `EventListProvider` answers with; undefined while it is on its way. */
export interface EventListData {
  items?: EventCard[];
}

/** The colour of a state, on a card and on the page: what is open stands out, what is cancelled warns. */
export const STATE_COLOURS: Readonly<Record<string, CalendarKindColour>> = {
  Draft: 'gray',
  Scheduled: 'gray',
  Announced: 'gray',
  BookingOpen: 'blue',
  InProgress: 'green',
  Ended: 'gray',
  Cancelled: 'red',
};

/** What `/events` is narrowed to. Left out, everything. */
export interface CardFilters {
  readonly kind?: string | undefined;
  readonly airport?: string | undefined;
  /** The reader's own events alone, by their ids. */
  readonly only?: ReadonlySet<number> | undefined;
}

/**
 * The cards of one kind, at one airport, among the reader's own. An event names the airports it is at; one of the whole division names none, so it is
 * among the cards only when no airport is chosen.
 */
export function narrowCards(cards: readonly EventCard[], filters: CardFilters): EventCard[] {
  return cards.filter(
    (card) =>
      (filters.kind === undefined || card.kind === filters.kind) &&
      (filters.airport === undefined || card.airports.some((airport) => airport.icao === filters.airport)) &&
      (filters.only === undefined || filters.only.has(card.id)),
  );
}

/**
 * The next event, which `/events` draws large, and the others after it (design 15 §7, phase 8.1): the first card that is not cancelled,
 * in the server's order — the soonest first, so one in progress before what is to come —, and every other card in that same order, the
 * cancelled ones with their state. No next event when nothing is left but cancelled ones.
 */
export function nextEvent(cards: readonly EventCard[]): { next: EventCard | undefined; others: EventCard[] } {
  const next = cards.find((card) => card.state !== 'Cancelled');

  return { next, others: cards.filter((card) => card !== next) };
}

/**
 * The events the reader has a part in (§7, 8.1): a booking, a shift, a registration, from the three lists of their own. The answer of
 * the cards stays the same for everybody, and the browser marks them.
 */
export function myEventIds(...lists: readonly (readonly { readonly eventId: number }[])[]): Set<number> {
  return new Set(lists.flatMap((rows) => rows.map((row) => row.eventId)));
}

/** The kinds the cards are of, once each, in the order the cards come: the choices of the filter of the kinds. */
export function cardKinds(cards: readonly EventCard[]): string[] {
  return [...new Set(cards.map((card) => card.kind))];
}

/** The airports the cards name, once each, in the order of their codes: the choices of the filter of the airports. */
export function cardAirports(cards: readonly EventCard[]): EventAirport[] {
  const byCode = new Map<string, EventAirport>();

  for (const airport of cards.flatMap((card) => card.airports)) {
    if (!byCode.has(airport.icao)) {
      byCode.set(airport.icao, airport);
    }
  }

  return [...byCode.values()].sort((one, other) =>
    one.icao < other.icao ? -1 : one.icao > other.icao ? 1 : 0,
  );
}

/**
 * The cards as entries of the calendar beside them: the same events, each where its page is. A cancelled one is left out, as the
 * division's calendar leaves it out (E3b): its card says it is cancelled, a square of a grid would only say it is on.
 */
export function calendarItems(cards: readonly EventCard[]): CalendarItem[] {
  return cards
    .filter((card) => card.state !== 'Cancelled')
    .map((card) => ({
      id: card.id,
      kind: card.kind,
      ...(card.title === null ? {} : { title: card.title }),
      description: card.summary,
      startsAt: card.startsAtUtc,
      endsAt: card.endsAtUtc,
      allDay: false,
      url: eventHref(card.slug),
    }));
}

/**
 * When an event runs, as the head of its page says it (note 2026-10-11-la-testa-della-pagina-di-un-evento, dalberone's drawing):
 * «21 Nov 2026 · 17:00 – 22:00» in UTC; where the division lives, its times alone when they fall on that same day — «18:00 – 23:00» —,
 * otherwise its own day too. An event over midnight writes both its dates, as the core's `intervalText` does. No zone, no local part.
 */
export function headSpan(
  startsAt: string,
  endsAt: string,
  format: MomentFormat,
  timeZone?: string,
): { utc: string; local: string | null } {
  const utc = compactSpan(startsAt, endsAt, format);
  if (timeZone === undefined) {
    return { utc, local: null };
  }

  const day = oneDay(startsAt, endsAt, format);
  const local =
    day !== null && day === oneDay(startsAt, endsAt, format, timeZone)
      ? `${format(startsAt, { timeZone, date: false })} – ${format(endsAt, { timeZone, date: false })}`
      : compactSpan(startsAt, endsAt, format, timeZone);

  return { utc, local };
}

/**
 * One moment as the head of the page says it — when the bookings open —: with its date in UTC; where the division lives, its time
 * alone when it falls on the same day. No zone, no local part.
 */
export function headMoment(
  at: string,
  format: MomentFormat,
  timeZone?: string,
): { utc: string; local: string | null } {
  const utc = format(at);
  if (timeZone === undefined) {
    return { utc, local: null };
  }

  const sameDay = format(at, { time: false }) === format(at, { timeZone, time: false });
  return { utc, local: format(at, sameDay ? { timeZone, date: false } : { timeZone }) };
}

/** A span within one day as «21 Nov 2026 · 17:00 – 22:00»; one over midnight as the core's `intervalText` writes it. */
function compactSpan(startsAt: string, endsAt: string, format: MomentFormat, timeZone?: string): string {
  const zone = timeZone === undefined ? {} : { timeZone };
  const day = oneDay(startsAt, endsAt, format, timeZone);

  return day === null
    ? intervalText(startsAt, endsAt, format, timeZone)
    : `${day} · ${format(startsAt, { ...zone, date: false })} – ${format(endsAt, { ...zone, date: false })}`;
}

/** The day a span begins and ends on, read in the zone asked (UTC when none); null when it runs over midnight. */
function oneDay(startsAt: string, endsAt: string, format: MomentFormat, timeZone?: string): string | null {
  const zone = timeZone === undefined ? {} : { timeZone };

  return onSameDay(startsAt, endsAt, format, timeZone) ? format(startsAt, { ...zone, time: false }) : null;
}
