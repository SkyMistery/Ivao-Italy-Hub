import { expect, test, type Locator, type Page } from '@playwright/test';

import { oneTemplate, stubTheApiAsStaff, stubTheBlockData, stubThePublishedPage } from './fixtures';
import { englishCommon } from './locales';

/**
 * The side bands of a page (design of phase 7, §5.4), in a browser: beside the page from 1600 pixels of page, each 20 rem
 * wide and kept in view; gone at 1200 and on paper; and one added from the editor's page panel, holding data blocks
 * only, saved with its `region`.
 *
 * In a browser because all of it is layout: a container query on the width of the page, three columns, a sticky band.
 */

const bands = englishCommon.blocks.bands;
const editor = englishCommon.content.editor;
const SLUG = 'beside';
const ONE_BAND = 'beside-one';

const en = (value: string) => ({ en: value, it: value });

const stats = (id: string, metric: string) => ({
  id,
  type: 'stats',
  version: 1,
  props: { columns: 3, metrics: [{ metric }] },
});

const band = (id: string, region: 'start' | 'end', blocks: unknown[]) => ({
  id,
  region,
  layout: 'stacked',
  background: 'muted',
  padding: 'md',
  width: 'default',
  blocks,
  sections: [],
});

const body = {
  schemaVersion: 1,
  sections: [
    band('s_left', 'start', [stats('b_left', 'knownMembers')]),
    {
      id: 's_page',
      layout: 'stacked',
      background: 'none',
      padding: 'md',
      width: 'full',
      blocks: [
        { id: 'b_heading', type: 'heading', version: 1, props: { level: 1, text: en('The page itself') } },
      ],
      sections: [],
    },
    band('s_right', 'end', [stats('b_right', 'staffMembers')]),
  ],
};

const figures = {
  metrics: [
    { metric: 'knownMembers', value: 1284 },
    { metric: 'staffMembers', value: 37 },
  ],
};

async function boxOf(locator: Locator) {
  const box = await locator.boundingBox();
  expect(box, 'the element is not laid out at all').not.toBeNull();
  return box!;
}

test.describe('on the site', () => {
  test.beforeEach(async ({ page }) => {
    await stubThePublishedPage(page, SLUG, body);
    await stubTheBlockData(page, 'stats', figures);

    page.on('pageerror', (error) => {
      throw new Error(`The page threw: ${error.message}`);
    });
  });

  const left = (page: Page) => page.getByRole('complementary', { name: bands.start });
  const right = (page: Page) => page.getByRole('complementary', { name: bands.end });

  test('at 1700 pixels the bands stand beside the page, 20 rem each, and stay in view', async ({ page }) => {
    await page.setViewportSize({ width: 1700, height: 900 });
    await page.goto(`/${SLUG}`);

    await expect(left(page)).toBeVisible();
    await expect(right(page)).toBeVisible();

    const heading = await boxOf(page.getByRole('heading', { name: 'The page itself' }));
    const start = await boxOf(left(page));
    const end = await boxOf(right(page));

    // 20 rem each, at the root size of 16 pixels.
    expect(start.width).toBeCloseTo(320, 0);
    expect(end.width).toBeCloseTo(320, 0);
    // Left, middle, right, on one line.
    expect(start.x + start.width).toBeLessThanOrEqual(heading.x);
    expect(end.x).toBeGreaterThanOrEqual(heading.x + heading.width);
    expect(end.y).toBeCloseTo(start.y, 0);

    // A `full` section of the page goes from edge to edge of the middle column, not of the window (answer 10).
    const full = await boxOf(
      page.locator('section').filter({ has: page.getByRole('heading', { name: 'The page itself' }) }),
    );
    expect(full.x).toBeCloseTo(start.x + start.width, 0);
    expect(full.x + full.width).toBeCloseTo(end.x, 0);

    await expect(left(page)).toHaveCSS('position', 'sticky');
    await expect(right(page).getByText('1,284')).toBeVisible();

    await page.screenshot({ path: 'test-results/side-bands-1700.png', fullPage: true });
  });

  test('with one band only, the page stands where it stands with two, as wide and centred', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1700, height: 900 });

    const pageSection = () =>
      boxOf(page.locator('section').filter({ has: page.getByRole('heading', { name: 'The page itself' }) }));

    await page.goto(`/${SLUG}`);
    await expect(right(page)).toBeVisible();
    const withTwo = await pageSection();

    // The same page without its left band: the stubs again, since a stub of the whole API answers before the earlier ones.
    await page.unrouteAll({ behavior: 'wait' });
    await stubThePublishedPage(page, ONE_BAND, { ...body, sections: body.sections.slice(1) });
    await stubTheBlockData(page, 'stats', figures);
    await page.goto(`/${ONE_BAND}`);
    await expect(right(page)).toBeVisible();
    await expect(left(page)).toHaveCount(0);
    const withOne = await pageSection();

    // The empty column keeps its 20 rem: the page neither grows into it nor slides off the centre.
    expect(withOne.x).toBeCloseTo(withTwo.x, 0);
    expect(withOne.width).toBeCloseTo(withTwo.width, 0);
  });

  test('at 1200 pixels there are no bands, and the page is the one it was', async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.goto(`/${SLUG}`);

    await expect(page.getByRole('heading', { name: 'The page itself' })).toBeVisible();
    await expect(left(page)).toBeHidden();
    await expect(right(page)).toBeHidden();
    await expect(page.getByText('1,284').first()).toBeHidden();

    // The page section takes the whole width it is given.
    const full = await boxOf(
      page.locator('section').filter({ has: page.getByRole('heading', { name: 'The page itself' }) }),
    );
    expect(full.width).toBeGreaterThan(1100);
  });

  test('on paper there are no bands', async ({ page }) => {
    await page.setViewportSize({ width: 1700, height: 900 });
    await page.goto(`/${SLUG}`);
    await expect(right(page)).toBeVisible();

    await page.emulateMedia({ media: 'print' });
    await expect(left(page)).toBeHidden();
    await expect(right(page)).toBeHidden();
    await expect(page.getByRole('heading', { name: 'The page itself' })).toBeVisible();

    await page.emulateMedia({ media: 'screen' });
    await expect(right(page)).toBeVisible();
  });
});

const aPage = {
  ...oneTemplate,
  id: 7,
  kind: 'Page',
  slug: 'welcome',
  path: 'welcome',
  ownerDepartment: 'ED',
  visibility: 'Public',
  isTemplate: false,
  publishedAt: null,
  draftFromFile: false,
  title: { en: 'Welcome', it: 'Benvenuti' },
  rowVersion: '2026-12-07T10:00:00',
  body: {
    schemaVersion: 1,
    sections: [
      {
        id: 'sec-intro',
        layout: 'stacked',
        background: 'none',
        padding: 'md',
        width: 'default',
        blocks: [
          { id: 'blk-heading', type: 'heading', version: 1, props: { level: 2, text: en('A heading') } },
        ],
        sections: [],
      },
    ],
  },
};

interface Written {
  body: { sections: { region?: string | null; blocks: { type: string }[] }[] };
}

test('a band is added from the page panel, takes a data block only, and is saved with its region', async ({
  page,
}) => {
  await stubTheApiAsStaff(page);
  await stubTheBlockData(page, 'stats', figures);
  page.on('pageerror', (error) => {
    throw new Error(`The page threw: ${error.message}`);
  });

  const writes: Written[] = [];
  let current: Record<string, unknown> = aPage;
  await page.route('**/api/content/7', async (route) => {
    if (route.request().method() === 'PUT') {
      const written = route.request().postDataJSON() as Written;
      writes.push(written);
      current = { ...current, ...written, rowVersion: `2026-12-07T10:00:0${writes.length}` };
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(current) });
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/staff/content/7');

  await page.getByRole('button', { name: editor.addBand.end }).click();

  // Drawn after the page, under its label, and picked: the palette adds to it, and offers data blocks only.
  const drawn = page.locator('[data-band="end"]');
  await expect(drawn).toContainText(bands.composing.end);
  await expect(
    page.getByRole('button', { name: englishCommon.blocks.heading.label, exact: true }),
  ).toBeDisabled();

  await page.getByRole('button', { name: englishCommon.blocks.stats.label }).click();
  await expect(drawn.getByText('1,284')).toBeVisible();

  // A heading dragged from the palette lights the places of the page, never those of the band, which would refuse it.
  await page.getByText('A heading').click();
  const heading = page.getByRole('button', { name: englishCommon.blocks.heading.label, exact: true });
  await expect(heading).toBeEnabled();
  await heading.scrollIntoViewIfNeeded();
  const from = await boxOf(heading);
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + from.width / 2 + 200, from.y + from.height / 2 + 40, { steps: 8 });
  const preview = page.getByRole('region', { name: editor.preview });
  await expect(preview.locator('[data-drop-index]:visible').first()).toBeVisible();
  await expect(drawn.locator('[data-drop-index]:visible')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.mouse.up();

  await page.getByRole('button', { name: editor.saveDraft }).click();
  await expect.poll(() => writes.at(-1)?.body.sections.at(-1)?.region).toBe('end');
  expect(
    writes
      .at(-1)
      ?.body.sections.at(-1)
      ?.blocks.map((block) => block.type),
  ).toEqual(['stats']);

  await page.screenshot({ path: 'test-results/side-bands-editor.png', fullPage: true });
});
