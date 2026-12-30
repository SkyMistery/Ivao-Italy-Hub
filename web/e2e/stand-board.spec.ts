import { type Page, expect, test } from '@playwright/test';

import { measureContrast } from './contrast';
import { stubTheApiAsStaff } from './fixtures';
import { ICAO, evening, gatesBootstrap } from './standBoardData';

/**
 * The board of the stands of an airport at an event (8.5), in a browser: jsdom has no geometry, and where a block is, is what the board says.
 * Its server is a stand-in; the round on the real one is `full/events-gates.spec.ts`.
 */

const words = { board: `Board of the stands of ${ICAO}`, skip: /^Skip the board/ };

async function open(page: Page, stands = 40, flights = 60) {
  const { head, board } = evening(stands, flights);
  await stubTheApiAsStaff(page, gatesBootstrap);
  const answer = (address: string, body: unknown) =>
    page.route(address, (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) }),
    );
  await answer(`**/api/events/gates/events/${head.id}`, head);
  await answer(`**/api/events/gates/events/${head.id}/airports/${ICAO}`, board);
  await answer('**/api/events/gates/closures?**', {
    items: board.closures,
    page: 1,
    pageSize: 25,
    total: board.closures.length,
  });
  await page.goto(`/staff/events/gates/${head.id}?airport=${ICAO}`);
}

const boardOf = (page: Page) => page.getByRole('region', { name: words.board });
const block = (page: Page, callsign: string) =>
  boardOf(page).getByRole('link', { name: new RegExp(`^${callsign} `) });

async function boxOf(page: Page, callsign: string) {
  const box = await block(page, callsign).boundingBox();
  expect(box, callsign).not.toBeNull();
  return box!;
}

test('no block hides another, three on one stand included', async ({ page }) => {
  await open(page);
  await expect(block(page, 'XED107')).toBeVisible();

  // The three on one stand share their hours and not their place.
  const [one, two, three] = [
    await boxOf(page, 'XED107'),
    await boxOf(page, 'XEA108'),
    await boxOf(page, 'XEB109'),
  ];
  expect(two.y).toBeGreaterThanOrEqual(one.y + one.height);
  expect(three.y).toBeGreaterThanOrEqual(two.y + two.height);
  expect(two.x).toBeLessThan(one.x + one.width);

  const boxes = await boardOf(page)
    .getByRole('link')
    .evaluateAll((links) =>
      links.map((link) => {
        const { left, right, top, bottom } = link.getBoundingClientRect();
        return { said: link.getAttribute('aria-label'), left, right, top, bottom };
      }),
    );
  for (const [index, first] of boxes.entries()) {
    for (const second of boxes.slice(index + 1)) {
      const covered =
        first.left < second.right - 1 &&
        second.left < first.right - 1 &&
        first.top < second.bottom - 1 &&
        second.top < first.bottom - 1;
      expect(covered, `${first.said} is over ${second.said}`).toBe(false);
    }
  }
});

for (const language of ['en', 'it']) {
  test.describe(language, () => {
    test.use({ locale: language });
    test(`a flight of half an hour, or of five minutes, has room for its callsign and its word`, async ({
      page,
    }) => {
      await open(page);
      const links = page.getByRole('region').first().getByRole('link');
      await expect(links.first()).toHaveText(language === 'it' ? /Confermato/ : /Confirmed/);

      const cut = await links.evaluateAll((all) =>
        all.flatMap((link) =>
          [...link.querySelectorAll('.truncate')]
            .filter((text) => text.scrollWidth > text.clientWidth)
            .map((text) => text.textContent),
        ),
      );
      expect(cut).toEqual([]);
    });
  });
}

test('the board goes under the title of the page, which stays at the top', async ({ page }) => {
  await open(page);
  const title = page.getByRole('heading', { name: 'Test evening' });
  await expect(boardOf(page)).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect
    .poll(() =>
      title.evaluate((heading) => {
        const { left, top, height } = heading.getBoundingClientRect();
        // The names of the stands are what would come over it: at the left edge of the page, where they are.
        const edge = document.querySelector('[role=region]')!.getBoundingClientRect().left + 5;
        const there = document.elementFromPoint(Math.min(edge, left), top + height / 2);
        return there?.closest('[role=region]') === null;
      }),
    )
    .toBe(true);
});

test('the names and the hours stay in sight, and Enter opens the gate of the block one is on', async ({
  page,
}) => {
  await open(page);
  const last = boardOf(page).getByRole('link').last();
  await last.focus();
  await expect(last).toBeInViewport();

  const board = (await boardOf(page).boundingBox())!;
  const hour = (await boardOf(page).getByText('19:00', { exact: true }).boundingBox())!;
  expect(hour.y - board.y).toBeLessThan(50);

  await block(page, 'XEB101').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/staff\/events\/gates\/7\/flights\/1\?airport=XXA1/);
});

test('the board is passed over with one key, to the list that says the same', async ({ page }) => {
  await open(page);
  const skip = page.getByRole('link', { name: words.skip });
  await skip.focus();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Flights', exact: true })).toBeFocused();
});

test('under 768 pixels there is the list and not the board', async ({ page }) => {
  await page.setViewportSize({ width: 767, height: 900 });
  await open(page);
  await expect(page.getByRole('cell', { name: 'XEB101', exact: true })).toBeVisible();
  await expect(boardOf(page)).toHaveCount(0);

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(boardOf(page)).toBeVisible();
  const sideways = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(sideways).toBe(0);
});

for (const theme of ['light', 'dark'] as const) {
  test(`every word on a block can be read in the ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await open(page);
    await expect(block(page, 'XEB101')).toBeVisible();
    await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);

    const failing = (
      await measureContrast(page, '[role=region] a .truncate, [role=region] li strong')
    ).filter(({ measured, needs }) => measured < needs);
    expect(failing).toEqual([]);
  });
}
