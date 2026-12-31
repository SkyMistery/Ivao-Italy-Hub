import { expect, type Page, test } from '@playwright/test';

import { oneLink, stubTheApiAsStaff } from './fixtures';
import { englishCommon } from './locales';

/**
 * The back office on a phone (note 2026-12-29-il-menu-dello-staff-sul-telefono).
 *
 * Two defects of its frame, seen on every list at 375 pixels: the menu started open beside the page and left it 87 of
 * them, and the row of page numbers pushed the whole document sideways. All of it is geometry and focus in a real
 * browser — jsdom loads no stylesheet and answers "no" to every media query — so it is here and not in a unit test.
 */

const PHONE = { width: 375, height: 800 };

/** A list in the middle of many pages: both «…» are drawn, and «Previous» and «Next» are both live. */
const manyLinks = { ...oneLink, page: 5, total: 240 };

const { staff: menuName, collapse, expand } = englishCommon.nav.sidebar;

const menuButton = (page: Page) => page.getByRole('button', { name: menuName, exact: true });
const menu = (page: Page) => page.getByRole('dialog', { name: menuName, exact: true });
const linksHeading = (page: Page) => page.getByRole('heading', { name: englishCommon.links.title });

const sidewaysScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test.beforeEach(async ({ page }) => {
  await stubTheApiAsStaff(page);
  await page.route('**/api/links**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(manyLinks) }),
  );

  page.on('pageerror', (error) => {
    throw new Error(`The page threw: ${error.message}`);
  });
});

/** Moves inside the application: loading the page again would start the sidebar over. */
async function goInside(page: Page, address: string) {
  await page.evaluate((to) => window.history.pushState({}, '', to), address);
}

test('on a phone the page has the screen: the menu is a button, and nothing stands beside the list', async ({
  page,
}) => {
  await page.setViewportSize(PHONE);
  await page.goto('/staff/links');
  await expect(linksHeading(page)).toBeVisible();

  const main = await page.locator('main').boundingBox();
  expect(main!.x).toBe(0);
  expect(main!.width).toBe(PHONE.width);

  await expect(page.getByRole('complementary')).toHaveCount(0);
  await expect(menuButton(page)).toBeInViewport();
  await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
});

for (const width of [320, 375]) {
  test(`at ${width} px a list of many pages does not scroll the document sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/staff/links?page=5');
    await expect(page.getByRole('cell', { name: 'Discord', exact: true })).toBeVisible();

    expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);

    // By the words, which a screen reader still gets when only the chevron is drawn.
    const pages = page.getByRole('navigation', { name: englishCommon.list.pages.label });
    const button = (name: string) => pages.getByRole('button', { name, exact: true });
    const { previous, next } = englishCommon.list.pages;
    for (const name of [previous, '5', next]) {
      await expect(button(name)).toBeEnabled();
    }

    // The three boxes in one go: the web fonts arrive after the first drawing, a line above the list wraps, and a box read
    // before it and one read after are 20 pixels apart on a row that is straight.
    const boxes = await button(previous)
      .or(button('5'))
      .or(button(next))
      .evaluateAll((buttons) =>
        buttons.map((one) => {
          const { left, right, top } = one.getBoundingClientRect();
          return { left, right, top: Math.round(top) };
        }),
      );
    expect(boxes).toHaveLength(3);
    for (const box of boxes) {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
    }
    expect(new Set(boxes.map((box) => box.top)).size).toBe(1);

    await button(next).click();
    await expect(page).toHaveURL(/[?&]page=6/);
  });
}

test('an entry chosen in the menu leaves you on its page, with the menu gone', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/staff/links');
  await menuButton(page).click();

  // The panel is over the page and holds the focus, on its own first button.
  await expect(menu(page)).toBeVisible();
  await expect(menu(page).getByRole('button', { name: collapse })).toBeFocused();

  // Another group first: the headings open in here as they do beside the page.
  await menu(page).getByRole('button', { name: englishCommon.departments.ED }).click();
  await menu(page)
    .getByRole('link', { name: new RegExp(`^${englishCommon.media.title}`) })
    .click();

  await expect(page).toHaveURL(/\/staff\/media/);
  await expect(menu(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: englishCommon.media.title })).toBeInViewport();
  await expect(menuButton(page)).toBeFocused();
  expect((await page.locator('main').boundingBox())!.width).toBe(PHONE.width);
});

test('the entry of the page you are already on closes the menu as well', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('/staff/links');
  await menuButton(page).click();

  // By its address: the fixture's entry has no label, only a key.
  await menu(page).locator('a[href="/staff/links"]').click();

  await expect(menu(page)).toHaveCount(0);
  await expect(linksHeading(page)).toBeVisible();
  await expect(menuButton(page)).toBeFocused();
});

test('Enter opens the menu, Tab stays in it, and every way of closing it gives the focus back', async ({
  page,
}) => {
  await page.setViewportSize(PHONE);
  await page.goto('/staff/links');

  await menuButton(page).focus();
  await page.keyboard.press('Enter');
  await expect(menu(page).getByRole('button', { name: collapse })).toBeFocused();

  // Backwards from the first is the last of the panel, not the page behind it.
  await page.keyboard.press('Shift+Tab');
  await expect(menu(page).locator(':focus')).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(menu(page)).toHaveCount(0);
  await expect(menuButton(page)).toBeFocused();

  // A press on what is left of the page beside the panel.
  await menuButton(page).click();
  await expect(menu(page)).toBeVisible();
  await page.mouse.click(PHONE.width - 10, 400);
  await expect(menu(page)).toHaveCount(0);
  await expect(menuButton(page)).toBeFocused();

  await menuButton(page).click();
  await menu(page).getByRole('button', { name: collapse }).click();
  await expect(menu(page)).toHaveCount(0);
  await expect(menuButton(page)).toBeFocused();
});

test('from 768 pixels up the panel stands beside the page, open, as it always did', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/staff/links');
  await expect(linksHeading(page)).toBeVisible();

  await expect(page.getByRole('button', { name: collapse })).toBeVisible();
  await expect(menuButton(page)).toHaveCount(0);
  expect((await page.getByRole('complementary').boundingBox())!.width).toBe(288);

  await page.setViewportSize({ width: 767, height: 900 });
  await expect(menuButton(page)).toBeVisible();
  await expect(page.getByRole('complementary')).toHaveCount(0);
});

test('a window made wide with the menu open is a page that answers, with the panel beside it', async ({
  page,
}) => {
  await page.setViewportSize(PHONE);
  await page.goto('/staff/links');
  await menuButton(page).click();
  await expect(menu(page)).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(menu(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: collapse })).toBeVisible();

  // Nothing of the dialog is left over the page.
  await page.getByRole('link', { name: englishCommon.links.create }).first().click();
  await expect(page).toHaveURL(/\/staff\/links\/new/);
});

test('the editor shuts the panel and gives it back, whatever the window does meanwhile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/staff/links');
  await expect(page.getByRole('button', { name: collapse })).toBeVisible();

  await goInside(page, '/staff/content/1');
  const components = page.getByRole('heading', { name: englishCommon.content.editor.components });
  await expect(components).toBeVisible();
  await expect(page.getByRole('button', { name: expand })).toBeVisible();

  // Narrow and wide again while writing: still shut.
  await page.setViewportSize(PHONE);
  await expect(menuButton(page)).toBeVisible();
  await expect(menu(page)).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole('button', { name: expand })).toBeVisible();

  // Left on the narrow window: the panel given back does not come over the page...
  await page.setViewportSize(PHONE);
  await page.goBack();
  await expect(linksHeading(page)).toBeVisible();
  await expect(menuButton(page)).toBeVisible();
  await expect(menu(page)).toHaveCount(0);

  // ...and is there, open, when there is room for it.
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole('button', { name: collapse })).toBeVisible();
});
