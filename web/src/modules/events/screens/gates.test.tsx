import { QueryClient } from '@tanstack/react-query';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  type RouteComponent,
} from '@tanstack/react-router';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { HubProviders } from '../../../app/Providers';
import { ApiError } from '../../../shared/api/problem';
import type { Bootstrap } from '../../../shared/api/bootstrap';
import { formatMoment } from '../../../shared/i18n/useMoment';
import { createTestI18n } from '../../../test/harness';
import type {
  EventStandClosureDto,
  GateAirportDto,
  GateChoiceDto,
  GateEventDto,
  GateFlightDto,
  GateWarningDto,
} from '../api';
import englishEvents from '../locales/en/events.json';
import italianEvents from '../locales/it/events.json';

import { ClosureForm, GateForm } from './gateForms';
import { atcHome } from './atcPaths';
import { gatesHome } from './gatePaths';
import { closureHours, gateLines, offerText, warningText } from './gateWords';
import { GateEventPage } from './gates';
import { SlotForm } from './slots';

/**
 * The gates of an event in the back office (8.4): every warning and every stay in the words of both languages, an estimate said to be one;
 * what the reader may write is the server's answer; the form names the booking its gate was chosen for, and says when the flight is gone. The
 * airports, the flights and the stands are invented.
 */

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }));

vi.mock('../../../shared/api/client', async () => ({
  ...(await vi.importActual<Record<string, unknown>>('../../../shared/api/client')),
  api: { GET: api.get, POST: api.post, PUT: api.put },
}));

const bootstrap = {
  permissions: [],
  division: {
    code: 'XX',
    name: { en: 'IVAO Example' },
    locales: ['en'],
    defaultLocale: 'en',
    timezone: 'UTC',
  },
} as unknown as Bootstrap;

const airport: GateAirportDto = {
  icao: 'XXA1',
  name: 'Test one',
  fir: 'XXAA',
  flights: 2,
  withoutGate: 1,
  withWarnings: 1,
  stands: 3,
  canEdit: true,
};

const event: GateEventDto = {
  id: 7,
  slug: 'test-evening',
  title: { en: 'Test evening' },
  state: 'BookingOpen',
  startsAtUtc: '2099-01-16T17:00:00Z',
  endsAtUtc: '2099-01-16T22:00:00Z',
  flights: 2,
  withoutGate: 1,
  withWarnings: 1,
  airports: [airport, { ...airport, icao: 'XXA2', name: null, flights: 0, withoutGate: 0, withWarnings: 0 }],
};

const flight: GateFlightDto = {
  slotId: 21,
  bookingId: null,
  assignmentId: null,
  kind: 'Public',
  callsign: 'TST101',
  flightNumber: null,
  isArrival: true,
  atUtc: '2099-01-16T18:00:00Z',
  otherIcao: 'XXZ1',
  aircraftTypes: ['XE1J', 'XE1W'],
  size: 'E',
  sizeEstimated: true,
  booked: true,
  gate: 'B1',
  stand: 'B1',
  origin: 'Sheet',
  sheetGate: 'B1',
  occupiesFromUtc: '2099-01-16T18:00:00Z',
  occupiesToUtc: '2099-01-16T19:30:00Z',
  stay: { slotId: 22, callsign: 'TST102', atUtc: '2099-01-16T19:30:00Z', samePilot: true },
  warnings: [
    {
      kind: 'SameStand',
      callsign: 'TST901',
      stand: 'B1',
      fromUtc: '2099-01-16T17:30:00Z',
      toUtc: '2099-01-16T18:15:00Z',
      estimated: false,
    },
  ],
  rowVersion: null,
  editable: true,
};

const bare: GateFlightDto = {
  ...flight,
  slotId: 23,
  callsign: 'TST103',
  isArrival: false,
  aircraftTypes: ['XE1X'],
  size: null,
  sizeEstimated: false,
  booked: false,
  gate: null,
  stand: null,
  origin: null,
  sheetGate: null,
  stay: null,
  warnings: [],
};

const closure: EventStandClosureDto = {
  id: 4,
  eventId: 7,
  ownerDepartment: 'ED',
  airportIcao: 'XXA1',
  fir: 'XXAA',
  stand: 'B2',
  fromUtc: null,
  toUtc: null,
  note: 'works',
  updatedAt: '2027-01-10T09:00:00Z',
  rowVersion: '2027-01-10T09:00:00Z',
  editable: true,
};

const page = (...items: unknown[]) => ({ items, page: 1, pageSize: 25, total: items.length });

const HEAD = '/api/events/gates/events/{id}';
const BOARD = '/api/events/gates/events/{id}/airports/{icao}';
const CHOICE = '/api/events/gates/events/{id}/airports/{icao}/flights/{slotId}';
const CLOSURES = '/api/events/gates/closures';

const board = {
  airport,
  flights: [flight, bare],
  stands: [
    { name: 'B1', size: 'E', use: null, closed: false },
    { name: 'B2', size: null, use: null, closed: false },
  ],
  closures: [closure],
};

const choice: GateChoiceDto = {
  airport,
  flight,
  offers: [
    { stand: 'B3', size: 'E', warnings: [] },
    { stand: 'B1', size: 'E', warnings: flight.warnings },
  ],
};

afterEach(() => {
  api.get.mockReset();
  api.post.mockReset();
  api.put.mockReset();
});

async function open(
  path: string,
  pattern: string,
  component: RouteComponent,
  answers: Readonly<Record<string, unknown>>,
) {
  api.get.mockImplementation((route: string) => {
    const answer = answers[route] ?? page();
    return answer instanceof Error
      ? Promise.reject(answer)
      : Promise.resolve({ data: answer, response: new Response(null) });
  });

  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const root = createRootRouteWithContext<{ queryClient: QueryClient }>()();
  const staff = createRoute({ getParentRoute: () => root, id: '_staff', beforeLoad: () => ({ bootstrap }) });
  const router = createRouter({
    routeTree: root.addChildren([
      staff.addChildren([createRoute({ getParentRoute: () => staff, path: pattern, component })]),
    ]),
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient },
  });
  const i18n = createTestI18n();
  i18n.addResourceBundle('en', 'events', englishEvents);

  render(
    <HubProviders queryClient={queryClient} i18n={i18n}>
      <RouterProvider router={router} />
    </HubProviders>,
  );

  await act(() => router.load());
  return router;
}

const gates = (path = '/staff/events/gates/7') =>
  open(path, '/staff/events/gates/$id', GateEventPage, {
    [HEAD]: event,
    [BOARD]: board,
    [CLOSURES]: page(closure),
  });

describe('the words', () => {
  const warnings: GateWarningDto[] = [
    { ...flight.warnings[0]! },
    { ...flight.warnings[0]!, kind: 'IncompatibleStand', stand: 'B9' },
    { kind: 'AircraftTooLarge', aircraftIcao: 'XE1W', aircraftSize: 'E', standSize: 'C', estimated: true },
    { kind: 'AircraftTooLarge', aircraftIcao: 'XE1W', aircraftSize: 'E', standSize: 'C', estimated: false },
    { kind: 'StandClosed', stand: 'B1', estimated: false },
    { kind: 'StandClosedThen', stand: 'B1', fromUtc: '2099-01-16T18:00:00Z', toUtc: null, estimated: false },
    { kind: 'StandUnknown', stand: 'TBD', estimated: false },
  ];

  test.each([
    ['en', englishEvents],
    ['it', italianEvents],
  ])('of every warning are there in %s, with no hole and no comma', async (language, words) => {
    const i18n = createTestI18n();
    i18n.addResourceBundle(language, 'events', words);
    await i18n.changeLanguage(language);
    const moment = (value: unknown, options?: object) => formatMoment(language, value, options);

    const said = warnings.map((warning) => warningText(warning, i18n.t, moment));
    expect(new Set(said).size).toBe(warnings.length);
    for (const sentence of said) {
      expect(sentence).not.toMatch(/gates\.|\{\{|,|undefined|null/);
    }

    expect(said[0]).toContain('TST901');
    expect(said[0]).toContain('17:30 – 18:15');
    expect(said[2]).not.toBe(said[3]);

    // A closure of one evening says its hours, and one past midnight its days too, or it would end before it starts.
    const closed = (fromUtc: string | null, toUtc: string | null) =>
      warningText({ kind: 'StandClosedThen', fromUtc, toUtc, estimated: false }, i18n.t, moment);
    expect(closed('2099-01-16T18:00:00Z', '2099-01-16T21:00:00Z')).not.toContain('2099');
    expect(closed('2099-01-16T20:00:00Z', '2099-01-17T19:00:00Z')).toMatch(
      /16\/01\/2099 20:00.*17\/01\/2099 19:00/,
    );
    expect(closed(null, '2099-01-17T19:00:00Z')).toContain('17/01/2099 19:00');
    expect(closed(null, null)).not.toMatch(/gates\.|\d/);
  });

  test('say the same pilot, the estimate, and what nobody knows', () => {
    const i18n = createTestI18n();
    i18n.addResourceBundle('en', 'events', englishEvents);
    const moment = (value: unknown, options?: object) => formatMoment('en', value, options);

    const lines = gateLines(flight, i18n.t, moment, event.startsAtUtc);
    expect(lines.at).toBe('18:00');
    const past = { ...flight, atUtc: '2099-01-17T00:10:00Z' };
    expect(gateLines(past, i18n.t, moment, event.startsAtUtc).at).toBe('17/01/2099 00:10');
    expect(lines.stays).toBe('Leaves as TST102 at 19:30 · same pilot');
    expect(lines.aircraft).toBe('XE1J / XE1W · E (estimated)');
    expect(
      gateLines({ ...flight, stay: { ...flight.stay!, samePilot: false } }, i18n.t, moment, event.startsAtUtc)
        .stays,
    ).toBe('Leaves as TST102 at 19:30');

    const other = gateLines({ ...bare, callsign: null }, i18n.t, moment, event.startsAtUtc);
    expect([other.flight, other.aircraft, other.stays, other.pilot]).toEqual([
      'No callsign',
      'XE1X · unknown',
      '',
      'Free',
    ]);

    expect(offerText(choice.offers[0]!, i18n.t, moment)).toBe('B3 · size E');
    expect(offerText(choice.offers[1]!, i18n.t, moment)).toMatch(/^B1 · size E · ⚠ TST901/);
    expect(closureHours(closure, i18n.t, moment)).toBe('The whole event');
  });
});

test('whoever reads the event has its gates in the tab of its page, and whoever does not on their own', () => {
  const holding = (resourceScope: string | null) =>
    ({ permissions: [{ name: 'Events.View', resourceScope }] }) as unknown as Bootstrap;
  const reader = holding(null);
  expect(gatesHome(bootstrap, 7, 'XXA1')).toBe('/staff/events/gates/7?airport=XXA1');
  expect(gatesHome(reader, 7, 'XXA1')).toBe('/staff/events/7?tab=gates&airport=XXA1');

  // Granted on one event: that one's page, and never another's, which would refuse them.
  const ofOne = holding('events:event:7');
  expect(gatesHome(ofOne, 7, 'XXA1')).toBe('/staff/events/7?tab=gates&airport=XXA1');
  expect(gatesHome(ofOne, 8, 'XXA1')).toBe('/staff/events/gates/8?airport=XXA1');
  expect(atcHome(ofOne, 7)).toBe('/staff/events/7?tab=atc');
  expect(atcHome(ofOne, 8)).toBe('/staff/events/atc/8');
});

describe('the gates of an airport', () => {
  test('are its flights with their gate and their warnings, and the stands closed for the evening', async () => {
    await gates();

    const row = (await screen.findByText('TST101')).closest('tr')!;
    expect(within(row).getByRole('cell', { name: '⚠\u00a0B1' })).toBeVisible();
    expect(row).toHaveTextContent('TST901 is on B1 too (17:30 – 18:15)');
    expect(within(row).getByRole('link', { name: 'Change' })).toHaveAttribute(
      'href',
      '/staff/events/gates/7/flights/21?airport=XXA1',
    );
    expect(
      within(screen.getByText('TST103').closest('tr')!).getByRole('link', { name: 'Give a gate' }),
    ).toBeVisible();
    expect(await screen.findByText('The whole event')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Close a stand' })).toBeVisible();
  });

  test('are narrowed by the address, to the ones without a gate', async () => {
    await gates('/staff/events/gates/7?show=withoutGate');

    expect(await screen.findByText('TST103')).toBeVisible();
    expect(screen.queryByText('TST101')).toBeNull();
  });

  test('are read and not written where the server says so, and why', async () => {
    const theirs = { ...airport, canEdit: false };
    await open('/staff/events/gates/7', '/staff/events/gates/$id', GateEventPage, {
      [HEAD]: { ...event, airports: [theirs] },
      [BOARD]: { ...board, flights: [{ ...flight, editable: false }] },
      [CLOSURES]: page({ ...closure, editable: false }),
    });

    expect(await screen.findByText(/XXA1 is in the FIR XXAA/)).toBeVisible();
    await waitFor(() => expect(screen.getAllByRole('link', { name: 'View' })).toHaveLength(2));
    expect(screen.queryByRole('link', { name: 'Close a stand' })).toBeNull();
  });

  test('say once that the hub knows no stand there, and offer none to close', async () => {
    await open('/staff/events/gates/7', '/staff/events/gates/$id', GateEventPage, {
      [HEAD]: { ...event, airports: [{ ...airport, stands: 0 }] },
      [BOARD]: { ...board, stands: [] },
    });

    expect(await screen.findByText(/does not know the stands of XXA1 yet/)).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Close a stand' })).toBeNull();
  });

  test('are another airport’s once it is chosen, in the address and in what is asked', async () => {
    const router = await gates();
    await screen.findByText('TST101');

    const user = userEvent.setup();
    await user.click(screen.getByLabelText('Airport'));
    await user.click(await screen.findByRole('option', { name: 'XXA2' }));

    await waitFor(() => expect(router.state.location.search).toMatchObject({ airport: 'XXA2' }));
    await waitFor(() =>
      expect(api.get).toHaveBeenCalledWith(BOARD, { params: { path: { id: 7, icao: 'XXA2' } } }),
    );
    expect(screen.getByRole('link', { name: 'Close a stand' })).toHaveAttribute(
      'href',
      '/staff/events/gates/7/closures/new?airport=XXA2',
    );
  });

  test('of an event that is not the reader’s say so, and are never a blank page', async () => {
    await open('/staff/events/gates/7', '/staff/events/gates/$id', GateEventPage, {
      [HEAD]: new ApiError(403, { status: 403, title: 'Not yours' }),
    });

    expect(await screen.findByText('You are not allowed to do that')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Back to the flights' })).toHaveAttribute(
      'href',
      '/staff/events/gates',
    );
  });

  test('of no airport of the reader are a sentence', async () => {
    await open('/staff/events/gates/7', '/staff/events/gates/$id', GateEventPage, {
      [HEAD]: { ...event, airports: [] },
    });

    expect(await screen.findByText('This event has no airport whose gates you can see.')).toBeVisible();
  });
});

describe('the gate of a flight', () => {
  const PATTERN = '/staff/events/gates/$id/flights/$slotId';
  const PATH = '/staff/events/gates/7/flights/21?airport=XXA1';

  test('names the booking it was chosen for, and may be a name of its own', async () => {
    api.post.mockResolvedValue({ data: {}, response: new Response(null) });
    const router = await open(PATH, PATTERN, GateForm, {
      [HEAD]: event,
      [CHOICE]: { ...choice, flight: { ...flight, kind: 'Private', bookingId: 55 } },
    });

    // What does not fit with the gate it has is said before anything is chosen.
    expect(await screen.findByText('What does not fit with B1')).toBeVisible();
    const user = userEvent.setup();
    const box = screen.getByLabelText('Gate');
    await user.clear(box);
    await user.type(box, 'Apron 3');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(api.post).toHaveBeenCalledOnce());
    expect(api.post).toHaveBeenCalledWith('/api/events/gates/assignments', {
      body: expect.objectContaining({
        slotId: 21,
        airportIcao: 'XXA1',
        bookingId: 55,
        sheetGate: 'B1',
        stand: 'Apron 3',
      }) as unknown,
    });
    await waitFor(() => expect(router.state.location.pathname).toBe('/staff/events/gates/7'));
  });

  test('changes the one already given, with the version that was read', async () => {
    api.put.mockResolvedValue({ data: {}, response: new Response(null) });
    const given: GateFlightDto = {
      ...flight,
      assignmentId: 9,
      origin: 'Confirmed',
      gate: 'B3',
      rowVersion: '2027-01-10T09:00:00Z',
    };
    await open(PATH, PATTERN, GateForm, { [HEAD]: event, [CHOICE]: { ...choice, flight: given } });

    expect(await screen.findByText('The slot table says B1')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Take the gate away' })).toBeVisible();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(api.put).toHaveBeenCalledOnce());
    expect(api.put).toHaveBeenCalledWith('/api/events/gates/assignments/{id}', {
      params: { path: { id: '9' } },
      body: expect.objectContaining({ stand: 'B3', rowVersion: '2027-01-10T09:00:00Z' }) as unknown,
    });
  });

  test('says why at an airport that is not the reader’s', async () => {
    await open(PATH, PATTERN, GateForm, {
      [HEAD]: event,
      [CHOICE]: new ApiError(403, { status: 403, title: 'Not yours' }),
    });

    expect(await screen.findByText('You are not allowed to do that')).toBeVisible();
  });

  test('opens again when the slot table changed under it', async () => {
    const router = await open(PATH, PATTERN, GateForm, { [HEAD]: event, [CHOICE]: choice });
    expect(await screen.findByLabelText('Gate')).toHaveValue('B1');

    api.get.mockImplementation((route: string) =>
      Promise.resolve({
        data: route === CHOICE ? { ...choice, flight: { ...flight, gate: 'B2', sheetGate: 'B2' } } : event,
        response: new Response(null),
      }),
    );
    await act(() => router.options.context.queryClient.invalidateQueries());

    await waitFor(() => expect(screen.getByLabelText('Gate')).toHaveValue('B2'));
  });

  test('says when the flight is not there any more', async () => {
    await open(PATH, PATTERN, GateForm, {
      [HEAD]: event,
      [CHOICE]: new ApiError(404, { status: 404, title: 'Not found' }),
    });

    expect(await screen.findByText(/This flight is no longer at this airport/)).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
  });
});

test('a stand is closed for the whole event when no hour is written', async () => {
  api.put.mockResolvedValue({ data: closure, response: new Response(null) });
  await open(
    '/staff/events/gates/7/closures/4?airport=XXA1',
    '/staff/events/gates/$id/closures/$closureId',
    ClosureForm,
    {
      [HEAD]: event,
      [BOARD]: board,
      '/api/events/gates/closures/{id}': closure,
    },
  );

  await userEvent.setup().click(await screen.findByRole('button', { name: 'Save' }));

  await waitFor(() => expect(api.put).toHaveBeenCalledOnce());
  expect(api.put).toHaveBeenCalledWith('/api/events/gates/closures/{id}', {
    params: { path: { id: '4' } },
    body: expect.objectContaining({ stand: 'B2', fromUtc: null, toUtc: null, note: 'works' }) as unknown,
  });
});

describe('a closure that exists', () => {
  const PATTERN = '/staff/events/gates/$id/closures/$closureId';

  test('is at its own airport, whatever the address says', async () => {
    await open('/staff/events/gates/7/closures/4?airport=XXA2', PATTERN, ClosureForm, {
      [HEAD]: event,
      [BOARD]: board,
      '/api/events/gates/closures/{id}': closure,
    });

    expect(await screen.findByLabelText('Stand')).toHaveValue('B2');
    expect(screen.getByText('Test evening · XXA1')).toBeVisible();
    const asked = api.get.mock.calls
      .filter(([route]) => route === BOARD)
      .map(([, options]) => (options as { params: { path: { icao: string } } }).params.path.icao);
    expect(asked).toEqual(['XXA1']);
  });

  test('and was deleted meanwhile says so', async () => {
    await open('/staff/events/gates/7/closures/4?airport=XXA1', PATTERN, ClosureForm, {
      [HEAD]: event,
      '/api/events/gates/closures/{id}': new ApiError(404, { status: 404, title: 'Not found' }),
    });

    expect(await screen.findByText(/This closure is not there any more/)).toBeVisible();
  });
});

test('a slot whose gate the staff confirmed says that what is written in it does not count', async () => {
  const slot = {
    id: 21,
    eventId: 7,
    kind: 'Public',
    eventAirportIcao: 'XXA1',
    callsign: 'TST101',
    flightNumber: null,
    aircraftTypes: ['XE1J'],
    departureIcao: 'XXA1',
    arrivalIcao: 'XXZ1',
    offBlockUtc: '2099-01-16T18:00:00Z',
    onBlockUtc: '2099-01-16T19:00:00Z',
    stand: 'B1',
    confirmedGate: 'B3',
    rotationCode: null,
    rotationLeg: null,
    rowVersion: '2027-01-10T09:00:00Z',
  };
  await open('/staff/events/7/slots/21', '/staff/events/$id/slots/$slotId', SlotForm, {
    '/api/events/events/{id}': { id: 7, title: { en: 'Test evening' }, actions: { canWriteBookings: true } },
    '/api/events/slots/{id}': slot,
  });

  expect(await screen.findByText(/The staff confirmed B3 as the gate of this flight at XXA1/)).toBeVisible();
  expect(screen.getByLabelText('Stand')).toHaveValue('B1');
});
