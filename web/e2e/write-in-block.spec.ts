import { expect, test, type Locator, type Page } from '@playwright/test';

import { stubTheApiAsStaff } from './fixtures';
import { englishCommon } from './locales';

/**
 * Writing a block's text where the page draws it (design of phase 7, §3.3–§3.9): the first click picks the block, the
 * second on its text puts the cursor there, and what is typed reaches the panel — which keeps it, the trap of #530 — and goes
 * back with one undo. In a browser, because the keystrokes are ProseMirror's own and jsdom types none of them.
 */

const blocks = englishCommon.blocks;
const editor = englishCommon.content.editor;
const words = englishCommon.form.markdown;

test.beforeEach(async ({ page }) => {
  await stubTheApiAsStaff(page);

  page.on('pageerror', (error) => {
    throw new Error(`The page threw: ${error.message}`);
  });
});

/**
 * A block added from the outline, its first text written in the panel, and the page shown. `more` writes the rest in the
 * panel first: the entry of a list, which a block just added has none of (7.2).
 */
async function addBlock(
  page: Page,
  label: string,
  name: string,
  text: string,
  more: (page: Page) => Promise<void> = () => Promise.resolve(),
): Promise<Locator> {
  await page.goto('/staff/content/1');
  await page.getByRole('button', { name: editor.outline }).click();
  await page.getByRole('button', { name: editor.addSection }).first().click();
  await page.getByRole('searchbox', { name: editor.searchComponents }).fill(label);
  await page.getByRole('button', { name: label, exact: true }).click();

  await more(page);
  const field = panel(page).locator(`[id="${name}.en"]`);
  await field.fill(text);
  await page.getByRole('button', { name: editor.onThePage }).click();
  // A block just added is the one picked: let go of it, so the gesture starts from the beginning.
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-picked][data-pickable="block"]')).toHaveCount(0);
  // The writer is a piece of the bundle of its own, and until it is there a click on a text only picks (§3.9).
  await expect(page.locator('[data-written]').first()).toBeVisible();
  return field;
}

const panel = (page: Page) => page.locator('#content-properties');
const writer = (page: Page) => page.locator('[data-writing] [contenteditable="true"]');

test('a heading: picked, clicked again, written, and the panel keeps what was written', async ({ page }) => {
  const field = await addBlock(page, blocks.heading.label, 'text', 'About');
  const heading = page.getByRole('heading', { name: 'About', exact: true });

  // The first click picks, and writes nothing.
  await heading.click();
  await expect(page.locator('[data-picked][data-pickable="block"]')).toBeVisible();
  await expect(writer(page)).toHaveCount(0);

  // The second, on the text, puts the cursor there.
  await heading.click();
  await expect(writer(page)).toBeFocused();
  await page.keyboard.press('End');
  await page.keyboard.type(' us');
  await page.keyboard.press('Escape');

  await expect(writer(page)).toHaveCount(0);
  await expect(page.locator('[data-picked][data-pickable="block"]')).toBeVisible();
  await expect(field).toHaveValue('About us');

  // Written in the panel after, the page shows it — and what came from the page is still there.
  await field.press('End');
  await field.pressSequentially('!');
  await expect(page.getByRole('heading', { name: 'About us!', exact: true })).toBeVisible();
  await expect(field).toHaveValue('About us!');
});

test('a double click on the text writes at once', async ({ page }) => {
  const field = await addBlock(page, blocks.heading.label, 'text', 'About');

  await page.getByRole('heading', { name: 'About', exact: true }).dblclick();
  await expect(writer(page)).toBeFocused();
  await page.keyboard.press('End');
  await page.keyboard.type(' us');
  await page.keyboard.press('Enter');

  await expect(field).toHaveValue('About us');
});

test('a text with bold and a list written in the page reaches the panel with the right signs', async ({
  page,
}) => {
  const box = await addBlock(page, blocks.text.label, 'markdown', 'One word');
  const text = page.getByText('One word', { exact: true });

  await text.click();
  await text.click();
  await expect(writer(page)).toBeFocused();

  // The first block of the first section has less air above it than the bar is tall, and the preview's frame clips: the bar
  // goes under the block, whole.
  const bar = page.locator('[data-picked] > [data-chrome]').getByRole('toolbar', { name: words.bar });
  const section = page.locator('section').filter({ has: page.locator('[data-picked]') });
  await expect(bar).toBeVisible();
  const [barBox, sectionBox] = await Promise.all([bar.boundingBox(), section.boundingBox()]);
  expect(barBox!.y).toBeGreaterThanOrEqual(sectionBox!.y);

  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('ControlOrMeta+b');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await page.keyboard.type('first');
  await bar.getByRole('button', { name: words.bullets }).click();
  await page.keyboard.press('Enter');
  await page.keyboard.type('second');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');

  await expect(box).toHaveValue('**One word**\n\n- first\n  - second');
  await expect(page.locator('strong', { hasText: 'One word' })).toBeVisible();
});

test('an undo outside the field takes the whole writing back in one step', async ({ page }) => {
  const field = await addBlock(page, blocks.heading.label, 'text', 'About');
  const heading = page.getByRole('heading', { name: 'About', exact: true });

  await heading.click();
  await heading.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' us');
  await page.waitForTimeout(300);
  await page.keyboard.type(' all');
  await page.keyboard.press('Escape');
  await expect(field).toHaveValue('About us all');

  await page.keyboard.press('ControlOrMeta+z');
  await expect(page.getByRole('heading', { name: 'About', exact: true })).toBeVisible();
  await expect(field).toHaveValue('About');

  // The panel was drawn again with what the undo brought back: its next keystroke does not write the undone text again.
  await field.press('End');
  await field.pressSequentially('!');
  await expect(page.getByRole('heading', { name: 'About!', exact: true })).toBeVisible();
});

test('a language still empty does not get the other one’s text', async ({ page }) => {
  await addBlock(page, blocks.heading.label, 'text', 'About us');

  await page
    .getByRole('group', { name: editor.previewLanguage })
    .getByRole('button', { name: 'IT', exact: true })
    .click();
  // The Italian is empty, and drawn with the English, as it always was.
  const heading = page.getByRole('heading', { name: 'About us', exact: true });
  await heading.click();
  await heading.click();

  // The writer starts empty in Italian, and says what the English has.
  await expect(writer(page)).toBeFocused();
  await expect(writer(page)).toHaveText('');
  await page.keyboard.type('Chi siamo');
  await page.keyboard.press('Escape');

  await expect(page.getByRole('heading', { name: 'Chi siamo', exact: true })).toBeVisible();
  await page
    .getByRole('group', { name: editor.previewLanguage })
    .getByRole('button', { name: 'EN', exact: true })
    .click();
  await expect(page.getByRole('heading', { name: 'About us', exact: true })).toBeVisible();
});

const addEntry = (page: Page) =>
  page.getByRole('button', { name: englishCommon.form.addEntry, exact: true }).first().click();

test('the title of a card and its text, written in the page (7.2)', async ({ page }) => {
  const title = await addBlock(page, blocks.cardGrid.label, 'cards.0.title', 'Fly', async (on) => {
    await addEntry(on);
    await panel(on).locator('[id="cards.0.text.en"]').fill('Up there.');
  });
  const text = panel(page).locator('[id="cards.0.text.en"]');
  const heading = page.getByRole('heading', { name: 'Fly', exact: true });

  await heading.click();
  await heading.click();
  await expect(writer(page)).toBeFocused();
  await page.keyboard.press('End');
  await page.keyboard.type(' high');
  await page.keyboard.press('Escape');

  await expect(title).toHaveValue('Fly high');
  await expect(page.getByRole('heading', { name: 'Fly high', exact: true })).toBeVisible();

  // The text is a paragraph: written in it, Enter leaves, as on a line — the page has no line break to give it.
  await page.getByText('Up there.', { exact: true }).click();
  await expect(writer(page)).toBeFocused();
  await page.keyboard.press('End');
  await page.keyboard.type(' And beyond.');
  await page.keyboard.press('Enter');

  await expect(writer(page)).toHaveCount(0);
  await expect(text).toHaveValue('Up there. And beyond.');
  await expect(page.getByText('Up there. And beyond.', { exact: true })).toBeVisible();
});

test('a numbered question: its words written in the page, its number left where it is (7.2)', async ({
  page,
}) => {
  const question = await addBlock(
    page,
    blocks.accordion.label,
    'items.0.question',
    'Is it free',
    async (on) => {
      await panel(on).getByRole('switch', { name: blocks.accordion.fields.numbered }).click();
      await addEntry(on);
    },
  );
  // The row of the question, whatever its name says while it is written.
  const trigger = page.locator('[data-pickable="block"] button[aria-expanded]');
  const words = page.locator('[data-written="items.0.question"]');
  await expect(trigger).toHaveAccessibleName('1. Is it free');

  await trigger.click();
  const before = await trigger.boundingBox();
  // The outline names the entry too: the words in the page are the text that says which field it is.
  await words.click();
  await expect(writer(page)).toBeFocused();

  // ⚠️ The number stays beside the words, on their line, and the words start right after it: in the trigger's row, which
  // pushes its children apart, they stood in the middle (`WRITTEN_QUESTION`).
  const [row, field] = await Promise.all([trigger.boundingBox(), writer(page).boundingBox()]);
  expect(row!.height).toBeCloseTo(before!.height, 0);
  expect(field!.x - row!.x).toBeLessThan(40);

  // A space and the arrows are the writer's, not the question's button: the answer stays closed.
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type(' of charge?');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Escape');

  await expect(question).toHaveValue('Is it free of charge?');
  await expect(trigger).toHaveAccessibleName('1. Is it free of charge?');
});
