import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { expect, type APIRequestContext } from '@playwright/test';

import { benchAirports, benchUrl, readInEnglish, test } from './bench';

/**
 * The gates of an event (phase 8.4), through the real screens and the real server, as the coordinator of the events (`?as=events`): from
 * the section to an airport of an event, a flight given a stand that somebody else has — offered with what is wrong with it, taken all the
 * same, and marked in the list —, moved to a free one, and a stand closed for the evening, whose flight is warned about. The board above the
 * list (8.5) shows each of these as it happens, and opens the same form. Who may write which, what counts and what the pilot reads are `EventsGatesTests`'s.
 *
 * The bench survives between runs: the event and the stands are this spec's, by their names, and are taken back after the test.
 */

const events = JSON.parse(
  readFileSync(
    fileURLToPath(new URL('../../src/modules/events/locales/en/events.json', import.meta.url)),
    'utf8',
  ),
) as {
  gates: {
    title: string;
    open: string;
    flights: { assign: string; change: string };
    form: { fields: { stand: string } };
    closures: { create: string; fields: { stand: string }; hours: { all: string } };
    remove: { trigger: string };
    board: { title: string; states: Record<'Confirmed' | 'Sheet' | 'Warning' | 'Closed', string> };
  };
  events: { tabs: { gates: string } };
};
const words = events.gates;
const asTheClientDoes = { 'X-Requested-With': 'hub' };
const NEW = '0001-01-01T00:00:00';
const stem = 'evt-test-e2e-8-4';
const stamp = Date.now().toString(36);
const slug = `${stem}-${stamp}`;
const title = { en: `Bench gates ${stamp}`, it: `I gate del banco ${stamp}` };
const { rome, bari } = benchAirports;

/** Stands no other spec has, at an airport another may load stands of. */
const prefix = 'E84-';
const [first, second] = [`${prefix}1`, `${prefix}2`];

const day = new Date(Date.now() + 20 * 24 * 3600 * 1000).toISOString().slice(0, 10);

async function removeOurRows(request: APIRequestContext): Promise<void> {
  for (const [list, ours] of [
    [`/api/events/events?q=${stem}&pageSize=100`, '/api/events/events'],
    [`/api/events/stands?q=${prefix}&pageSize=100`, '/api/events/stands'],
  ] as const) {
    const page = await request.get(list);
    expect(page.status(), await page.text()).toBe(200);
    for (const row of ((await page.json()) as { items: readonly { id: number }[] }).items) {
      const deleted = await request.delete(`${ours}/${row.id}`, { headers: asTheClientDoes });
      expect(deleted.status(), await deleted.text()).toBe(204);
    }
  }
}

/** A draft at Rome with three departures an hour apart but for the first two, the first on a stand of the table, and two stands there. */
async function eventWithFlights(request: APIRequestContext): Promise<number> {
  const post = async (path: string, data: object, status: number) => {
    const answer = await request.post(path, { headers: asTheClientDoes, data });
    expect(answer.status(), await answer.text()).toBe(status);
    return (await answer.json()) as { id: number };
  };

  for (const name of [first, second]) {
    await post(
      '/api/events/stands',
      { airportIcao: rome, name, size: 'C', use: null, closed: false, rowVersion: NEW },
      201,
    );
  }

  const { id } = await post(
    '/api/events/events',
    {
      kind: 'rfe',
      publicSlots: true,
      privateSlots: false,
      wholeDivision: false,
      organizer: 'Division',
      externalUrl: null,
      title,
      slug,
      summary: title,
      body: null,
      bannerMediaId: null,
      visibleFromUtc: null,
      bookingOpensAtUtc: new Date(Date.now() - 3600 * 1000).toISOString(),
      startsAtUtc: `${day}T17:00:00Z`,
      endsAtUtc: `${day}T21:00:00Z`,
      visibility: 'Public',
      rowVersion: NEW,
    },
    201,
  );
  await post(
    '/api/events/airports',
    {
      eventId: id,
      icao: rome,
      ordinal: 1,
      maxMovementsPerHour: null,
      maxArrivalsPerHour: null,
      maxDeparturesPerHour: null,
      rowVersion: NEW,
    },
    201,
  );

  const header =
    'callsign\tflight_number\taircraft_types\tdeparture_icao\toff_block_utc\tarrival_icao\ton_block_utc\tstand\trotation\tleg';
  const line = (callsign: string, off: string, on: string, stand: string) =>
    [callsign, '', 'A320', rome, `${day} ${off}`, bari, `${day} ${on}`, stand, '', ''].join('\t');
  await post(
    `/api/events/events/${id}/slots/load`,
    {
      text: [
        header,
        line('XEG841', '18:00', '19:00', first),
        line('XEG842', '18:20', '19:20', ''),
        line('XEG843', '20:00', '21:00', first),
      ].join('\n'),
      mode: 'Add',
    },
    200,
  );

  return id;
}

test('a flight is given a gate, warned about and moved, and a stand is closed for the evening', async ({
  browser,
  afterwards,
}) => {
  const context = await browser.newContext({ baseURL: benchUrl });
  await readInEnglish(context);
  const signedIn = await context.request.post('/e2e/signin?as=events');
  expect(signedIn.status(), await signedIn.text()).toBe(200);
  await removeOurRows(context.request);
  // The context stays open for it: what is put back is put back by whoever wrote it, after the test.
  afterwards(() => removeOurRows(context.request));
  const id = await eventWithFlights(context.request);

  // From the section: this reader reads the events, so the gates are the tab of the event's page.
  const page = await context.newPage();
  await page.goto('/staff/events/gates');
  await page
    .getByRole('row', { name: new RegExp(title.en) })
    .getByRole('link', { name: words.open })
    .click();
  await expect(page).toHaveURL(new RegExp(`/staff/events/${id}\\?.*tab=gates`));
  await expect(page.getByRole('tab', { name: events.events.tabs.gates, exact: true })).toHaveAttribute(
    'aria-selected',
    'true',
  );

  // The stand of the first flight, offered with what is wrong with it and taken all the same.
  // Its own row: the warnings of another name it too.
  const row = (callsign: string) =>
    page.getByRole('row').filter({ has: page.getByRole('cell', { name: callsign, exact: true }) });
  const board = page.getByRole('region', { name: words.board.title.replace('{{icao}}', rome) });
  const block = (said: string) => board.getByRole('link', { name: new RegExp(`^${said} `) });
  await expect(block('XEG841')).toContainText(words.board.states.Sheet);
  await expect(block('XEG842')).toHaveCount(0);

  const assign = row('XEG842').getByRole('link', { name: words.flights.assign });
  await assign.click();
  const box = page.getByLabel(words.form.fields.stand, { exact: true });
  await box.fill(first);
  await page.getByRole('option', { name: /⚠ XEG841 is on E84-1 too \(17:15 – 18:00\)/ }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name: `⚠ ${first}` })).toHaveCount(2);
  await expect(page.getByText(`XEG842 is on ${first} too`, { exact: false })).toBeVisible();

  await expect(block('XEG841')).toContainText(words.board.states.Warning);
  await expect(block('XEG842')).toContainText(words.board.states.Warning);

  // Moved to the free one, from its block: nothing is wrong any more, with either.
  await block('XEG842').click();
  await box.fill(second);
  await page.getByRole('option', { name: new RegExp(`^${second} `) }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name: second, exact: true })).toBeVisible();
  await expect(page.getByText('⚠')).toHaveCount(0);
  await expect(block('XEG842')).toContainText(words.board.states.Confirmed);

  // Closed for the evening: the flight on it is warned about.
  await page.getByRole('link', { name: words.closures.create }).click();
  await page.getByLabel(words.closures.fields.stand, { exact: true }).fill(second);
  await page.getByRole('option', { name: new RegExp(second) }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name: words.closures.hours.all })).toBeVisible();
  await expect(row('XEG842')).toContainText('The stand is closed for this event');
  await expect(block(`${second} closed`)).toContainText(words.board.states.Closed);

  // Taken away: back to none, as the table says.
  await row('XEG842').getByRole('link', { name: words.flights.change }).click();
  await page.getByRole('button', { name: words.remove.trigger }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: words.remove.trigger }).click();
  await expect(assign).toBeVisible();
});
