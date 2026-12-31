import { expect, test, type Page } from '@playwright/test';

import { oneTemplate, staffBootstrap, stubTheApiAsStaff } from './fixtures';
import { englishCommon } from './locales';

/**
 * «Translate what is missing» and the writer's «Translate from …» (design of phase 7, §3.5, §4.1, §4.6), in a browser: a page
 * written in Italian and not yet in English, translated in one press — the title in the panel, a heading and a Markdown
 * text on the page — as one step one undo takes back; and a heading translated from the writer in the page. The hub's
 * `POST /api/translate` is answered here, by a translator that knows four phrases: nothing leaves the test.
 */

const editor = englishCommon.content.editor;
const missing = editor.translateMissing;

/** A coordinator of an installation that translates, holding `Content.Translate`. */
const translatingStaff = {
  ...staffBootstrap,
  translation: true,
  permissions: [...staffBootstrap.permissions, { name: 'Content.Translate', department: 'ED' }],
};

const ENGLISH: Record<string, string> = {
  'Chi siamo': 'About us',
  Benvenuti: 'Welcome',
  'La nostra storia': 'Our story',
  '<p>Una <strong>parola</strong></p>': '<p>One <strong>word</strong></p>',
};

const section = (blocks: unknown[]) => ({
  id: 's1',
  key: null,
  title: { en: 'Intro', it: 'Intro' },
  layout: 'stacked',
  background: 'none',
  padding: 'md',
  width: 'default',
  blocks,
  sections: [],
});

/** The row on screen, and what the translator was asked. */
async function stubThePage(
  page: Page,
  body: unknown,
  title: Record<string, string>,
): Promise<{ texts: string[] }[]> {
  await stubTheApiAsStaff(page, translatingStaff);

  const row = { ...oneTemplate, id: 1, title, summary: { en: '', it: '' }, body };
  await page.route('**/api/content/1', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(row) }),
  );

  const asked: { texts: string[] }[] = [];
  await page.route('**/api/translate', async (route) => {
    const sent = route.request().postDataJSON() as { texts: string[] };
    asked.push(sent);
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ texts: sent.texts.map((text) => ENGLISH[text] ?? `?${text}`) }),
    });
  });

  page.on('pageerror', (error) => {
    throw new Error(`The page threw: ${error.message}`);
  });

  return asked;
}

const panel = (page: Page) => page.locator('#content-properties');

test('what is missing in English, translated in one step, and taken back by one undo', async ({ page }) => {
  const asked = await stubThePage(
    page,
    {
      schemaVersion: 1,
      sections: [
        section([
          {
            id: 'h1',
            type: 'heading',
            version: 1,
            column: 0,
            props: { level: 2, text: { en: '', it: 'Benvenuti' } },
          },
          {
            id: 't1',
            type: 'text',
            version: 1,
            column: 0,
            props: { markdown: { en: '', it: 'Una **parola**' } },
          },
          {
            id: 'h2',
            type: 'heading',
            version: 1,
            column: 0,
            props: { level: 2, text: { en: 'Done', it: 'Fatto' } },
          },
        ]),
      ],
    },
    { en: '', it: 'Chi siamo' },
  );

  await page.goto('/staff/content/1');
  // The empty English is drawn with the Italian, as before the translation (§3.5).
  await expect(page.getByRole('heading', { name: 'Benvenuti', exact: true })).toBeVisible();
  const title = panel(page).locator('[id="title.en"]');
  await expect(title).toHaveValue('');

  await page.getByRole('button', { name: missing.button }).click();
  const dialog = page.getByRole('alertdialog');
  // The title, the heading and the text: 9 + 9 + 14 characters, as they are written.
  await expect(dialog).toContainText('3 fields, 32 characters, from Italian.');
  await expect(dialog).toContainText(englishCommon.form.translate.privacy);
  await dialog.getByRole('button', { name: missing.confirm }).click();

  await expect(page.getByRole('heading', { name: 'Welcome', exact: true })).toBeVisible();
  await expect(page.locator('strong', { hasText: 'word' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Done', exact: true })).toBeVisible();
  await expect(title).toHaveValue('About us');
  // The plain texts in one request, the Markdown as HTML in the other.
  expect(asked.map((request) => request.texts)).toEqual([
    ['Chi siamo', 'Benvenuti'],
    ['<p>Una <strong>parola</strong></p>'],
  ]);

  // One undo, and all of it goes: the page draws the Italian again, and the title is empty.
  await page.getByRole('button', { name: editor.undo }).click();
  await expect(page.getByRole('heading', { name: 'Benvenuti', exact: true })).toBeVisible();
  await expect(page.locator('strong', { hasText: 'parola' })).toBeVisible();
  await expect(title).toHaveValue('');

  // And the redo puts it back.
  await page.getByRole('button', { name: editor.redo }).click();
  await expect(page.getByRole('heading', { name: 'Welcome', exact: true })).toBeVisible();
  await expect(title).toHaveValue('About us');
});

test('the writer in the page, on a language still empty, translates from the other one', async ({ page }) => {
  const asked = await stubThePage(
    page,
    {
      schemaVersion: 1,
      sections: [
        section([
          {
            id: 'h1',
            type: 'heading',
            version: 1,
            column: 0,
            props: { level: 2, text: { en: '', it: 'La nostra storia' } },
          },
        ]),
      ],
    },
    { en: 'About us', it: 'Chi siamo' },
  );

  await page.goto('/staff/content/1');
  const heading = page.getByRole('heading', { name: 'La nostra storia', exact: true });
  // The writer is a piece of the bundle of its own: until it is there a click on a text only picks (design of phase 7, §3.9),
  // and two clicks made before it arrives would write nothing.
  await expect(heading.locator('[data-written]')).toBeVisible();
  await heading.click();
  await heading.click();
  const writer = page.locator('[data-writing] [contenteditable="true"]');
  await expect(writer).toBeFocused();

  // The writer's own, in the bar over the block; the panel beside has the field's.
  await page
    .getByLabel('Preview', { exact: true })
    .getByRole('button', { name: 'Translate from Italian' })
    .click();
  // Written in the field like anything typed, and the cursor still there.
  await expect(writer).toHaveText('Our story');
  await expect(writer).toBeFocused();
  await page.keyboard.press('Escape');

  await expect(page.getByRole('heading', { name: 'Our story', exact: true })).toBeVisible();
  await expect(panel(page).locator('[id="text.en"]')).toHaveValue('Our story');
  expect(asked).toEqual([{ from: 'it', to: 'en', format: 'plain', texts: ['La nostra storia'] }]);
});
