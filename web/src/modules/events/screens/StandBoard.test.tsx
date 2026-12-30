import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RouterProvider, createMemoryHistory, createRootRoute, createRouter } from '@tanstack/react-router';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, test, vi } from 'vitest';

import { createTestI18n } from '../../../test/harness';
import type { EventStandClosureDto, GateFlightDto, GateStandDto, GateWarningDto } from '../api';
import englishEvents from '../locales/en/events.json';
import italianEvents from '../locales/it/events.json';

import { StandBoard, type StandBoardFilters } from './StandBoard';
import { layoutBoard, type BoardData, type BoardStay } from './standBoardLayout';

/**
 * The board of the stands (8.5): where the blocks go — an evening past midnight, two and three flights on one stand, a stay of a few minutes,
 * a closure with no end — and what each says without its colour. Its data is written here as the server sends it; the flights, the stands and
 * the airports are invented.
 */

const day = (hour: string, date = 16) => `2099-01-${date}T${hour}:00Z`;
const event = { startsAtUtc: day('18:00'), endsAtUtc: day('22:00') };

let slots = 0;

function flight(gate: string | null, from: string, to: string, extra: Partial<GateFlightDto> = {}) {
  slots += 1;
  return {
    slotId: slots,
    bookingId: null,
    assignmentId: null,
    kind: 'Public',
    callsign: `XEG${slots}`,
    flightNumber: null,
    isArrival: true,
    atUtc: from,
    otherIcao: 'XXZ1',
    aircraftTypes: ['XE1J'],
    size: 'C',
    sizeEstimated: false,
    booked: true,
    gate,
    stand: gate,
    origin: gate === null ? null : 'Confirmed',
    sheetGate: null,
    occupiesFromUtc: from,
    occupiesToUtc: to,
    stay: null,
    warnings: [],
    rowVersion: null,
    editable: true,
    ...extra,
  } satisfies GateFlightDto;
}

const stand = (name: string, extra: Partial<GateStandDto> = {}): GateStandDto => ({
  name,
  size: 'C',
  use: null,
  closed: false,
  ...extra,
});

const closure = (extra: Partial<EventStandClosureDto>): EventStandClosureDto => ({
  id: 4,
  eventId: 7,
  ownerDepartment: 'ED',
  airportIcao: 'XXA1',
  fir: 'XXAA',
  stand: 'B1',
  fromUtc: null,
  toUtc: null,
  note: null,
  updatedAt: day('09:00'),
  rowVersion: day('09:00'),
  editable: true,
  ...extra,
});

const board = (data: Partial<BoardData>): BoardData => ({
  flights: [],
  stands: [stand('B1'), stand('B2')],
  closures: [],
  ...data,
});

const HOUR = 3_600_000;
const ms = (moment: string) => new Date(moment).getTime();

describe('the board', () => {
  test('covers the event in whole hours, and whatever holds a stand outside it', () => {
    const still = layoutBoard(board({}), { startsAtUtc: day('18:20'), endsAtUtc: day('21:40') });
    expect([still.from, still.to]).toEqual([ms(day('18:00')), ms(day('22:00'))]);
    expect(still.hours).toHaveLength(4);

    const around = layoutBoard(
      board({
        flights: [flight('B1', day('16:45'), day('17:30')), flight('B2', day('23:50'), day('00:20', 17))],
      }),
      event,
    );
    expect([around.from, around.to]).toEqual([ms(day('16:00')), ms(day('01:00', 17))]);
    expect(around.hours).toHaveLength(9);
  });

  test('of an event of more than a day goes on over the days', () => {
    const { from, to, hours } = layoutBoard(board({}), {
      startsAtUtc: day('10:00'),
      endsAtUtc: day('16:00', 18),
    });
    expect((to - from) / HOUR).toBe(54);
    expect(hours).toHaveLength(54);
  });

  test('gives a line each to the flights that share a stand, and the first one free to the next', () => {
    const [one, two, three, later] = [
      flight('B1', day('18:00'), day('19:00')),
      flight('B1', day('18:15'), day('18:50')),
      flight('B1', day('18:30'), day('19:30')),
      flight('B1', day('19:00'), day('19:45')),
    ];
    const [row, other] = layoutBoard(board({ flights: [one, two, three, later] }), event).rows;

    expect(row!.items.map((item) => item.lane)).toEqual([0, 1, 2, 0]);
    expect(row!.lanes).toBe(3);
    expect(other!.lanes).toBe(1);
  });

  test('counts a stay of a few minutes as wide as it is drawn, so that the next is never under it', () => {
    const short = flight('B1', day('18:00'), day('18:05'));
    const next = flight('B1', day('18:20'), day('19:00'));
    const [row] = layoutBoard(board({ flights: [short, next] }), event).rows;

    // Its hours stay its own: only the line says that it takes more room.
    expect(row!.items[0]).toMatchObject({ from: ms(day('18:00')), to: ms(day('18:05')), lane: 0 });
    expect(row!.items[1]).toMatchObject({ lane: 1 });
  });

  test('draws an arrival and its departure as one stay on one stand, and as two on two', () => {
    const arrival = flight('B1', day('18:00'), day('19:30'));
    const departure = flight('B1', day('18:00'), day('19:30'), { isArrival: false, atUtc: day('19:30') });
    const linked = (one: GateFlightDto, other: GateFlightDto): GateFlightDto => ({
      ...one,
      stay: { slotId: other.slotId, callsign: other.callsign, atUtc: other.atUtc, samePilot: true },
    });
    const flights = [linked(departure, arrival), linked(arrival, departure)];

    const [row] = layoutBoard(board({ flights }), event).rows;
    expect(row!.items).toHaveLength(1);
    expect((row!.items[0] as BoardStay).flights.map((half) => half.slotId)).toEqual([
      arrival.slotId,
      departure.slotId,
    ]);

    const apart = layoutBoard(board({ flights: [{ ...flights[0]!, stand: 'B2' }, flights[1]!] }), event).rows;
    expect(apart.map((each) => each.items.length)).toEqual([1, 1]);
  });

  test('cuts a closure at its own hours, and leaves out one of other hours', () => {
    const closures = [
      closure({ id: 1 }),
      closure({ id: 2, stand: 'B2', fromUtc: day('20:00'), toUtc: day('19:00', 17) }),
      closure({ id: 3, stand: 'B2', fromUtc: day('10:00'), toUtc: day('12:00') }),
    ];
    const { rows, from, to } = layoutBoard(board({ closures }), event);

    expect(rows[0]!.items).toMatchObject([{ from, to }]);
    expect(rows[1]!.items).toMatchObject([{ from: ms(day('20:00')), to }]);
  });

  test('has room for the word of a closure that starts in its last minutes', () => {
    const last = closure({ fromUtc: day('21:50'), toUtc: day('22:00') });
    const { to, rows } = layoutBoard(board({ closures: [last] }), event);

    expect(to).toBe(ms(day('23:00')));
    expect(rows[0]!.items).toMatchObject([{ from: ms(day('21:50')), to: ms(day('22:00')) }]);
    // One of after the event does not make the board longer.
    const after = closure({ fromUtc: day('22:30'), toUtc: null });
    expect(layoutBoard(board({ closures: [after] }), event).to).toBe(ms(day('22:00')));
  });

  test('puts a gate on the stand it means, however the sheet writes it', () => {
    const [one, other] = [flight('b1', day('18:00'), day('18:30')), flight('B1', day('18:10'), day('18:40'))];
    const { rows } = layoutBoard(board({ flights: [{ ...one, stand: 'B1' }, other] }), event);

    expect(rows.map((row) => [row.name, row.lanes, row.items.length])).toEqual([
      ['B1', 2, 2],
      ['B2', 1, 0],
    ]);
  });

  test('puts a gate that is none of the stands after them, and keeps the flights without one apart', () => {
    const lost = flight('TBD', day('18:00'), day('18:30'));
    const none = flight(null, day('19:00'), day('19:30'));
    const layout = layoutBoard(board({ flights: [lost, none] }), event);

    expect(layout.rows.map((row) => [row.name, row.stand === null])).toEqual([
      ['B1', false],
      ['B2', false],
      ['TBD', true],
    ]);
    expect(layout.withoutGate).toEqual([none]);
  });
});

async function draw(
  data: BoardData,
  {
    filters = { stands: undefined, standSize: undefined },
    language = 'en',
    hours = event,
  }: { filters?: StandBoardFilters; language?: 'en' | 'it'; hours?: typeof event } = {},
) {
  const i18n = createTestI18n();
  i18n.addResourceBundle('en', 'events', englishEvents);
  i18n.addResourceBundle('it', 'events', italianEvents);
  await i18n.changeLanguage(language);
  const onFilter = vi.fn();
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => (
        <StandBoard
          icao="XXA1"
          data={data}
          event={hours}
          filters={filters}
          onFilter={onFilter}
          flightHref={(slotId) => `/gate/${slotId}`}
          closureHref={(closureId) => `/closure/${closureId}`}
        />
      ),
    }),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  render(
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>,
  );
  await screen.findByRole('region', { name: /XXA1/ });
  return onFilter;
}

describe('a block', () => {
  const warning: GateWarningDto = {
    kind: 'SameStand',
    callsign: 'XEG901',
    stand: 'B1',
    fromUtc: day('18:15'),
    toUtc: day('18:50'),
    estimated: false,
  };

  test.each([
    ['en', ['Confirmed', 'Proposed', 'Table', 'Warning', 'Closed']],
    ['it', ['Confermato', 'Proposto', 'Tabella', 'Avviso', 'Chiuso']],
  ] as const)('says its state with a sign and a word in %s', async (language, words) => {
    const flights = [
      flight('B1', day('18:00'), day('18:30'), { callsign: 'XEG101' }),
      flight('B1', day('19:00'), day('19:30'), { callsign: 'XEG102', origin: 'Proposed' }),
      flight('B1', day('20:00'), day('20:30'), { callsign: 'XEG103', origin: 'Sheet' }),
      flight('B1', day('21:00'), day('21:30'), { callsign: 'XEG104', warnings: [warning] }),
    ];
    await draw(board({ flights, closures: [closure({ stand: 'B2' })] }), { language });

    const links = within(screen.getByRole('region')).getAllByRole('link');
    expect(links).toHaveLength(words.length);
    links.forEach((link, index) => {
      expect(link).toHaveTextContent(words[index]!);
      expect(link.querySelector('svg')).not.toBeNull();
      expect(link.getAttribute('aria-label')).not.toMatch(/gates\.|\{\{|undefined|null/);
    });
  });

  test('is a link to its gate, and tells whoever cannot see it everything it stands for', async () => {
    const proposed = flight('B1', day('18:00'), day('18:30'), {
      callsign: 'XEG101',
      origin: 'Proposed',
      warnings: [warning],
    });
    await draw(board({ flights: [proposed] }));

    const link = screen.getByRole('link', { name: /^XEG101/ });
    expect(link).toHaveAttribute('href', `/gate/${proposed.slotId}`);
    expect(link).toHaveAccessibleName(
      'XEG101 · B1 18:00 – 18:30 UTC · Proposed · From XXZ1 · XE1J · C · XEG901 is on B1 too (18:15 – 18:50)',
    );
    // The one it has a conflict with is what it shows first; that it is a proposal is still said.
    expect(link).toHaveTextContent('Warning');
  });

  test('past midnight says its days', async () => {
    await draw(board({ flights: [flight('B1', day('23:50'), day('00:20', 17), { callsign: 'XEG101' })] }), {
      hours: { startsAtUtc: day('20:00'), endsAtUtc: day('02:00', 17) },
    });

    expect(screen.getByRole('link', { name: /XEG101/ })).toHaveAccessibleName(
      /B1 16\/01\/2099 23:50 – 17\/01\/2099 00:20 UTC/,
    );
    expect(screen.getByText('17/01/2099')).toBeInTheDocument();
  });

  test('of a stand closed leads to its closure, and a stand closed for good says so by its name', async () => {
    await draw(
      board({ stands: [stand('B1'), stand('B2', { closed: true })], closures: [closure({ note: 'works' })] }),
    );

    const link = screen.getByRole('link', { name: 'B1 closed · The whole event · works' });
    expect(link).toHaveAttribute('href', '/closure/4');
    expect(screen.getByText('B2').closest('li')).toHaveTextContent('Closed');
  });
});

test('a flight without a gate is under the board, with its hour', async () => {
  const none = flight(null, day('19:00'), day('19:30'), { callsign: 'XEG101' });
  await draw(board({ flights: [none] }));

  const link = within(screen.getByRole('region', { name: '1 flight without a gate' })).getByRole('link');
  expect(link).toHaveAccessibleName('XEG101 · 19:00 UTC · From XXZ1 · XE1J · C');
  expect(link).toHaveAttribute('href', `/gate/${none.slotId}`);
});

describe('the stands', () => {
  const data = board({
    stands: [stand('B1'), stand('B2', { size: 'E' }), stand('B3', { size: null })],
    flights: [flight('B1', day('18:00'), day('18:30')), flight('TBD', day('18:00'), day('18:30'))],
  });
  const names = () =>
    within(screen.getAllByRole('region')[0]!)
      .getAllByRole('listitem')
      .map((row) => row.querySelector('strong')!.textContent);

  test.each([
    [{ stands: undefined, standSize: undefined }, ['B1', 'B2', 'B3', 'TBD']],
    [{ stands: 'used', standSize: undefined }, ['B1', 'TBD']],
    [{ stands: undefined, standSize: 'E' }, ['B2']],
    [{ stands: undefined, standSize: 'none' }, ['B3']],
  ] as const)('are narrowed by %o', async (filters, shown) => {
    await draw(data, { filters });
    expect(names()).toEqual(shown);
  });

  test('are chosen from the two filters, which are the page’s to keep', async () => {
    const onFilter = await draw(data);
    const user = userEvent.setup();

    await user.click(screen.getByLabelText('Stands'));
    await user.click(await screen.findByRole('option', { name: 'Only the ones in use (2)' }));
    expect(onFilter).toHaveBeenLastCalledWith({ stands: 'used' });

    await user.click(screen.getByLabelText('Size of the stand'));
    await user.click(await screen.findByRole('option', { name: 'Size not written' }));
    expect(onFilter).toHaveBeenLastCalledWith({ standSize: 'none' });
  });
});
