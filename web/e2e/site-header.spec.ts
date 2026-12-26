import { expect, type Page, test } from '@playwright/test';

import { anonymousBootstrap, stubTheApi } from './fixtures';
import { englishCommon } from './locales';

/**
 * The site's bar on a narrow screen (issue #381, note 2026-10-24-il-menu-del-sito-sul-telefono).
 *
 * Below the width its one row asks for, the page used to scroll sideways and «Sign in with IVAO» sat off screen. Now the
 * bar folds into the mark and «Menu» where the row does not fit — measured in the browser, so these widths are the ones
 * people have (a phone, a tablet, the common laptop, a wide desktop) and not a breakpoint of the code.
 */

/** A menu as long as a division's real one: eight entries, one of them a parent, wider than 1280 px with the tools. */
const longMenu = {
  ...anonymousBootstrap,
  navigation: {
    ...anonymousBootstrap.navigation,
    public: [
      ...anonymousBootstrap.navigation.public,
      {
        key: null,
        path: '/getting-started',
        label: { en: 'Getting started', it: 'Come si comincia' },
        children: [],
      },
      {
        key: null,
        path: '/calendar',
        label: { en: 'Calendar of the division', it: 'Calendario' },
        children: [],
      },
      { key: null, path: '/events', label: { en: 'Events and fly-ins', it: 'Eventi' }, children: [] },
      { key: null, path: '/tours', label: { en: 'Tours of the division', it: 'Tour' }, children: [] },
      { key: null, path: '/training', label: { en: 'Training and exams', it: 'Formazione' }, children: [] },
    ],
  },
};

test.beforeEach(async ({ page }) => {
  await stubTheApi(page);
  page.on('pageerror', (error) => {
    throw new Error(`The page threw: ${error.message}`);
  });
});

const sidewaysScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

const menuButton = (page: Page) => page.getByRole('button', { name: englishCommon.nav.menu });

/** The sign-in on the bar, or in «Menu» when the bar is folded: either way on screen, inside the window. */
async function signInIsReachable(page: Page, width: number) {
  const onTheBar = page.locator('header').getByRole('link', { name: englishCommon.auth.login });
  const sign = (await onTheBar.count()) > 0 ? onTheBar : await openTheMenuAndFind(page);
  await expect(sign).toBeVisible();
  const box = await sign.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x + box!.width).toBeLessThanOrEqual(width);
  expect(await sign.getAttribute('href')).toMatch(/^\/auth\/login\?returnUrl=/);
}

async function openTheMenuAndFind(page: Page) {
  await menuButton(page).click();
  return page.getByRole('menu').getByRole('menuitem', { name: englishCommon.auth.login });
}

test('on a phone the page does not scroll sideways, and the sign-in and the entries are in «Menu»', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await expect(menuButton(page)).toBeVisible();

  expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0);

  await signInIsReachable(page, 375);

  // A parent is a submenu, and its child navigates.
  await page.getByRole('menu').getByRole('menuitem', { name: 'About', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Team', exact: true }).click();
  await expect(page).toHaveURL(/\/about\/team$/);
  await expect(page.getByRole('menu')).toHaveCount(0);
});

test('«Menu» answers the keyboard: Enter opens it, the arrows walk it, Escape closes it on the button', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');

  const button = menuButton(page);
  await button.focus();
  await page.keyboard.press('Enter');
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();

  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'About', exact: true })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(button).toBeFocused();
});

test('the language chosen in «Menu» is the language of the menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');

  await menuButton(page).click();
  await page.getByRole('menuitemradio', { name: /^(Italian|italiano)$/i }).click();

  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(
    page.getByRole('menu').getByRole('menuitem', { name: 'Chi siamo', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('menuitemradio', { name: /^(Italian|italiano)$/i })).toBeChecked();
});

for (const width of [768, 1024, 1280]) {
  test(`at ${width} px a long menu does not push the page sideways, and the sign-in is on screen`, async ({
    page,
  }) => {
    await page.route('**/api/me', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(longMenu) }),
    );
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.getByText('IVAO Example').first()).toBeVisible();

    expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
    await signInIsReachable(page, width);
  });
}

test('on a wide desktop the row is all there, and it folds and unfolds with the window', async ({ page }) => {
  await page.route('**/api/me', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(longMenu) }),
  );
  await page.setViewportSize({ width: 1920, height: 900 });
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Main' });
  await expect(navigation.getByText('Training and exams', { exact: true })).toBeVisible();
  await expect(menuButton(page)).toHaveCount(0);
  expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
  await signInIsReachable(page, 1920);

  await page.setViewportSize({ width: 375, height: 800 });
  await expect(menuButton(page)).toBeVisible();
  expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);

  await page.setViewportSize({ width: 1920, height: 900 });
  await expect(navigation.getByText('Training and exams', { exact: true })).toBeVisible();
  await expect(menuButton(page)).toHaveCount(0);
});
