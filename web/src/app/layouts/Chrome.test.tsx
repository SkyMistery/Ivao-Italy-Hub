import { QueryClient } from '@tanstack/react-query';
import { RouterProvider, createMemoryHistory, createRootRoute, createRouter } from '@tanstack/react-router';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import englishCommon from '../../../../locales/en/common.json';
import type { Bootstrap } from '../../shared/api/bootstrap';
import { HubProviders } from '../Providers';

import { Shell } from './Chrome';

/**
 * The frame every screen sits in, mounted under the providers `main.tsx` actually mounts.
 *
 * This exists because of a real failure. `DarkModeToggle` wraps itself in a Radix tooltip, a
 * tooltip without a `TooltipProvider` above it throws rather than degrading, and `main.tsx` did not
 * mount one -- so every screen behind a layout died in the root error boundary while all 74 unit
 * tests stayed green. They stayed green because each of them mounted one component under a harness
 * of its own, and the fault was not in a component: it was in the tree.
 *
 * Hence the shape of this test. It deliberately does **not** use `renderWithProviders`, whose job
 * is to give a single component the least it needs; and it does not list the providers itself
 * either, because a list of its own would pass while the application was missing one. It mounts
 * `HubProviders`, the same component `main.tsx` mounts, so removing a provider from the application
 * fails here. The day an Atmosphere component starts demanding a context nobody mounted, this is
 * what fails first.
 */

const i18n = i18next.createInstance();

beforeAll(async () => {
  await i18n.use(initReactI18next).init({
    lng: 'en',
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    resources: { en: { common: englishCommon } },
    interpolation: { escapeValue: false },
  });
});

/** An anonymous bootstrap: the hardest case for the header, because it draws the sign in button. */
const bootstrap: Bootstrap = {
  user: null,
  permissions: [],
  division: {
    code: 'XX',
    name: { en: 'IVAO Example' },
    locales: ['en'],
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
  // Both kinds of entry, because the header has to draw both: a module's, which carries a
  // translation key, and an editorial row, which carries the words themselves (design M1 §8.1).
  navigation: {
    public: [
      { key: 'nav.home', path: '/', label: null, icon: null, children: [] },
      { key: null, path: '/about', label: { en: 'About us' }, icon: null, children: [] },
    ],
    footer: [{ key: null, path: '/legal', label: { en: 'Legal' }, icon: null, children: [] }],
    staff: [],
  },
  registries: { blocks: [], permissions: [], screens: [] },
  calendarKinds: [],
  translation: false,
  version: '0.0.0-test',
  commit: null,
};

function renderShell(me: Bootstrap = bootstrap, at = '/') {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  // A real router, in memory: the header links are TanStack `Link`s and a `Link` outside a router
  // throws. Building one here rather than stubbing it is the whole point -- the tree under test
  // should differ from `main.tsx` in the routes it carries, and in nothing else.
  const rootRoute = createRootRoute({
    component: () => (
      <Shell bootstrap={me}>
        <h1>A screen</h1>
      </Shell>
    ),
  });

  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: [at] }),
    context: { queryClient },
  });

  return render(
    <HubProviders i18n={i18n} queryClient={queryClient}>
      <RouterProvider router={router} />
    </HubProviders>,
  );
}

test('the shell of every layout renders under the providers the application mounts', async () => {
  renderShell();

  // The division name, the content, and the footer: the three bands of the frame, so a component
  // that throws anywhere in it takes this test down with it. Awaited because the router resolves
  // its first match after the initial paint.
  expect(await screen.findByRole('heading', { name: 'A screen' })).toBeInTheDocument();
  expect(screen.getAllByText('IVAO Example').length).toBeGreaterThan(0);
  // The release, which is on the line at the bottom together with the copyright since 10 September
  // 2026. Still asserted, and for the reason it always was: the version comes from the bootstrap, so
  // reading it back proves the frame was handed the answer and not merely drawn.
  expect(
    screen.getByText(
      englishCommon.footer.rights
        .replace('{{year}}', String(new Date().getFullYear()))
        .replace('{{division}}', 'IVAO Example')
        .replace('{{build}}', '0.0.0-test'),
    ),
  ).toBeInTheDocument();
});

test('the footer says which package is running: the number and the commit, never the number alone', async () => {
  // "0.2.0 · 51f946b", the way vIPI says it (note 2026-09-27-la-versione-del-sito). The number is the
  // name we give the build; the commit is what says which code it is, so a footer that dropped it to
  // be shorter would answer "which package?" with a name two builds can share. Above, a build with no
  // commit shows the number alone.
  renderShell({ ...bootstrap, version: '0.2.0', commit: '51f946b' });
  await screen.findByRole('heading', { name: 'A screen' });

  expect(
    screen.getByText(
      englishCommon.footer.rights
        .replace('{{year}}', String(new Date().getFullYear()))
        .replace('{{division}}', 'IVAO Example')
        .replace('{{build}}', '0.2.0 · 51f946b'),
    ),
  ).toBeInTheDocument();
});

test('the theme toggle carries our own words, not the ones Atmosphere ships', async () => {
  renderShell();
  await screen.findByRole('heading', { name: 'A screen' });

  // Atmosphere's default is the English "Change theme", and it reaches the user through `title`
  // rather than through `aria-label`: passing only the second leaves an untranslated tooltip that
  // no screenshot review catches, because it appears on hover.
  const toggle = screen.getByRole('button', { name: englishCommon.theme.toggle });
  expect(toggle).toHaveAttribute('title', englishCommon.theme.toggle);
});

test('the sign in of the bar comes back to the address the visitor stands on, query and hash too', async () => {
  // With the path alone, as it was until 10 October 2026, somebody who signed in while choosing a
  // leg came back to the page without the leg. The value is asserted whole: the server answers `/`
  // to a return address it does not like and says nothing, so "it begins with /auth/login" proves
  // nothing.
  renderShell(bootstrap, '/tours/xx-test/report?leg=2#notes');
  await screen.findByRole('heading', { name: 'A screen' });

  expect(screen.getByRole('link', { name: englishCommon.auth.login })).toHaveAttribute(
    'href',
    '/auth/login?returnUrl=%2Ftours%2Fxx-test%2Freport%3Fleg%3D2%23notes',
  );
});

/**
 * The way back into the back office, asked for by Carmine on 10 September 2026.
 *
 * ⚠️ The condition is the **route guard's own**, `isStaff || isSuperadmin`, and these three cases
 * exist so it stays that way: a link drawn for somebody the guard would send to `/forbidden` is
 * worse than no link, because it teaches people that the bar lies.
 */
const signedIn = (extra: Partial<NonNullable<Bootstrap['user']>>): Bootstrap => ({
  ...bootstrap,
  user: {
    vid: 704798,
    firstName: 'Test',
    lastName: 'Member',
    positions: [],
    isStaff: false,
    isSuperadmin: false,
    hasAllDepartments: false,
    locale: 'en',
    departments: [],
    firs: [],
    tokenAudiences: [],
    ...extra,
  },
});

test('a member of staff is offered the back office; a visitor and a plain member are not', async () => {
  renderShell();
  await screen.findByRole('heading', { name: 'A screen' });
  expect(screen.queryByRole('link', { name: englishCommon.nav.staff })).not.toBeInTheDocument();

  cleanup();
  renderShell(signedIn({}));
  await screen.findByRole('heading', { name: 'A screen' });
  expect(screen.queryByRole('link', { name: englishCommon.nav.staff })).not.toBeInTheDocument();

  cleanup();
  renderShell(signedIn({ isStaff: true }));
  await screen.findByRole('heading', { name: 'A screen' });
  expect(screen.getByRole('link', { name: englishCommon.nav.staff })).toHaveAttribute('href', '/staff');
});

/**
 * The footer, in columns since 10 September 2026.
 *
 * The three assertions are the three shapes it has to draw, and each is a state the menu table can
 * be in: a heading that leads nowhere, a column whose links all carry a mark, and a lone entry with
 * no column — which is what every footer written before this looked like, and must keep working.
 */
const withFooter: Bootstrap = {
  ...bootstrap,
  navigation: {
    ...bootstrap.navigation,
    footer: [
      {
        key: null,
        path: '',
        label: { en: 'Quick links' },
        icon: null,
        children: [
          { key: null, path: '/news', label: { en: 'News' }, icon: null, children: [] },
          { key: null, path: '/contact', label: { en: 'Contact us' }, icon: null, children: [] },
        ],
      },
      {
        key: null,
        path: '',
        label: { en: 'Follow us' },
        icon: null,
        children: [
          {
            key: null,
            path: 'https://discord.example.org',
            label: { en: 'Discord' },
            icon: 'discord',
            children: [],
          },
        ],
      },
      { key: null, path: '/legal', label: { en: 'Legal' }, icon: null, children: [] },
    ],
  },
};

/**
 * The mark of the division, in the two places Carmine asked for it — and, more importantly, absent
 * from both when a division has none.
 *
 * ⚠️ That second half is the one that matters for a fork: the hub draws whatever `logoUrl` points
 * at and knows nothing about which division it is running for, so a division that leaves the key
 * out must get a bar and a footer that look finished rather than two broken pictures.
 */
test('a division with no mark of its own is drawn without one', async () => {
  renderShell();
  await screen.findByRole('heading', { name: 'A screen' });

  expect(document.querySelectorAll('img')).toHaveLength(0);
});

test('the mark takes the place of the generic one, and says nothing to a screen reader', async () => {
  renderShell({
    ...bootstrap,
    division: {
      ...bootstrap.division,
      logoUrl: '/branding/division.svg',
      faviconUrl: '/branding/favicon.svg',
    },
  });

  await screen.findByRole('heading', { name: 'A screen' });

  // The tab icon, hoisted into the head by React 19: its own file, because the white mark would
  // vanish on a light tab bar.
  expect(document.head.querySelector('link[rel="icon"]')).toHaveAttribute('href', '/branding/favicon.svg');

  const marks = [...document.querySelectorAll('img')];

  // Twice: at the start of the bar in place of the generic IVAO circle, and beside the name in the
  // foot of the page. Not at the end of the bar as well — that one was the same circle twice on a
  // single line, and was taken away.
  expect(marks).toHaveLength(2);
  expect(marks.every((mark) => mark.getAttribute('src') === '/branding/division.svg')).toBe(true);

  // ⚠️ And decorative in both: the name of the division is written beside it in both places, so an
  // alternative text would say the same thing twice to whoever cannot see the picture. Asserted,
  // because "helpfully" filling this in later is exactly the kind of improvement that makes a page
  // worse for the people it is meant to help.
  expect(marks.every((mark) => mark.getAttribute('alt') === '')).toBe(true);
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});

test('a footer column is a heading with its links under it, and the heading need not lead anywhere', async () => {
  renderShell(withFooter);
  await screen.findByRole('heading', { name: 'A screen' });

  // The heading is words and not a link, because the entry behind it has no address — which is the
  // whole of what the new column on the menu table buys.
  expect(screen.getByText('Quick links')).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Quick links' })).not.toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'News' })).toHaveAttribute('href', '/news');
  expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '/contact');
});

test('a column whose links all carry a mark is the row of accounts, drawn as marks', async () => {
  renderShell(withFooter);
  await screen.findByRole('heading', { name: 'A screen' });

  // ⚠️ The words survive as the accessible name even though the eye sees a mark: an icon with no
  // name is a link that a screen reader announces as its own address.
  const discord = screen.getByRole('link', { name: 'Discord' });
  expect(discord).toHaveAttribute('href', 'https://discord.example.org');
  expect(discord).toHaveTextContent('');

  // And it left the columns: it is beside the division's own words, not a fourth column of text.
  expect(screen.queryByText('Follow us')).not.toBeInTheDocument();
});

test('an entry with no column still has its place', async () => {
  renderShell(withFooter);
  await screen.findByRole('heading', { name: 'A screen' });

  // The shape every footer had before this one. A division that upgrades must not lose the links it
  // already wrote just because they were never put in a column.
  expect(screen.getByRole('link', { name: 'Legal' })).toHaveAttribute('href', '/legal');
});

test('a superadmin who holds no staff position is offered it too', async () => {
  // The other half of the guard's condition, and the one easy to drop: the superadmin of a fresh
  // installation has no staff position at all until IVAO says otherwise.
  renderShell(signedIn({ isSuperadmin: true }));
  await screen.findByRole('heading', { name: 'A screen' });

  expect(screen.getByRole('link', { name: englishCommon.nav.staff })).toHaveAttribute('href', '/staff');
});

/**
 * The motto under the name and "Built by" at the bottom (note 2026-10-17-il-motto-e-chi-ha-costruito-il-sito): both from the
 * division's file through the bootstrap, both absent for a division that writes neither, which is every fork's first day.
 */
test('a division without a tagline or builders draws neither', async () => {
  renderShell();
  await screen.findByRole('heading', { name: 'A screen' });

  expect(screen.queryByText(englishCommon.footer.builtBy, { exact: false })).not.toBeInTheDocument();
  expect(document.querySelector('footer p.italic')).toBeNull();
});

test('the tagline is written in italics under the name, and each builder links to their profile in a new tab', async () => {
  renderShell({
    ...bootstrap,
    division: {
      ...bootstrap.division,
      tagline: { en: 'it takes time' },
      builtBy: [
        { name: 'Ada', vid: 100001, profileUrl: 'https://profiles.example/100001' },
        { name: 'Bo', vid: 100002, profileUrl: 'https://profiles.example/100002' },
      ],
    },
  });
  await screen.findByRole('heading', { name: 'A screen' });

  expect(screen.getByText('it takes time')).toHaveClass('italic');

  // The address is the server's, carried as it came: this screen never writes whose network it is.
  const ada = screen.getByRole('link', { name: 'Ada (100001)' });
  const bo = screen.getByRole('link', { name: 'Bo (100002)' });
  for (const [link, href] of [
    [ada, 'https://profiles.example/100001'],
    [bo, 'https://profiles.example/100002'],
  ] as const) {
    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  }

  // The words between the names are the language files': "Built by Ada (100001) & Bo (100002)".
  expect(ada.parentElement).toHaveTextContent(
    `${englishCommon.footer.builtBy} Ada (100001)${englishCommon.footer.listLastSeparator}Bo (100002)`,
    { normalizeWhitespace: false },
  );
});

/**
 * The bar's two forms (note 2026-10-24-il-menu-del-sito-sul-telefono, issue #381): the row where it fits, the mark and
 * «Menu» where it does not — measured on the bar, never at a width written in the code.
 *
 * jsdom lays nothing out, so the test says how wide things are: the bar has `room`, and the row asks for `ROW` while it
 * is drawn (its search link is on the bar). The `ResizeObserver` of `setup.ts` never calls back; this one calls back
 * when `resize` says the window changed, which is all the bar listens to.
 */
describe('the bar folds into «Menu» where its one row does not fit', () => {
  const ROW = 1347;
  let room = 1600;
  const watching = new Set<() => void>();

  const isTheBar = (element: Element) => element.matches('header > nav');
  const unfolded = (bar: Element) => bar.querySelector('a[href^="/search"]') !== null;

  function stubTheLayout() {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        private readonly call: () => void;
        constructor(callback: ResizeObserverCallback) {
          this.call = () => callback([], this);
        }
        observe() {
          watching.add(this.call);
        }
        unobserve() {}
        disconnect() {
          watching.delete(this.call);
        }
      },
    );
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(function (this: Element) {
      return isTheBar(this) ? room : 0;
    });
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(function (this: Element) {
      if (!isTheBar(this)) return 0;
      return unfolded(this) ? Math.max(ROW, room) : room;
    });
  }

  function resize(width: number) {
    room = width;
    act(() => {
      for (const call of [...watching]) call();
    });
  }

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    watching.clear();
    room = 1600;
  });

  const menuButton = () => screen.queryByRole('button', { name: englishCommon.nav.menu });

  test('the row where it fits, «Menu» where it does not, and the row again when the window widens', async () => {
    stubTheLayout();
    renderShell();
    await screen.findByRole('heading', { name: 'A screen' });

    resize(1600);
    expect(screen.getByRole('link', { name: englishCommon.search.open })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: englishCommon.auth.login })).toBeInTheDocument();
    expect(menuButton()).not.toBeInTheDocument();

    // A phone, a tablet, a laptop of 1280 px: all narrower than the row.
    for (const width of [375, 1024, 1280]) {
      resize(width);
      expect(menuButton()).toBeInTheDocument();
      expect(screen.queryByRole('link', { name: englishCommon.search.open })).not.toBeInTheDocument();
      expect(screen.queryByRole('link', { name: englishCommon.auth.login })).not.toBeInTheDocument();
    }

    // Just short of what the row asked for stays folded; as wide as that, the row comes back.
    resize(ROW - 1);
    expect(menuButton()).toBeInTheDocument();
    resize(ROW);
    expect(menuButton()).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: englishCommon.auth.login })).toBeInTheDocument();
  });

  test("«Menu» holds the bar's entries, a parent as a submenu, then the tools and the sign-in", async () => {
    stubTheLayout();
    renderShell(
      {
        ...bootstrap,
        division: { ...bootstrap.division, locales: ['en', 'it'] },
        navigation: {
          ...bootstrap.navigation,
          public: [
            ...bootstrap.navigation.public,
            {
              key: null,
              path: '/training',
              label: { en: 'Training' },
              icon: null,
              children: [
                { key: null, path: '/training/exams', label: { en: 'Exams' }, icon: null, children: [] },
              ],
            },
          ],
        },
      },
      '/tours/xx-test/report?leg=2',
    );
    await screen.findByRole('heading', { name: 'A screen' });
    resize(375);

    const user = userEvent.setup();
    await user.click(menuButton()!);
    const menu = await screen.findByRole('menu');

    expect(within(menu).getByRole('menuitem', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(menu).getByRole('menuitem', { name: 'About us' })).toHaveAttribute('href', '/about');
    expect(within(menu).getByRole('menuitem', { name: englishCommon.search.open })).toHaveAttribute(
      'href',
      '/search?q=&page=1',
    );
    expect(within(menu).getByRole('menuitemradio', { name: 'English' })).toBeChecked();
    expect(within(menu).getByRole('menuitem', { name: englishCommon.theme.toggle })).toBeInTheDocument();
    // The sign-in comes back to where the visitor stands, as the row's does.
    expect(within(menu).getByRole('menuitem', { name: englishCommon.auth.login })).toHaveAttribute(
      'href',
      '/auth/login?returnUrl=%2Ftours%2Fxx-test%2Freport%3Fleg%3D2',
    );
    expect(within(menu).queryByRole('menuitem', { name: englishCommon.nav.staff })).not.toBeInTheDocument();

    // The theme item switches the theme and stores a theme: the select event must not reach `toggleTheme`, which would
    // store it as the theme (found on the real hub).
    const before = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    await user.click(within(menu).getByRole('menuitem', { name: englishCommon.theme.toggle }));
    const after = before === 'dark' ? 'light' : 'dark';
    expect(document.documentElement).toHaveClass(after);
    expect(localStorage.getItem('theme')).toBe(after);
    await user.click(menuButton()!);
    const reopened = await screen.findByRole('menu');

    // A parent is a submenu that opens on its own entry first, then its children: the bar's drop down.
    const parent = within(reopened).getByRole('menuitem', { name: 'Training' });
    expect(parent).toHaveAttribute('aria-haspopup', 'menu');
    parent.focus();
    await user.keyboard('{ArrowRight}');
    const submenu = (await screen.findAllByRole('menu')).find((element) => element !== reopened)!;
    expect(
      within(submenu)
        .getAllByRole('menuitem')
        .map((item) => [item.textContent, item.getAttribute('href')]),
    ).toEqual([
      ['Training', '/training'],
      ['Exams', '/training/exams'],
    ]);
  });

  test('signed in, «Menu» offers the back office when the guard would let them in, the profile and the sign-out', async () => {
    stubTheLayout();
    renderShell(signedIn({ isStaff: true }));
    await screen.findByRole('heading', { name: 'A screen' });
    resize(375);

    await userEvent.setup().click(menuButton()!);
    const menu = await screen.findByRole('menu');

    expect(within(menu).getByRole('menuitem', { name: englishCommon.nav.staff })).toHaveAttribute(
      'href',
      '/staff',
    );
    expect(within(menu).getByRole('menuitem', { name: 'Test Member' })).toHaveAttribute('href', '/me');
    expect(within(menu).getByRole('menuitem', { name: englishCommon.auth.logout })).toBeInTheDocument();
    expect(within(menu).queryByRole('menuitem', { name: englishCommon.auth.login })).not.toBeInTheDocument();
    // One language: nothing to choose, so no choice is drawn.
    expect(within(menu).queryByRole('menuitemradio')).not.toBeInTheDocument();
  });
});
