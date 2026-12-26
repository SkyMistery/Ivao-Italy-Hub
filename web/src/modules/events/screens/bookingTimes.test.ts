import { describe, expect, test } from 'vitest';

import {
  bookingStage,
  bookingsOpen,
  countdown,
  dayIn,
  onTheEventsDay,
  slotOpen,
  untilStart,
} from './bookingTimes';

/**
 * The moments of the bookings of an event (E6b): how long until they open, to the second; when they are open and a slot can still
 * be booked; and the event's day where the division lives, when its page shows who is online at its airports.
 */

const at = (instant: string) => Date.parse(instant);

describe('the countdown to the opening of the bookings', () => {
  test('days, then hours, minutes and seconds', () => {
    expect(countdown(at('2099-11-20T10:00:00Z'), at('2099-11-22T13:04:05Z'))).toEqual({
      days: 2,
      time: '03:04:05',
    });
    expect(countdown(at('2099-11-20T10:00:00Z'), at('2099-11-20T10:00:59.900Z'))).toEqual({
      days: 0,
      time: '00:00:59',
    });
  });

  test('nothing once the moment has come', () => {
    expect(countdown(at('2099-11-20T10:00:00Z'), at('2099-11-20T10:00:00Z'))).toBeNull();
    expect(countdown(at('2099-11-20T10:00:00Z'), at('2099-11-20T09:00:00Z'))).toBeNull();
  });
});

describe('what can be booked', () => {
  const event = { bookingOpensAtUtc: '2099-11-20T18:00:00Z', cancelledAt: null };

  test('from the opening of the bookings, never on a cancelled event nor on one without slots', () => {
    expect(bookingsOpen(event, at('2099-11-20T17:59:59Z'))).toBe(false);
    expect(bookingsOpen(event, at('2099-11-20T18:00:00Z'))).toBe(true);
    expect(bookingsOpen({ ...event, cancelledAt: '2099-11-19T09:00:00Z' }, at('2099-11-21T10:00:00Z'))).toBe(
      false,
    );
    expect(bookingsOpen({ bookingOpensAtUtc: null, cancelledAt: null }, at('2099-11-21T10:00:00Z'))).toBe(
      false,
    );
  });

  test('a slot until its off block, which is already closed', () => {
    const slot = { offBlockUtc: '2099-11-21T18:00:00Z' };
    expect(slotOpen(slot, at('2099-11-21T17:59:59Z'))).toBe(true);
    expect(slotOpen(slot, at('2099-11-21T18:00:00Z'))).toBe(false);
  });
});

describe('what the head of the page says of the bookings (E8b)', () => {
  const event = {
    bookingOpensAtUtc: '2099-11-20T18:00:00Z',
    cancelledAt: null,
    endsAtUtc: '2099-11-21T22:00:00Z',
  };

  test('from when until they open, then open until the event is over', () => {
    expect(bookingStage(event, at('2099-11-20T17:59:59Z'))).toBe('opens');
    expect(bookingStage(event, at('2099-11-20T18:00:00Z'))).toBe('open');
    expect(bookingStage(event, at('2099-11-21T21:59:59Z'))).toBe('open');
    expect(bookingStage(event, at('2099-11-21T22:00:00Z'))).toBe('closed');
  });

  test('closed on a cancelled event, even before the opening; nothing on an event that takes no booking', () => {
    expect(bookingStage({ ...event, cancelledAt: '2099-11-19T09:00:00Z' }, at('2099-11-19T10:00:00Z'))).toBe(
      'closed',
    );
    expect(bookingStage({ ...event, bookingOpensAtUtc: null }, at('2099-11-21T10:00:00Z'))).toBe('none');
  });
});

describe('how far the start of an event is, as the head of the list says it (8.1)', () => {
  const starts = '2099-11-21T18:00:00Z';
  const until = (now: string, zone = 'Europe/Rome') => untilStart(starts, new Date(now), zone);

  test('in so many days, tomorrow, today, and running from its first instant', () => {
    expect(until('2099-11-15T09:00:00Z')).toEqual({ when: 'days', days: 6 });
    expect(until('2099-11-19T23:30:00Z', 'UTC')).toEqual({ when: 'days', days: 2 });
    expect(until('2099-11-20T09:00:00Z')).toEqual({ when: 'tomorrow', days: 1 });
    expect(until('2099-11-21T17:59:59Z')).toEqual({ when: 'today', days: 0 });
    expect(until(starts)).toEqual({ when: 'running', days: 0 });
  });

  test("the days are the division's: past its midnight tomorrow is today", () => {
    expect(until('2099-11-20T23:30:00Z')).toEqual({ when: 'today', days: 0 });
    expect(until('2099-11-20T23:30:00Z', 'UTC')).toEqual({ when: 'tomorrow', days: 1 });
  });

  test('a day of twenty-three hours counts as one', () => {
    // The clocks of the zone go forward on 29 March 2099.
    expect(untilStart('2099-03-30T18:00:00Z', new Date('2099-03-28T20:00:00Z'), 'Europe/Rome')).toEqual({
      when: 'days',
      days: 2,
    });
  });
});

describe("the event's day, where the division lives", () => {
  test('the day of an instant in a zone', () => {
    expect(dayIn(new Date('2099-11-21T23:30:00Z'), 'UTC')).toBe('2099-11-21');
    expect(dayIn(new Date('2099-11-21T23:30:00Z'), 'Europe/Rome')).toBe('2099-11-22');
  });

  test('an evening is its day, from midnight to midnight', () => {
    const starts = '2099-11-21T18:00:00Z';
    const ends = '2099-11-21T22:00:00Z';

    expect(onTheEventsDay(starts, ends, new Date('2099-11-20T22:59:00Z'), 'Europe/Rome')).toBe(false);
    expect(onTheEventsDay(starts, ends, new Date('2099-11-20T23:00:00Z'), 'Europe/Rome')).toBe(true);
    expect(onTheEventsDay(starts, ends, new Date('2099-11-21T22:30:00Z'), 'Europe/Rome')).toBe(true);
    expect(onTheEventsDay(starts, ends, new Date('2099-11-21T23:00:00Z'), 'Europe/Rome')).toBe(false);
  });

  test('a night across midnight is two days, and an event that ends at midnight ends on the day before', () => {
    expect(
      onTheEventsDay('2099-11-21T21:00:00Z', '2099-11-22T02:00:00Z', new Date('2099-11-22T12:00:00Z'), 'UTC'),
    ).toBe(true);
    expect(
      onTheEventsDay('2099-11-21T20:00:00Z', '2099-11-22T00:00:00Z', new Date('2099-11-22T00:30:00Z'), 'UTC'),
    ).toBe(false);
  });
});
