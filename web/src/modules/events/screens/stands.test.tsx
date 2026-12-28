import { QueryClient } from '@tanstack/react-query';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  type RouteComponent,
} from '@tanstack/react-router';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { HubProviders } from '../../../app/Providers';
import { ApiError } from '../../../shared/api/problem';
import type { Bootstrap } from '../../../shared/api/bootstrap';
import { createTestI18n } from '../../../test/harness';
import type { AirportStandDto, StandAirportDto, StandUpdateDto, StandsOverviewDto } from '../api';
import englishEvents from '../locales/en/events.json';

import { StandSourcePage } from './standSource';
import { StandTablePage } from './standTable';
import { StandForm, StandsPage } from './stands';

/**
 * The stands of the airports in the back office (8.3): what the reader may write is the server's answer — never the bootstrap's, whose
 * permission does not say on which airports —; an airport without a FIR says why its stands are not theirs; an update is read when it is
 * asked for, shown, and confirmed by its fingerprint; a refused table is listed row by row. Every airport and stand is invented.
 */

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));

vi.mock('../../../shared/api/client', async () => ({
  ...(await vi.importActual<Record<string, unknown>>('../../../shared/api/client')),
  api: { GET: api.get, POST: api.post },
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

const overview: StandsOverviewDto = {
  hasSource: true,
  canEdit: true,
  canViewSizes: true,
  canEditSizes: true,
  airports: [{ icao: 'XXA1', name: 'Test one', stands: 1, withoutSize: 1 }],
};

const stand: AirportStandDto = {
  id: 5,
  ownerDepartment: 'ED',
  airportIcao: 'XXA1',
  name: 'B1',
  fir: 'XXAA',
  latitude: 10,
  longitude: 20,
  size: null,
  use: 'Airline',
  airlines: ['XEA'],
  excludes: ['B2'],
  closed: true,
  note: null,
  origin: 'Source',
  sourceMissingSince: null,
  updatedAt: '2027-01-10T09:00:00Z',
  rowVersion: '2027-01-10T09:00:00Z',
  editable: true,
};

const airport: StandAirportDto = {
  icao: 'XXA1',
  name: 'Test one',
  fir: 'XXAA',
  hasSource: true,
  canEdit: true,
};

const nothing: StandUpdateDto = {
  outcome: 'Read',
  fingerprint: null,
  added: [],
  recognised: [],
  returned: [],
  moved: [],
  gone: [],
  unchanged: 0,
  alreadyGone: 0,
  firChanged: 0,
  leftOut: [],
};

const update: StandUpdateDto = {
  ...nothing,
  fingerprint: 'abc',
  added: ['7', '10'],
  moved: [{ name: '3', metres: 41 }],
  gone: ['H9'],
  unchanged: 12,
  leftOut: [{ line: 4, text: 'what it says', reason: 'BadPosition' }],
};

const page = (...items: unknown[]) => ({ items, page: 1, pageSize: 25, total: items.length });

afterEach(() => {
  api.get.mockReset();
  api.post.mockReset();
});

async function open(
  path: string,
  pattern: string,
  component: RouteComponent,
  answers: Readonly<Record<string, unknown>>,
) {
  api.get.mockImplementation((route: string) =>
    Promise.resolve({
      data: answers[route] ?? (route.startsWith('/api/reference') ? [] : page()),
      response: new Response(null),
    }),
  );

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
    <HubProviders i18n={i18n} queryClient={queryClient}>
      <RouterProvider router={router} />
    </HubProviders>,
  );

  await act(() => router.load());
  return router;
}

const asked = (route: string) => api.get.mock.calls.filter(([path]) => path === route).length;

describe('the list of the stands', () => {
  const STANDS = '/staff/events/stands';

  test('says the state and the origin in words, and carries the airport to the pages about one', async () => {
    await open(`${STANDS}?airport=XXA1&size=none`, STANDS, StandsPage, {
      '/api/events/stand-airports': overview,
      '/api/events/stands': page(stand),
    });

    expect(await screen.findByRole('cell', { name: 'B1' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Closed' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Sector file' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Update from the sector file' })).toHaveAttribute(
      'href',
      `${STANDS}/source?airport=XXA1`,
    );

    // The two filters reach the server as the engine reads them.
    const call = api.get.mock.calls.find(([path]) => path === '/api/events/stands')!;
    const query = (call[1] as { querySerializer: (query: object) => string }).querySerializer({});
    expect(new URLSearchParams(query).get('filter[airportIcao]')).toBe('XXA1');
    expect(new URLSearchParams(query).get('filter[size]')).toBe('none');
  });

  test('has no update without a source, no button for a reader, and no aircraft for the staff of a FIR', async () => {
    await open(STANDS, STANDS, StandsPage, {
      '/api/events/stand-airports': { ...overview, hasSource: false },
    });
    expect(await screen.findByRole('link', { name: 'New stand' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Update from the sector file' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Aircraft sizes' })).toBeInTheDocument();
  });

  test('is read by whoever does not write it', async () => {
    await open(STANDS, STANDS, StandsPage, {
      '/api/events/stand-airports': { ...overview, canEdit: false, canViewSizes: false, canEditSizes: false },
      '/api/events/stands': page({ ...stand, editable: false }),
    });
    expect(await screen.findByRole('link', { name: 'View' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'New stand' })).toBeNull();
    expect(screen.queryByRole('tab')).toBeNull();
  });
});

describe('the form of a stand', () => {
  const FORM = '/staff/events/stands/$id';

  test('draws the position of a stand of the source and does not let it be written', async () => {
    await open('/staff/events/stands/5', FORM, StandForm, { '/api/events/stands/{id}': stand });

    expect(await screen.findByLabelText('Latitude')).toBeDisabled();
    expect(screen.getByLabelText('Stand')).toBeDisabled();
    expect(screen.getByLabelText('Airlines')).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  test('has no «Save» on a new one at an airport that is not the reader’s', async () => {
    await open('/staff/events/stands/new?airport=XXA1', FORM, StandForm, {
      '/api/events/stand-airports/{icao}': { ...airport, canEdit: false },
    });

    expect(await screen.findByText(/XXA1 is in the FIR XXAA/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
  });

  test('has no «Save» on a stand that is not the reader’s', async () => {
    await open('/staff/events/stands/5', FORM, StandForm, {
      '/api/events/stands/{id}': { ...stand, origin: 'ByHand', editable: false },
    });

    expect(await screen.findByLabelText('Latitude')).toBeEnabled();
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull();
  });
});

describe('the update from the source', () => {
  const SOURCE = '/staff/events/stands/source';
  const AIRPORT = '/api/events/stand-airports/{icao}';

  test('is read when it is asked for, and confirmed by what was shown', async () => {
    await open(`${SOURCE}?airport=XXA1`, SOURCE, StandSourcePage, {
      [AIRPORT]: airport,
      [`${AIRPORT}/source`]: update,
    });
    const read = await screen.findByRole('button', { name: 'Read the sector file' });
    expect(asked(`${AIRPORT}/source`)).toBe(0);

    await userEvent.click(read);
    expect(await screen.findByText('7 · 10')).toBeInTheDocument();
    expect(screen.getByText('3 (41 m)')).toBeInTheDocument();
    expect(screen.getByText('H9')).toBeInTheDocument();
    expect(screen.getByText(/the position cannot be read/)).toHaveTextContent('Line 4: what it says');

    api.post.mockResolvedValue({ data: update, response: new Response(null) });
    await userEvent.click(screen.getByRole('button', { name: 'Confirm the update' }));
    expect(await screen.findByText('The stands of XXA1 are up to date.')).toBeInTheDocument();
    expect(api.post).toHaveBeenCalledWith(
      `${AIRPORT}/source`,
      expect.objectContaining({ body: { fingerprint: 'abc' } }),
    );
  });

  test('says that something changed, and asks to read again', async () => {
    await open(`${SOURCE}?airport=XXA1`, SOURCE, StandSourcePage, {
      [AIRPORT]: airport,
      [`${AIRPORT}/source`]: update,
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Read the sector file' }));
    api.post.mockRejectedValue(new ApiError(409, undefined));
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm the update' }));

    expect(await screen.findByText(/nothing was written/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Confirm the update' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Read again' })).toBeInTheDocument();
  });

  test.each(['Empty', 'NoFile', 'NotReachable', 'TooLarge', 'NoSource', 'NotAnAirport'] as const)(
    'has words of its own for %s, and nothing to confirm',
    async (outcome) => {
      await open(`${SOURCE}?airport=XXA1`, SOURCE, StandSourcePage, {
        [AIRPORT]: airport,
        [`${AIRPORT}/source`]: { ...nothing, outcome },
      });
      await userEvent.click(await screen.findByRole('button', { name: 'Read the sector file' }));

      expect(await screen.findByText(englishEvents.stands.source.outcomes[outcome])).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Confirm the update' })).toBeNull();
    },
  );

  test('says whose the stands are, and that an airport without a FIR is the events department’s', async () => {
    await open(`${SOURCE}?airport=XXN1`, SOURCE, StandSourcePage, {
      [AIRPORT]: { ...airport, icao: 'XXN1', fir: null, canEdit: false },
    });

    expect(await screen.findByText(/does not say which FIR XXN1 belongs to/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Read the sector file' })).toBeNull();
  });
});

describe('the table of the stands', () => {
  const TABLE = '/staff/events/stands/table';
  const AIRPORT = '/api/events/stand-airports/{icao}';

  test('lists what the server refused by row and column, and says what a good one did', async () => {
    await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, { [AIRPORT]: airport });
    const box = await screen.findByLabelText('The table');
    await userEvent.click(box);
    await userEvent.paste('name\tsize\n9\tG');

    api.post.mockRejectedValueOnce(
      new ApiError(400, {
        errors: {
          'rows[2].size': ['events:errors.standSize'],
          'rows[2].name': ['events:errors.standNotThere'],
        },
      }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Load' }));
    await waitFor(() =>
      expect(
        screen.getAllByRole('listitem').some((item) => item.textContent?.startsWith('Row 2, name')),
      ).toBe(true),
    );
    expect(screen.getByText(/Row 2, size: The size is a letter/)).toBeInTheDocument();

    api.post.mockResolvedValueOnce({
      data: { added: 0, changed: 1, unchanged: 0 },
      response: new Response(null),
    });
    await userEvent.click(screen.getByRole('button', { name: 'Load' }));
    expect(await screen.findByText(/Added: 0; changed: 1; already so: 0/)).toBeInTheDocument();
    expect(api.post).toHaveBeenLastCalledWith(
      `${AIRPORT}/table`,
      expect.objectContaining({ body: { text: 'name\tsize\n9\tG', addNew: false } }),
    );
  });
});
