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
import { afterEach, expect, test, vi } from 'vitest';

import { HubProviders } from '../../../app/Providers';
import type { Bootstrap } from '../../../shared/api/bootstrap';
import { ApiError } from '../../../shared/api/problem';
import { createTestI18n } from '../../../test/harness';
import type { GateAirportDto, GateBoardDto, GateFlightDto, GateLeftOutDto } from '../api';
import { StaffQueueBlock } from '../blocks/staffQueue';
import englishEvents from '../locales/en/events.json';
import italianEvents from '../locales/it/events.json';

import { GateForm } from './gateForms';
import { GateProposal } from './gateProposal';
import { GateEventPage } from './gates';

/**
 * «Propose the gates» and «Confirm all» (8.6): the numbers the page says, every reason with its flights and in both languages, what goes back
 * with a confirmation, and what is said when somebody else wrote in the meantime. The airports, the flights and the stands are invented.
 */

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));

vi.mock('../../../shared/api/client', async () => ({
  ...(await vi.importActual<Record<string, unknown>>('../../../shared/api/client')),
  api: { GET: api.get, POST: api.post },
}));

const words = englishEvents.gates.proposal;

const bootstrap = {
  permissions: [{ name: 'EventGates.View', resourceScope: null, department: 'ED' }],
  division: { code: 'XX', name: { en: 'X' }, locales: ['en'], defaultLocale: 'en', timezone: 'UTC' },
} as unknown as Bootstrap;

const airport: GateAirportDto = {
  icao: 'XXA1',
  name: null,
  fir: 'XXAA',
  flights: 3,
  withoutGate: 1,
  withWarnings: 1,
  stands: 3,
  canEdit: true,
};

const flight: GateFlightDto = {
  slotId: 21,
  bookingId: null,
  assignmentId: 5,
  kind: 'Public',
  callsign: 'TST101',
  flightNumber: null,
  isArrival: true,
  atUtc: '2099-01-16T18:00:00Z',
  otherIcao: 'XXZ1',
  aircraftTypes: ['XE1J'],
  size: 'C',
  sizeEstimated: true,
  booked: true,
  gate: 'B1',
  stand: 'B1',
  origin: 'Proposed',
  sheetGate: null,
  occupiesFromUtc: '2099-01-16T18:00:00Z',
  occupiesToUtc: '2099-01-16T18:30:00Z',
  stay: null,
  warnings: [],
  rowVersion: '2099-01-10T09:00:00Z',
  editable: true,
};

const board = (...flights: GateFlightDto[]): GateBoardDto => ({
  airport,
  flights,
  stands: [
    { name: 'B1', size: 'C', use: null, closed: false },
    { name: 'B2', size: null, use: null, closed: false },
  ],
  closures: [],
  proposalFingerprint: 'seen',
});

const left: GateLeftOutDto = {
  slotId: 31,
  callsign: 'TST301',
  isArrival: true,
  atUtc: '2099-01-16T19:00:00Z',
  reason: 'StandsTooSmall',
  aircraftTypes: ['XE1W'],
  size: 'E',
  sizeEstimated: true,
  stand: null,
};

afterEach(() => {
  api.get.mockReset();
  api.post.mockReset();
});

const open = (read: GateBoardDto, at: GateAirportDto = airport, holding: Bootstrap = bootstrap) =>
  draw(() => <GateProposal eventId={7} airport={at} />, read, holding);

/** The component on a page of its own, with one answer to every read, or one for each address. */
async function draw(
  component: RouteComponent,
  answer: unknown,
  holding: Bootstrap = bootstrap,
  { pattern, path }: { pattern: string; path: string } = { pattern: '/', path: '/' },
) {
  api.get.mockImplementation((route: string, asked: unknown) =>
    Promise.resolve({
      data: typeof answer === 'function' ? (answer as (...of: unknown[]) => unknown)(route, asked) : answer,
      response: new Response(null),
    }),
  );
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const root = createRootRouteWithContext<{ queryClient: QueryClient }>()();
  const staff = createRoute({
    getParentRoute: () => root,
    id: '_staff',
    beforeLoad: () => ({ bootstrap: holding }),
  });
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
}

test('the page says how many wait, how many have a warning and how many stands have no size', async () => {
  await open(
    board(
      flight,
      { ...flight, slotId: 22, warnings: [{ kind: 'StandClosed', stand: 'B1', estimated: false }] },
      // Not to confirm at once: over a gate of the sheet, of another FIR, the staff's already.
      { ...flight, slotId: 23, sheetGate: 'B9' },
      { ...flight, slotId: 24, editable: false },
      { ...flight, slotId: 25, origin: 'Confirmed' },
    ),
  );

  expect(await screen.findByText('2 proposed gates to confirm · 1 has a warning')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Confirm all (2)' })).toBeEnabled();
  expect(screen.getByText(/^1 stand has no size and is never proposed\./)).toBeVisible();
  expect(screen.getByRole('link', { name: words.toStands })).toHaveAttribute(
    'href',
    '/staff/events/stands?airport=XXA1&size=none',
  );
});

test('a proposal says how many gates, and each flight left out under its reason', async () => {
  const bare = { ...flight, gate: null, origin: null, assignmentId: null };
  let read = board(bare, { ...bare, slotId: 31 }, { ...bare, slotId: 32 }, { ...bare, slotId: 33 });
  await draw(
    () => <GateProposal eventId={7} airport={airport} />,
    () => read,
  );
  api.post.mockResolvedValue({
    data: {
      proposed: 4,
      left: [
        left,
        { ...left, slotId: 32, callsign: 'TST302' },
        { ...left, slotId: 33, callsign: null, reason: 'SameAircraftElsewhere', stand: 'B7' },
      ],
    },
    response: new Response(null),
  });

  await userEvent.click(await screen.findByRole('button', { name: words.propose }));

  expect(await screen.findByText('4 gates proposed · 3 flights still have no gate')).toBeVisible();
  expect(api.post).toHaveBeenCalledWith('/api/events/gates/events/{id}/airports/{icao}/propose', {
    params: { path: { id: 7, icao: 'XXA1' } },
  });
  const small = screen.getByText(words.reasons.StandsTooSmall).closest('li')!;
  expect(
    within(small)
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual(['TST301', 'TST302']);
  expect(small).toHaveTextContent('TST301 19:00 · XE1W · E (estimated)');
  const elsewhere = screen.getByText(words.reasons.SameAircraftElsewhere).closest('li')!;
  expect(elsewhere).toHaveTextContent('No callsign 19:00 · B7');
  expect(within(elsewhere).getByRole('link')).toHaveAttribute(
    'href',
    '/staff/events/gates/7/flights/33?airport=XXA1',
  );

  // Read again: the numbers of the page are the ones after it.
  await waitFor(() => expect(api.get.mock.calls.length).toBeGreaterThan(1));

  // Somebody gives two of them a gate: once the page has read it, they are not left out any more.
  read = board(bare, { ...flight, slotId: 31, origin: 'Confirmed' }, { ...bare, slotId: 32 }, flight);
  await userEvent.click(await screen.findByRole('button', { name: words.propose }));
  expect(await screen.findByText('4 gates proposed · 1 flight still has no gate')).toBeVisible();
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([words.toStands, 'TST302']);
});

test('a proposal over a gate of the sheet is still something to do, and with no flight there is none', async () => {
  await open(board({ ...flight, sheetGate: 'B9' }, { ...flight, slotId: 22, origin: 'Confirmed' }));
  expect(await screen.findByRole('button', { name: words.propose })).toBeEnabled();
  expect(screen.getByText(words.about)).toBeVisible();
  expect(screen.queryByRole('button', { name: /^Confirm all/ })).toBeNull();
});

test.each([
  [[], words.noFlights],
  [[{ ...flight, origin: 'Confirmed' as const }], words.nothing],
  [[{ ...flight, editable: false }], words.nothing],
])('nothing to propose is said as it is', async (flights, sentence) => {
  await open(board(...flights));
  expect(await screen.findByText(sentence)).toBeVisible();
  expect(screen.getByRole('button', { name: words.propose })).toBeDisabled();
});

test('a confirmation sends back what was read, once it is said yes to', async () => {
  await open(board(flight));
  api.post.mockResolvedValue({ data: { confirmed: 1 }, response: new Response(null) });
  const user = userEvent.setup();

  await user.click(await screen.findByRole('button', { name: 'Confirm all (1)' }));
  expect(api.post).not.toHaveBeenCalled();
  await user.click(
    within(screen.getByRole('alertdialog')).getByRole('button', { name: words.confirm.action }),
  );

  await waitFor(() =>
    expect(api.post).toHaveBeenCalledWith('/api/events/gates/events/{id}/airports/{icao}/confirm', {
      params: { path: { id: 7, icao: 'XXA1' } },
      body: { fingerprint: 'seen' },
    }),
  );
  expect(await screen.findByText('1 gate confirmed')).toBeVisible();
});

test('a second click while the dialog closes sends nothing again', async () => {
  await open(board(flight));
  api.post.mockReturnValue(new Promise(() => undefined));
  await userEvent.click(await screen.findByRole('button', { name: 'Confirm all (1)' }));
  const confirm = within(screen.getByRole('alertdialog')).getByRole('button', { name: words.confirm.action });

  act(() => {
    confirm.click();
    confirm.click();
  });

  await waitFor(() => expect(api.post).toHaveBeenCalled());
  expect(api.post).toHaveBeenCalledOnce();
});

test('another airport starts without what was said of the one before', async () => {
  const other = { ...airport, icao: 'XXA2' };
  const bare = { ...flight, gate: null, origin: null, assignmentId: null };
  await draw(
    GateEventPage,
    (route: string) =>
      route.endsWith('/airports/{icao}')
        ? board(bare)
        : route.endsWith('/events/{id}')
          ? {
              id: 7,
              slug: 'test-evening',
              title: { en: 'Test evening' },
              state: 'BookingOpen',
              startsAtUtc: '2099-01-16T17:00:00Z',
              endsAtUtc: '2099-01-16T22:00:00Z',
              flights: 1,
              withoutGate: 1,
              withWarnings: 0,
              airports: [airport, other],
            }
          : { items: [], page: 1, pageSize: 25, total: 0 },
    bootstrap,
    { pattern: '/staff/events/gates/$id', path: '/staff/events/gates/7' },
  );
  api.post.mockResolvedValue({ data: { proposed: 1, left: [] }, response: new Response(null) });
  const user = userEvent.setup();
  const choose = async (icao: string) => {
    await user.click(await screen.findByLabelText('Airport'));
    await user.click(await screen.findByRole('option', { name: icao }));
    await waitFor(() => expect(screen.getByLabelText('Airport')).toHaveTextContent(icao));
    expect(await screen.findByRole('button', { name: words.propose })).toBeEnabled();
  };

  // Both read already: the page never goes blank between the two.
  await choose('XXA2');
  await choose('XXA1');
  await user.click(screen.getByRole('button', { name: words.propose }));
  expect(await screen.findByText('1 gate proposed')).toBeVisible();
  await choose('XXA2');
  await waitFor(() => expect(screen.queryByText('1 gate proposed')).toBeNull());
  expect(await screen.findByRole('button', { name: words.propose })).toBeEnabled();
});

test('what changed in the meantime is said, and the page is read again', async () => {
  await open(board(flight));
  api.post.mockRejectedValue(new ApiError(409, { status: 409, title: 'Conflict' }));
  const user = userEvent.setup();

  await user.click(await screen.findByRole('button', { name: 'Confirm all (1)' }));
  await user.click(
    within(screen.getByRole('alertdialog')).getByRole('button', { name: words.confirm.action }),
  );
  expect(await screen.findByText(englishEvents.errors.gateProposalsChanged)).toBeVisible();
  await waitFor(() => expect(api.get.mock.calls.length).toBeGreaterThan(1));

  await user.click(screen.getByRole('button', { name: words.propose }));
  expect(await screen.findByText(words.busy)).toBeVisible();
  expect(screen.queryByText(englishEvents.errors.gateProposalsChanged)).toBeNull();
});

test.each([
  ['to whoever does not write there', { canEdit: false }],
  ['where the hub knows no stand', { stands: 0 }],
])('nothing is offered %s', async (_, where) => {
  await open(board(flight), { ...airport, ...where });
  expect(screen.queryByRole('button')).toBeNull();
  expect(api.get).not.toHaveBeenCalled();
});

test('with no size at all the hub says why it cannot propose, and a grant on one event has no way to the stands', async () => {
  const bare = board({ ...flight, gate: null, origin: null });
  await open({ ...bare, stands: [bare.stands[1]!] }, airport, {
    ...bootstrap,
    permissions: [{ name: 'EventGates.View', resourceScope: 'events:event:7' }],
  } as unknown as Bootstrap);

  expect(await screen.findByText(/^No stand of XXA1 has a size yet/)).toBeVisible();
  expect(screen.getByRole('button', { name: words.propose })).toBeDisabled();
  expect(screen.queryByRole('link')).toBeNull();
});

test('every reason has its words in both languages', () => {
  const reasons: Record<GateLeftOutDto['reason'], true> = {
    AircraftSizeUnknown: true,
    StandsTooSmall: true,
    StandsForOthers: true,
    StandsClosed: true,
    StandsTaken: true,
    SameAircraftElsewhere: true,
    SameAircraftUnchecked: true,
    GateOfAnotherFir: true,
  };

  for (const language of [englishEvents, italianEvents]) {
    expect(Object.keys(language.gates.proposal.reasons).sort()).toEqual(Object.keys(reasons).sort());
  }
});

test.each([
  [true, 'The hub proposes B1. Confirm it, or choose another stand.', 1],
  [false, 'The hub proposes B1. Nobody has confirmed it yet.', 0],
])('the form of a proposal asks to confirm only whoever may (%s)', async (editable, sentence, buttons) => {
  const asked = { ...flight, editable };
  await draw(
    GateForm,
    (route: string) =>
      route.endsWith('/flights/{slotId}')
        ? { airport, flight: asked, offers: [] }
        : { id: 7, slug: 'test-evening', title: { en: 'Test' }, state: 'BookingOpen', airports: [airport] },
    bootstrap,
    {
      pattern: '/staff/events/gates/$id/flights/$slotId',
      path: '/staff/events/gates/7/flights/21?airport=XXA1',
    },
  );

  expect(await screen.findByText(sentence)).toBeVisible();
  expect(screen.queryAllByRole('button', { name: words.confirm.action })).toHaveLength(buttons);
});

test('the queue of the staff counts the gates to confirm and leads to their airport', async () => {
  const event = {
    id: 7,
    slug: 'test-evening',
    title: { en: 'Test evening' },
    startsAtUtc: '2099-01-16T17:00:00Z',
    endsAtUtc: '2099-01-16T22:00:00Z',
    noShows: 0,
    toMark: 0,
    transfers: 0,
    reports: 0,
    gates: 3,
    gatesAirport: 'XXA2',
  };
  // The block reads the bootstrap itself.
  await draw(
    () => <StaffQueueBlock id="b1" props={{}} data={{ signedIn: true, events: [event] }} />,
    bootstrap,
  );

  const link = await screen.findByRole('link', { name: '3 proposed gates to confirm' });
  expect(link).toHaveAttribute('href', '/staff/events/gates/7?airport=XXA2');
  expect(screen.getByRole('link', { name: 'Test evening' })).toHaveAttribute(
    'href',
    '/staff/events/gates/7?airport=XXA2',
  );
});
