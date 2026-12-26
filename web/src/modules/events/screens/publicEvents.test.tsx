import { QueryClient } from '@tanstack/react-query';
import { RouterProvider, createMemoryHistory, createRoute, createRouter } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { HubProviders } from '../../../app/Providers';
import { bootstrapKey } from '../../../features/me/queries';
import { Route as rootRoute } from '../../../routes/__root';
import type { Bootstrap } from '../../../shared/api/bootstrap';
import { createTestI18n } from '../../../test/harness';
import englishEvents from '../locales/en/events.json';
import { eventsPublicSearchSchema } from '../schemas';

import type { EventCard } from './cards';
import { EventsPublicPage } from './public';

/**
 * `/events` as design 15 §7 draws it (phase 8.1): the next event large — never a cancelled one — and the others as cards under it, the
 * slots still free and the controllers sought, the calendar in a tab of its own that an address from before the tabs still opens, and
 * a member's own events marked and narrowed to, from the three lists that are theirs. The answers are the server's, stubbed.
 */

const api = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock('../../../shared/api/client', async () => ({
  ...(await vi.importActual<Record<string, unknown>>('../../../shared/api/client')),
  api: { GET: api.get },
}));

const words = englishEvents.public;

const bootstrap = (signedIn: boolean): Bootstrap => ({
  user: signedIn
    ? {
        vid: 222222,
        firstName: 'Test',
        lastName: 'Pilot',
        positions: [],
        isStaff: false,
        isSuperadmin: false,
        hasAllDepartments: false,
        locale: 'en',
        departments: [],
        firs: [],
        tokenAudiences: [],
      }
    : null,
  permissions: [],
  division: {
    code: 'XX',
    name: { en: 'IVAO Example', it: 'IVAO Esempio' },
    locales: ['en', 'it'],
    defaultLocale: 'en',
    timezone: 'UTC',
    dateFormat: 'dd/mm/yyyy',
    logoUrl: null,
    faviconUrl: null,
    firStaffScope: 'all',
    siteDepartment: 'WD',
    contentApproval: ['Page'],
    tagline: {},
    builtBy: [],
  },
  modules: [],
  navigation: { public: [], footer: [], staff: [] },
  registries: { blocks: [], permissions: [], screens: [] },
  calendarKinds: [],
  translation: false,
  version: '0.0.0-test',
  commit: null,
});

const DAY = 24 * 60 * 60 * 1000;
const inDays = (days: number) => new Date(Date.now() + days * DAY).toISOString();

const card = (id: number, title: string, days: number, patch: Partial<EventCard> = {}): EventCard => ({
  id,
  slug: `evt-test-${id}`,
  kind: 'rfo',
  title: { en: title },
  summary: { en: `${title} in a sentence.` },
  bannerMediaId: null,
  state: 'Announced',
  startsAtUtc: inDays(days),
  endsAtUtc: inDays(days + 0.2),
  wholeDivision: false,
  airports: [{ icao: 'XEA1', name: 'First Field' }],
  bookingOpensAtUtc: null,
  freeSlots: null,
  seeksControllers: false,
  ...patch,
});

const cancelled = card(1, 'Cancelled evening', 1, { state: 'Cancelled' });
const soon = card(2, 'Rush hour', 6, {
  state: 'BookingOpen',
  bookingOpensAtUtc: inDays(-1),
  freeSlots: 124,
  seeksControllers: true,
  bannerMediaId: 7,
});
const full = card(3, 'Full house', 9, { state: 'BookingOpen', bookingOpensAtUtc: inDays(-1), freeSlots: 0 });
const far = card(4, 'Far away', 40, { kind: 'rfe' });

/** Two bookings of the one event, no shift, a registration to the other: the parts the page asks of them are their events. */
const mine: Readonly<Record<string, unknown>> = {
  '/api/events/mine/bookings': [{ eventId: 3 }, { eventId: 3 }],
  '/api/events/mine/shifts': [],
  '/api/events/mine/registrations': [{ eventId: 4 }],
};

afterEach(() => {
  api.get.mockReset();
});

async function open(
  path: string,
  {
    signedIn = false,
    cards = [cancelled, soon, full, far],
  }: { signedIn?: boolean; cards?: EventCard[] } = {},
) {
  api.get.mockImplementation((route: string) =>
    Promise.resolve({ data: mine[route] ?? { items: cards }, response: new Response(null) }),
  );

  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  queryClient.setQueryData(bootstrapKey, bootstrap(signedIn));

  const router = createRouter({
    routeTree: rootRoute.addChildren([
      createRoute({
        getParentRoute: () => rootRoute,
        path: '/events',
        validateSearch: eventsPublicSearchSchema,
        component: EventsPublicPage,
      }),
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
  await screen.findByRole('tab', { name: words.tabs.list });

  return { router };
}

const titles = () =>
  screen.queryAllByRole('article').map((article) => within(article).getByRole('heading').textContent);

describe('the list of the events', () => {
  test('the next event is large, never the cancelled one, and the others follow from the nearest', async () => {
    await open('/events');

    expect(titles()).toEqual(['Rush hour', 'Cancelled evening', 'Full house', 'Far away']);

    // The head: how long until it, its banner, its free slots and the controllers sought; its title is its link.
    const head = screen.getAllByRole('article')[0]!;
    expect(within(head).getByRole('heading', { level: 2 })).toHaveTextContent('Rush hour');
    expect(within(head).getByRole('link', { name: 'Rush hour' })).toHaveAttribute(
      'href',
      '/events/evt-test-2',
    );
    expect(within(head).getByText('In 6 days')).toBeInTheDocument();
    expect(head.querySelector('img')).not.toBeNull();
    expect(within(head).getByText('124 free slots')).toBeInTheDocument();
    expect(within(head).getByText(words.seeksControllers)).toBeInTheDocument();

    // The cards say theirs: all taken, and nothing where there is no number.
    const [, , fullCard, farCard] = screen.getAllByRole('article');
    expect(within(fullCard!).getByText(words.soldOut)).toBeInTheDocument();
    expect(within(farCard!).queryByText(/slot/i)).not.toBeInTheDocument();
  });

  test('an event in progress is the next one, and one without a banner has the same head without a picture', async () => {
    const running = card(5, 'Going on', -0.1, { state: 'InProgress' });
    await open('/events', { cards: [running, soon] });

    const head = screen.getAllByRole('article')[0]!;
    expect(within(head).getByRole('heading', { level: 2 })).toHaveTextContent('Going on');
    // Said once: the state would say the same words beside it.
    expect(within(head).getAllByText(words.next.running)).toHaveLength(1);
    expect(head.querySelector('img')).toBeNull();
  });

  test('the bookings that open later are counted down to in the head', async () => {
    await open('/events', { cards: [card(6, 'Opening soon', 10, { bookingOpensAtUtc: inDays(2) })] });

    expect(screen.getByRole('timer')).toBeInTheDocument();
  });

  test('with nothing but cancelled events left there is no head, only their cards', async () => {
    await open('/events', { cards: [cancelled] });

    expect(titles()).toEqual(['Cancelled evening']);
    expect(screen.queryByText(words.others)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument();
  });
});

describe('the two tabs', () => {
  test('an address from before the tabs opens the calendar, and the list is one click away', async () => {
    const { router } = await open('/events?view=monthList&on=2099-11-01');

    expect(screen.getByRole('tab', { name: words.tabs.calendar })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryAllByRole('article')).toEqual([]);

    // Atmosphere's trigger is Radix's: it answers the button going down, not the click.
    fireEvent.mouseDown(screen.getByRole('tab', { name: words.tabs.list }), { button: 0 });

    await waitFor(() => expect(titles()).toHaveLength(4));
    expect(router.state.location.search).toMatchObject({ tab: 'list', view: 'monthList' });
  });
});

describe("the reader's own events", () => {
  test('a visitor has neither the filter nor a mark, and is asked nothing of theirs', async () => {
    await open('/events?mine=true');

    // The address asks for the reader's own: a visitor has none, and sees every event rather than nothing.
    expect(titles()).toHaveLength(4);
    expect(screen.queryByRole('switch')).not.toBeInTheDocument();
    expect(screen.queryByText(words.mine)).not.toBeInTheDocument();
    expect(api.get.mock.calls.some(([route]) => String(route).includes('/mine/'))).toBe(false);
  });

  test('a member finds theirs marked, and narrows to them in the address', async () => {
    const { router } = await open('/events', { signedIn: true });

    await waitFor(() => expect(screen.getAllByText(words.mine)).toHaveLength(2));

    fireEvent.click(screen.getByRole('switch', { name: words.filters.onlyMine }));

    await waitFor(() => expect(titles()).toEqual(['Full house', 'Far away']));
    expect(router.state.location.search).toMatchObject({ mine: true });
  });

  test('narrowed to theirs with nothing left, the page says so', async () => {
    await open('/events?mine=true', { signedIn: true, cards: [soon] });

    expect(await screen.findByText(words.noneMine)).toBeInTheDocument();
  });
});
