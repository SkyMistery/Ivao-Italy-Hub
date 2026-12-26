import { describe, expect, test } from 'vitest';

import { intervalText } from '../../../shared/i18n/useMoment';

import {
  airportLabel,
  calendarItems,
  cardAirports,
  cardKinds,
  eventHref,
  headMoment,
  headSpan,
  myEventIds,
  narrowCards,
  nextEvent,
  type EventCard,
} from './cards';

/**
 * What `/events` asks of the cards the block answers (E4): narrowed to a kind and an airport — an event of the whole division names
 * none —, the choices of the two filters out of what the cards hold, named as the page names an airport, the same events as entries
 * of the calendar without the cancelled ones, and when an event runs as one line.
 */

const first = { icao: 'XEA1', name: 'First Field' };
const second = { icao: 'XEA2', name: 'Second Field' };
const unknown = { icao: 'XEA3', name: null };

function card(id: number, overrides: Partial<EventCard> = {}): EventCard {
  return {
    id,
    slug: `evt-test-card-${id}`,
    kind: 'rfo',
    title: { en: `Event ${id}`, it: `Evento ${id}` },
    summary: { en: 'A summary', it: 'Un riassunto' },
    bannerMediaId: null,
    state: 'Announced',
    startsAtUtc: '2026-11-21T17:00:00.000Z',
    endsAtUtc: '2026-11-21T22:00:00.000Z',
    wholeDivision: false,
    airports: [first],
    bookingOpensAtUtc: null,
    freeSlots: null,
    seeksControllers: false,
    ...overrides,
  };
}

const rome = card(1, { airports: [second, first] });
const milan = card(2, { kind: 'rfe', airports: [unknown] });
const everywhere = card(3, { kind: 'online-day', wholeDivision: true, airports: [] });
const cancelled = card(4, { state: 'Cancelled', airports: [second] });

describe('the cards of /events', () => {
  test('narrowed to a kind, to an airport, to both, and to nothing chosen', () => {
    const cards = [rome, milan, everywhere, cancelled];

    expect(narrowCards(cards, {})).toEqual(cards);
    expect(narrowCards(cards, { kind: 'rfo' })).toEqual([rome, cancelled]);
    expect(narrowCards(cards, { airport: 'XEA2' })).toEqual([rome, cancelled]);
    expect(narrowCards(cards, { kind: 'rfe', airport: 'XEA2' })).toEqual([]);
  });

  test('narrowed to the events the reader has a part in, with the other filters', () => {
    const cards = [rome, milan, everywhere, cancelled];
    const only = myEventIds([{ eventId: 1 }, { eventId: 1 }], [], [{ eventId: 2 }, { eventId: 99 }]);

    expect([...only]).toEqual([1, 2, 99]);
    expect(narrowCards(cards, { only })).toEqual([rome, milan]);
    expect(narrowCards(cards, { only, kind: 'rfe' })).toEqual([milan]);
    // None of the reader's is none, not every one.
    expect(narrowCards(cards, { only: new Set() })).toEqual([]);
  });

  test('the next one is the first that is not cancelled, and the others keep their order', () => {
    expect(nextEvent([cancelled, rome, milan])).toEqual({ next: rome, others: [cancelled, milan] });
    // One in progress comes first in the server's order, and is the next one.
    const running = card(5, { state: 'InProgress' });
    expect(nextEvent([running, rome])).toEqual({ next: running, others: [rome] });
    // Nothing left but cancelled ones: no event is drawn large.
    expect(nextEvent([cancelled])).toEqual({ next: undefined, others: [cancelled] });
    expect(nextEvent([])).toEqual({ next: undefined, others: [] });
  });

  test('an event of the whole division names no airport, so it is among the cards only when none is chosen', () => {
    expect(narrowCards([everywhere], { airport: 'XEA1' })).toEqual([]);
    expect(narrowCards([everywhere], { kind: 'online-day' })).toEqual([everywhere]);
  });

  test('the filters offer what the cards hold: the kinds in their order, the airports once each by their codes', () => {
    const cards = [milan, rome, everywhere, cancelled];

    expect(cardKinds(cards)).toEqual(['rfe', 'rfo', 'online-day']);
    expect(cardAirports(cards)).toEqual([first, second, unknown]);
  });

  test('an airport is named by its code and, when the hub knows it, by its name', () => {
    expect(airportLabel(first)).toBe('XEA1 · First Field');
    expect(airportLabel(unknown)).toBe('XEA3');
    expect(airportLabel({ icao: 'XEA4', name: '' })).toBe('XEA4');
  });

  test('in the calendar the same events lead to their pages, and a cancelled one is left out', () => {
    const items = calendarItems([rome, cancelled]);

    expect(items).toEqual([
      {
        id: 1,
        kind: 'rfo',
        title: rome.title,
        description: rome.summary,
        startsAt: rome.startsAtUtc,
        endsAt: rome.endsAtUtc,
        allDay: false,
        url: eventHref(rome.slug),
      },
    ]);
    expect(eventHref('evt-test-card-1')).toBe('/events/evt-test-card-1');
  });
});

describe('when an event runs', () => {
  // A stand-in for `useMoment`: the date and the time apart, so that what is left out can be seen.
  const format = (value: unknown, options: { timeZone?: string; time?: boolean; date?: boolean } = {}) => {
    const moment = new Date(value as string);
    const shifted = options.timeZone === 'Europe/Rome' ? new Date(moment.getTime() + 3600_000) : moment;
    const iso = shifted.toISOString();

    return [options.date === false ? '' : iso.slice(0, 10), options.time === false ? '' : iso.slice(11, 16)]
      .filter((part) => part !== '')
      .join(' ');
  };

  test('an evening is one date and two times', () => {
    expect(intervalText('2026-11-21T17:00:00Z', '2026-11-21T22:00:00Z', format)).toBe(
      '2026-11-21 17:00 – 22:00',
    );
  });

  test('an event over midnight writes the date of its end too, and the days are read in the zone asked', () => {
    expect(intervalText('2026-11-21T20:00:00Z', '2026-11-22T02:00:00Z', format)).toBe(
      '2026-11-21 20:00 – 2026-11-22 02:00',
    );
    expect(intervalText('2026-11-21T21:00:00Z', '2026-11-21T22:30:00Z', format, 'Europe/Rome')).toBe(
      '2026-11-21 22:00 – 23:30',
    );
    expect(intervalText('2026-11-21T22:30:00Z', '2026-11-21T23:30:00Z', format, 'Europe/Rome')).toBe(
      '2026-11-21 23:30 – 2026-11-22 00:30',
    );
  });

  describe('as the head of its page says it (E8b)', () => {
    test('an evening is its day once, then its times; where the division lives, the times alone', () => {
      expect(headSpan('2026-11-21T17:00:00Z', '2026-11-21T21:00:00Z', format, 'Europe/Rome')).toEqual({
        utc: '2026-11-21 · 17:00 – 21:00',
        local: '18:00 – 22:00',
      });
    });

    test('a local time on another day says its day; an event over midnight both its dates', () => {
      expect(headSpan('2026-11-21T21:00:00Z', '2026-11-21T23:30:00Z', format, 'Europe/Rome')).toEqual({
        utc: '2026-11-21 · 21:00 – 23:30',
        local: '2026-11-21 22:00 – 2026-11-22 00:30',
      });
      expect(headSpan('2026-11-21T23:00:00Z', '2026-11-22T01:00:00Z', format, 'Europe/Rome')).toEqual({
        utc: '2026-11-21 23:00 – 2026-11-22 01:00',
        local: '2026-11-22 · 00:00 – 02:00',
      });
    });

    test('without the zone of the division, UTC alone', () => {
      expect(headSpan('2026-11-21T17:00:00Z', '2026-11-21T21:00:00Z', format)).toEqual({
        utc: '2026-11-21 · 17:00 – 21:00',
        local: null,
      });
    });

    test('the moment the bookings open, with its date in UTC and its time alone where it is the same day', () => {
      expect(headMoment('2026-11-14T18:00:00Z', format, 'Europe/Rome')).toEqual({
        utc: '2026-11-14 18:00',
        local: '19:00',
      });
      expect(headMoment('2026-11-14T23:30:00Z', format, 'Europe/Rome')).toEqual({
        utc: '2026-11-14 23:30',
        local: '2026-11-15 00:30',
      });
      expect(headMoment('2026-11-14T18:00:00Z', format)).toEqual({ utc: '2026-11-14 18:00', local: null });
    });
  });
});
