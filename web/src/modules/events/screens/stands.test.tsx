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
  canAdd: true,
  canEdit: true,
  movedFir: false,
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
  server?: () => void,
) {
  api.get.mockImplementation((route: string) =>
    Promise.resolve({
      data: answers[route] ?? (route.startsWith('/api/reference') ? [] : page()),
      response: new Response(null),
    }),
  );

  server?.();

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

  test('has no update without a source', async () => {
    await open(STANDS, STANDS, StandsPage, {
      '/api/events/stand-airports': { ...overview, hasSource: false },
    });
    expect(await screen.findByRole('link', { name: 'New stand' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Update from the sector file' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Aircraft sizes' })).toBeInTheDocument();
  });

  test('has no button for a reader, who opens a stand to read it', async () => {
    await open(STANDS, STANDS, StandsPage, {
      '/api/events/stand-airports': { ...overview, canEdit: false, canEditSizes: false },
      '/api/events/stands': page({ ...stand, editable: false }),
    });
    expect(await screen.findByRole('link', { name: 'View' })).toBeInTheDocument();
    for (const name of ['Update from the sector file', 'Table', 'New stand']) {
      expect(screen.queryByRole('link', { name })).toBeNull();
    }
    expect(screen.getByRole('tab', { name: 'Aircraft sizes' })).toBeInTheDocument();
  });

  test('has no aircraft for the chief of a FIR, who writes the stands', async () => {
    await open(STANDS, STANDS, StandsPage, {
      '/api/events/stand-airports': { ...overview, canViewSizes: false, canEditSizes: false },
      '/api/events/stands': page(stand),
    });
    expect(await screen.findByRole('link', { name: 'Edit' })).toBeInTheDocument();
    for (const name of ['Update from the sector file', 'Table', 'New stand']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument();
    }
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
      '/api/events/stand-airports/{icao}': { ...airport, canAdd: false, canEdit: false },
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

/** The airports the server knows, answered to what is typed after a moment, as a server does; and the head of each. */
const KNOWN = ['XXA1', 'XXB1'];

function aServerOfAirports(others: Readonly<Record<string, unknown>> = {}) {
  api.get.mockImplementation(
    async (route: string, options?: { params?: { query?: { q?: string }; path?: { icao?: string } } }) => {
      const response = new Response(null);
      if (route === '/api/reference/airports') {
        await new Promise((resolve) => setTimeout(resolve, 50));
        const typed = (options?.params?.query?.q ?? '').toUpperCase();
        return {
          data: KNOWN.filter((icao) => icao.startsWith(typed)).map((icao) => ({
            icao,
            name: `Test ${icao}`,
          })),
          response,
        };
      }

      if (route === '/api/events/stand-airports/{icao}') {
        const icao = options?.params?.path?.icao ?? '';
        if (!KNOWN.includes(icao)) {
          throw new ApiError(404, undefined);
        }

        return { data: { ...airport, icao }, response };
      }

      return { data: others[route] ?? page(), response };
    },
  );
}

const headsAsked = () =>
  api.get.mock.calls
    .filter(([route]) => route === '/api/events/stand-airports/{icao}')
    .map(([, options]) => (options as { params: { path: { icao: string } } }).params.path.icao);

describe('the airport of a page', () => {
  const TABLE = '/staff/events/stands/table';
  const AIRPORT = '/api/events/stand-airports/{icao}';

  test('that the server does not know is said', async () => {
    await open(`${TABLE}?airport=YYYY`, TABLE, StandTablePage, {}, aServerOfAirports);
    expect(await screen.findByText('The hub does not know this airport.')).toBeInTheDocument();
  });

  test('moved to another FIR says that its stands still carry the one of before', async () => {
    await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, {
      [AIRPORT]: { ...airport, canEdit: false, movedFir: true },
    });
    expect(await screen.findByText(/still carry the one of before/)).toBeInTheDocument();
    expect(screen.queryByText(/are written by the staff of that FIR/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Load' })).toBeNull();
  });

  test('moved to another FIR takes a new stand of the chief of that FIR', async () => {
    await open('/staff/events/stands/new?airport=XXA1', '/staff/events/stands/$id', StandForm, {
      [AIRPORT]: { ...airport, canEdit: false, movedFir: true },
    });
    expect(await screen.findByText(/^XXA1, Test one/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    expect(screen.queryByText(/still carry the one of before/)).toBeNull();
  });
});

describe('the airport typed, and not clicked', () => {
  const TABLE = '/staff/events/stands/table';

  test('is the one the page works on, once the field is left', async () => {
    const router = await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, {
      '/api/events/stand-airports/{icao}': airport,
    });
    aServerOfAirports();
    const field = await screen.findByLabelText('Airport');
    await userEvent.clear(field);
    await userEvent.type(field, 'XXB1');

    // While the field says another airport, nothing can be sent for the one before.
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Load' })).toBeNull());

    expect(await screen.findByRole('option', { name: /XXB1/ })).toBeInTheDocument();
    await userEvent.tab();
    await waitFor(() => expect(router.state.location.search).toEqual({ airport: 'XXB1' }));
    expect(field).toHaveValue('XXB1');
    expect(await screen.findByText(/^XXB1, Test one/)).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: 'Load' })).toBeInTheDocument();
  });

  test('that nobody offers is put back, and the page is the one it was', async () => {
    const router = await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, {
      '/api/events/stand-airports/{icao}': airport,
    });
    aServerOfAirports();
    const box = await screen.findByLabelText('The table');
    await userEvent.type(box, 'name');
    const field = screen.getByLabelText('Airport');
    await userEvent.clear(field);
    await userEvent.type(field, 'XXZ9');
    await userEvent.tab();

    await waitFor(() => expect(field).toHaveValue('XXA1'), { timeout: 4000 });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Load' })).toBeInTheDocument());
    // What was pasted for it is still there.
    expect(screen.getByLabelText('The table')).toHaveValue('name');
    expect(router.state.location.search).toEqual({ airport: 'XXA1' });
  });

  test('follows an address that changes under the page', async () => {
    const router = await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, {}, aServerOfAirports);
    expect(await screen.findByText(/^XXA1, Test one/)).toBeInTheDocument();

    await act(() => router.navigate({ to: TABLE as never, search: { airport: 'XXB1' } as never }));
    expect(await screen.findByText(/^XXB1, Test one/)).toBeInTheDocument();
    expect(screen.getByLabelText('Airport')).toHaveValue('XXB1');
    expect(router.state.location.search).toEqual({ airport: 'XXB1' });
  });

  test('on a new stand, a piece of a code is a search: neither offered back nor asked about', async () => {
    await open('/staff/events/stands/new', '/staff/events/stands/$id', StandForm, {});
    aServerOfAirports();
    const field = await screen.findByLabelText('Airport');
    await userEvent.type(field, 'XXB', { delay: 200 });
    expect(await screen.findByRole('option', { name: /XXB1/ })).toBeInTheDocument();
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));

    await userEvent.keyboard('{Enter}');
    expect(field).toHaveValue('XXB1');
    expect(await screen.findByText(/^XXB1, Test one/)).toBeInTheDocument();
    expect(headsAsked()).toEqual(['XXB1']);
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

  test('reads the same file again once it is corrected', async () => {
    await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, { [AIRPORT]: airport });
    const choose = await screen.findByLabelText(/^Or choose the corrected file/);
    await userEvent.upload(choose, new File(['name;size\n1;G'], 'stands.csv', { type: 'text/csv' }));
    await waitFor(() => expect(screen.getByLabelText('The table')).toHaveValue('name;size\n1;G'));
    // Emptied, or a browser says nothing of the same name chosen again.
    expect(choose).toHaveValue('');

    await userEvent.upload(choose, new File(['name;size\n1;C'], 'stands.csv', { type: 'text/csv' }));
    await waitFor(() => expect(screen.getByLabelText('The table')).toHaveValue('name;size\n1;C'));
  });

  test('says when the file cannot be made, and when the table does not come', async () => {
    await open(`${TABLE}?airport=XXA1`, TABLE, StandTablePage, {
      [AIRPORT]: airport,
      // Not a table: what making the sheet of it meets is a failure of the browser's half.
      [`${AIRPORT}/table`]: { columns: null, rows: null },
    });
    const download = await screen.findByRole('button', { name: 'Download the table' });
    await userEvent.click(download);
    expect(await screen.findByText(/The file could not be made/)).toBeInTheDocument();

    api.get.mockRejectedValue(new ApiError(403, undefined));
    await userEvent.click(download);
    await waitFor(() => expect(screen.queryByText(/The file could not be made/)).toBeNull());
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
