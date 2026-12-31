import { expect, type Page, test } from '@playwright/test';

import { staffBootstrap, stubTheApiAsStaff, stubThePublishedPage } from './fixtures';

/**
 * The tabs on a phone (note 2026-12-30-le-schede-sul-telefono).
 *
 * Atmosphere keeps every tab on one line, as wide as its words: the page of an event, with eight tabs and more, pushed
 * the whole document sideways at 375 pixels. The rule is one, in `styles/index.css`, for every strip of tabs of the site,
 * and it is geometry: jsdom loads no stylesheet, so it is here and not in a unit test.
 */

const sidewaysScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const staffOf = (department: string, ...names: string[]) => ({
  ...staffBootstrap,
  user: { ...staffBootstrap.user, departments: [department] },
  permissions: names.map((name) => ({
    name,
    department,
    resourceScope: null,
    fir: null,
    fromOutside: false,
  })),
});

/** An event over, with slots and a roster, read by whoever may do everything on it: every tab its page can have. */
const event = {
  id: 7,
  ownerDepartment: 'ED',
  slug: 'night-flight',
  kind: 'rfo',
  publicSlots: true,
  privateSlots: true,
  hasRoster: true,
  wholeDivision: false,
  inPerson: false,
  organizer: 'Division',
  externalUrl: null,
  title: { en: 'Night flight', it: 'Volo di notte' },
  summary: { en: 'Flown for a test.', it: 'Volato per una prova.' },
  venue: null,
  body: { schemaVersion: 1, sections: [] },
  bannerMediaId: null,
  visibleFromUtc: null,
  bookingOpensAtUtc: null,
  startsAtUtc: '2026-11-21T16:00:00Z',
  endsAtUtc: '2026-11-21T22:00:00Z',
  status: 'Published',
  publishedAt: '2026-11-01T00:00:00Z',
  visibility: 'Public',
  state: 'Ended',
  cancelledAt: null,
  cancellationNote: null,
  updatedAt: '2026-11-01T00:00:00Z',
  rowVersion: '2026-11-01T00:00:00Z',
  shiftMinutes: null,
  restrictedWindowHours: null,
  restrictedMaxPerWindow: null,
  restrictedMaxPerEvent: null,
  actions: {
    canEdit: true,
    canDelete: true,
    canPublish: true,
    canCancel: true,
    canDuplicate: true,
    canReadRoutes: true,
    canWriteRoutes: true,
    canReadBookings: true,
    canWriteBookings: true,
    canReadAtc: true,
    canReadGates: true,
    canReadReports: true,
  },
};

const tour = {
  id: 7,
  ownerDepartment: 'FOD',
  isTemplate: false,
  slug: 'alpine-loop',
  kind: 'Sequential',
  title: { en: 'Alpine loop', it: 'Anello alpino' },
  summary: { en: 'Flown for a test.', it: 'Volato per una prova.' },
  briefing: { schemaVersion: 1, sections: [] },
  coverMediaId: null,
  bannerMediaId: null,
  status: 'Published',
  publishedAt: '2026-11-01T00:00:00Z',
  state: 'Open',
  isPublic: true,
  isHidden: false,
  showPreview: false,
  purgedAt: null,
  releaseAt: '2026-11-01T00:00:00Z',
  closeAt: null,
  reportWindowDays: 7,
  progression: 'FlyAhead',
  hubRotationOrder: null,
  requiresProcedures: false,
  dailyLegLimit: null,
  minPilotRating: null,
  referenceAircraftIcao: null,
  requiredNm: null,
  allowedAircraft: { types: [], groupIds: [] },
  awardId: null,
  updatedAt: '2026-11-01T00:00:00Z',
  rowVersion: '2026-11-01T00:00:00Z',
  parentTourId: null,
  requiredSubtours: null,
  releaseFromParent: false,
  closeFromParent: false,
  openGoal: null,
  openGoalParameters: null,
};

const noRows = { items: [], page: 1, pageSize: 25, total: 0 };

async function answer(page: Page, address: string, body: unknown): Promise<void> {
  await page.route(address, (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) }),
  );
}

async function openTheEvent(page: Page, tab?: string): Promise<void> {
  await stubTheApiAsStaff(page, staffOf('ED', 'Events.View', 'Events.Edit', 'Events.Publish'));
  await answer(page, '**/api/events/**', noRows);
  await answer(page, '**/api/events/kind-presets', []);
  await answer(page, '**/api/events/events/7', event);
  // The gates of its flights (8.4), at one airport with a name as long as they come. Whole, as the server sends it: the board of the stands
  // (8.5) and the proposal (8.6) read the stands too.
  const airport = {
    icao: 'XXAA',
    name: 'Example City International Airport',
    fir: 'XXXX',
    flights: 0,
    withoutGate: 0,
    withWarnings: 0,
    stands: 1,
    canEdit: true,
  };
  await answer(page, '**/api/events/gates/events/7', {
    id: 7,
    slug: event.slug,
    title: event.title,
    state: event.state,
    startsAtUtc: event.startsAtUtc,
    endsAtUtc: event.endsAtUtc,
    flights: 0,
    withoutGate: 0,
    withWarnings: 0,
    airports: [airport],
  });
  await answer(page, '**/api/events/gates/events/7/airports/XXAA', {
    airport,
    flights: [],
    stands: [{ name: 'A1', size: 'C', use: null, closed: false }],
    closures: [],
    proposalFingerprint: null,
  });
  await page.goto(`/staff/events/7${tab === undefined ? '' : `?tab=${tab}`}`);
}

async function openTheTour(page: Page): Promise<void> {
  await stubTheApiAsStaff(page, staffOf('FOD', 'Tours.View', 'Tours.Edit'));
  await answer(page, '**/api/flightops/**', noRows);
  await answer(page, '**/api/awards**', noRows);
  await answer(page, '**/api/flightops/tours/ratings', []);
  await answer(page, '**/api/flightops/tours/7', tour);
  await answer(page, '**/api/flightops/tours/7/legs', {
    tourId: 7,
    legs: [],
    totalNm: 0,
    totalEstimatedMinutes: null,
  });
  await answer(page, '**/api/flightops/tours/7/effective-rules', []);
  await page.goto('/staff/tours/7');
}

async function openTheStands(page: Page): Promise<void> {
  await stubTheApiAsStaff(page, staffOf('ED', 'EventGates.View', 'EventGates.Edit'));
  await answer(page, '**/api/events/**', noRows);
  await answer(page, '**/api/events/stand-airports', {
    hasSource: true,
    canEdit: true,
    canViewSizes: true,
    canEditSizes: true,
    airports: [],
  });
  await page.goto('/staff/events/stands');
}

/** A page of the site with the Tabs block: its labels are whatever an editor wrote, one of them longer than a phone. */
async function openTheBlock(page: Page): Promise<void> {
  const labels = [
    'Pilots',
    'Controllers',
    'Everything a member needs to know before the first flight of the season',
    'Trainers',
  ];
  await stubThePublishedPage(page, 'tabs', {
    schemaVersion: 1,
    sections: [
      {
        id: 's1',
        background: 'none',
        padding: 'md',
        width: 'default',
        columns: '12',
        blocks: [
          {
            id: 'b1',
            type: 'tabs',
            column: 0,
            props: {
              tabs: labels.map((en) => ({ label: { en, it: en }, body: { en: 'Words.', it: 'Parole.' } })),
            },
          },
        ],
      },
    ],
  });
  await page.goto('/tabs');
}

/** The tabs that stand out of the screen or of their strip. Read in one go: the page above the strip may still be settling. */
const tabsOut = (page: Page) =>
  page.evaluate(() => {
    const strip = document.querySelector('[role="tablist"]')!;
    const around = strip.getBoundingClientRect();
    return [...strip.querySelectorAll('[role="tab"]')]
      .filter((tab) => {
        const box = tab.getBoundingClientRect();
        return (
          box.left < Math.max(0, around.left) ||
          box.right > Math.min(document.documentElement.clientWidth, around.right) ||
          box.top < around.top ||
          box.bottom > around.bottom
        );
      })
      .map((tab) => tab.textContent);
  });

const pages = [
  { name: 'the page of an event', open: openTheEvent, tabs: 11 },
  { name: 'the editor of a tour', open: openTheTour, tabs: 6 },
  { name: 'the stands', open: openTheStands, tabs: 2 },
  { name: 'the Tabs block', open: openTheBlock, tabs: 4 },
];

for (const width of [320, 375]) {
  for (const { name, open, tabs: least } of pages) {
    test(`at ${width} px ${name} has every tab on the screen, and does not scroll sideways`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      await open(page);

      const strip = page.getByRole('tablist').first();
      await expect(strip).toBeVisible();
      const tabs = strip.getByRole('tab');
      expect(await tabs.count()).toBeGreaterThanOrEqual(least);

      expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);

      // Inside the strip as well as inside the screen: a second line does not hang out of a strip one line tall.
      expect(await tabsOut(page)).toEqual([]);
    });
  }
}

/** The selected tab, whole, on the screen. */
async function expectSelectedInView(page: Page, name: string): Promise<void> {
  const tab = page.getByRole('tablist').first().getByRole('tab', { selected: true });
  await expect(tab).toHaveText(name);
  await expect(tab).toBeInViewport({ ratio: 1 });
}

test.describe('with a finger', () => {
  test.use({ hasTouch: true });

  for (const { name, open, width } of [
    { name: 'the page of an event', open: openTheEvent, width: 320 },
    { name: 'the page of an event', open: openTheEvent, width: 375 },
    { name: 'the editor of a tour', open: openTheTour, width: 320 },
    { name: 'the editor of a tour', open: openTheTour, width: 375 },
  ]) {
    test(`at ${width} px a tap opens every tab of ${name}, and none scrolls sideways`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await open(page);
      const tabs = page.getByRole('tablist').first().getByRole('tab');
      await expect(tabs.first()).toBeVisible();

      for (const label of await tabs.allTextContents()) {
        await tabs.getByText(label, { exact: true }).tap();
        await expectSelectedInView(page, label);
        await expect(page.getByRole('tabpanel').first()).toBeVisible();
        expect.soft(await sidewaysScroll(page), label).toBeLessThanOrEqual(0);
      }
    });
  }
});

test('the arrows move through the tabs from one line to the next, and the one they reach is on the screen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await openTheEvent(page);
  const tabs = page.getByRole('tablist').first().getByRole('tab');
  await expect(tabs.first()).toBeVisible();
  const labels = await tabs.allTextContents();

  await tabs.first().focus();
  for (const label of labels.slice(1)) {
    await page.keyboard.press('ArrowRight');
    await expectSelectedInView(page, label);
    await expect(tabs.getByText(label, { exact: true })).toBeFocused();
  }

  await page.keyboard.press('Home');
  await expectSelectedInView(page, labels[0]!);
});

test('an address that opens the last tab finds it selected, on the screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openTheEvent(page, 'reports');

  await expect(page.getByRole('tab', { selected: true })).toBeInViewport({ ratio: 1 });
  expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
});

test('where the tabs fit on one line the strip is as tall as it always was', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openTheEvent(page);

  const strip = page.getByRole('tablist').first();
  await expect(strip).toBeVisible();
  expect((await strip.boundingBox())!.height).toBe(40);
});
