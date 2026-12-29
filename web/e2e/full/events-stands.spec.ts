import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { expect, type APIRequestContext, type Page } from '@playwright/test';

import { benchUrl, readInEnglish, test } from './bench';

/**
 * The stands of the airports (phase 8.3), through the real screens and the real server, as the coordinator of the events
 * (`?as=events`): two hundred stands pasted from a table, one corrected in its form, the table downloaded and loaded again as the file it
 * is, a mistake said on its row; and the size of an aircraft type. Who writes which, the update and its rules are `EventsStandsTests`'s.
 *
 * ⚠️ The bench runs with the division's own file, which names the real address of the stands: the two calls that read it are answered here,
 * in the browser, with an invented update, and never reach the server. The stands are invented too, at an airport the source has no file for.
 */

const events = JSON.parse(
  readFileSync(
    fileURLToPath(new URL('../../src/modules/events/locales/en/events.json', import.meta.url)),
    'utf8',
  ),
) as {
  stands: {
    fields: { airport: string; excludes: string; closed: string };
    source: { read: string; confirm: string };
    table: { submit: string; download: string; file: string; fields: { text: string; addNew: string } };
  };
};
const words = events.stands;
const asTheClientDoes = { 'X-Requested-With': 'hub' };
const airport = 'LFPG';
const list = `/staff/events/stands?airport=${airport}`;
const jet = 'E55P';

async function removeOurRows(request: APIRequestContext): Promise<void> {
  for (;;) {
    const page = await request.get(`/api/events/stands?filter[airportIcao]=${airport}&pageSize=100`);
    expect(page.status(), await page.text()).toBe(200);
    const rows = ((await page.json()) as { items: readonly { id: number }[] }).items;
    if (rows.length === 0) {
      break;
    }

    for (const row of rows) {
      const deleted = await request.delete(`/api/events/stands/${row.id}`, { headers: asTheClientDoes });
      expect(deleted.status(), await deleted.text()).toBe(204);
    }
  }

  const sizes = await request.get(`/api/events/aircraft-sizes?q=${jet}`);
  for (const row of ((await sizes.json()) as { items: readonly { id: number }[] }).items) {
    await request.delete(`/api/events/aircraft-sizes/${row.id}`, { headers: asTheClientDoes });
  }
}

/** Nothing of the source leaves the bench: whatever asks for it is answered here. */
async function inventTheSource(page: Page): Promise<string[]> {
  const confirmed: string[] = [];
  await page.route('**/api/events/stand-airports/*/source', async (route) => {
    if (route.request().method() === 'POST') {
      confirmed.push((route.request().postDataJSON() as { fingerprint: string }).fingerprint);
    }

    await route.fulfill({
      json: {
        outcome: 'Read',
        fingerprint: 'invented',
        added: ['Z901', 'Z902'],
        recognised: [],
        returned: [],
        moved: [{ name: 'Z1', metres: 12 }],
        gone: ['Z2'],
        unchanged: 197,
        alreadyGone: 0,
        firChanged: 0,
        leftOut: [{ line: 7, text: 'Z903;XXXX;nowhere;', reason: 'OtherAirport' }],
      },
    });
  });

  return confirmed;
}

test('two hundred stands from a table, corrected, downloaded and loaded again', async ({
  browser,
  afterwards,
}) => {
  test.slow();
  const context = await browser.newContext({ baseURL: benchUrl });
  await readInEnglish(context);
  const signedIn = await context.request.post('/e2e/signin?as=events');
  expect(signedIn.status(), await signedIn.text()).toBe(200);
  await removeOurRows(context.request);
  // The context stays open for it: what is put back is put back by whoever wrote it, after the test.
  afterwards(() => removeOurRows(context.request));

  const page = await context.newPage();
  const confirmed = await inventTheSource(page);

  // The table of an airport typed in the field and left with Tab, once the server has offered it.
  await page.goto('/staff/events/stands/table');
  await page.getByLabel(words.fields.airport).pressSequentially(airport);
  await expect(page.getByRole('option', { name: new RegExp(`^${airport}`) })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page).toHaveURL(new RegExp(`airport=${airport}`));

  const sizes = ['B', 'C', 'C', 'D', 'E', ''];
  const rows = Array.from({ length: 200 }, (_, index) =>
    [
      `Z${index + 1}`,
      sizes[index % sizes.length],
      index % 9 === 0 ? 'cargo' : 'airline',
      index % 4 === 0 ? 'XEA, XEB' : '',
      '',
      '',
    ].join('\t'),
  );
  const header = 'name\tsize\tuse\tairlines\texcludes\tclosed';
  const box = page.getByLabel(words.table.fields.text);

  // Without the tick, a name that is not there is a mistake, and says on which row.
  await box.fill([header, rows[0]].join('\n'));
  await page.getByRole('button', { name: words.table.submit, exact: true }).click();
  await expect(page.getByText(/^Row 2, name:/)).toBeVisible();

  await box.fill([header, ...rows].join('\n'));
  await page.getByLabel(words.table.fields.addNew).click();
  await page.getByRole('button', { name: words.table.submit, exact: true }).click();
  await expect(page.getByText('Added: 200; changed: 0')).toBeVisible();

  // One of them, in its form.
  await page.goto(list);
  await expect(page.getByRole('cell', { name: 'Z1', exact: true })).toBeVisible();
  await page
    .getByRole('row', { name: /\bZ2\b/ })
    .getByRole('link')
    .click();
  await page.getByLabel(words.fields.excludes).fill('Z1, Z3');
  await page.getByLabel(words.fields.closed).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('row', { name: /Z1, Z3/ })).toContainText('Closed');

  // The file that comes down goes back as it is: nothing changes.
  await page.goto(`/staff/events/stands/table?airport=${airport}`);
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: words.table.download }).click();
  const file = await downloading;
  expect(file.suggestedFilename()).toBe(`stands-${airport}.xlsx`);
  await page.getByLabel(words.table.file).setInputFiles({
    name: file.suggestedFilename(),
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    buffer: readFileSync(await file.path()),
  });
  await expect(box).toHaveValue(/Z1 \| Z3/);
  await page.getByRole('button', { name: words.table.submit, exact: true }).click();
  await expect(page.getByText('Added: 0; changed: 0; already so: 200')).toBeVisible();

  // The update: shown, and confirmed with what was shown.
  await page.goto(`/staff/events/stands/source?airport=${airport}`);
  await page.getByRole('button', { name: words.source.read }).click();
  await expect(page.getByText('Z901 · Z902')).toBeVisible();
  await page.getByRole('button', { name: words.source.confirm }).click();
  await expect(page.getByText(`The stands of ${airport} are up to date.`)).toBeVisible();
  expect(confirmed).toEqual(['invented']);

  // A type the estimate gets wrong.
  await page.goto('/staff/events/stands?tab=aircraft');
  await page.getByRole('link', { name: 'New size' }).click();
  await page.getByLabel('Aircraft type').fill(jet);
  await page.getByRole('option', { name: new RegExp(`^${jet}`) }).click();
  await page.getByLabel('Size').click();
  await page.getByRole('option', { name: /^B/ }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('row', { name: new RegExp(jet) })).toContainText('B');
});
