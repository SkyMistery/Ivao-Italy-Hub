import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { expect, type APIRequestContext } from '@playwright/test';

import { benchAirports, benchUrl, readInEnglish, test } from './bench';

/**
 * The hub proposes the gates and the staff confirm them (phase 8.6), through the real screens and the real server, as the coordinator of the
 * events (`?as=events`): the flights without a gate get one, the one the sheet has is left alone, the one that finds none says why; one is
 * corrected in its form, the others are confirmed at once, and a page read before somebody else's change confirms nothing. The board (8.5) is
 * drawn again after each of these, and after a proposal that a gate written in the slot table took the place of. Which stand wins and who may
 * press are `EventsGateProposerTests`'s and `EventsGatesTests`'s.
 *
 * The bench survives between runs: the event and the stands are this spec's, by their names, and are taken back after the test.
 */

const { gates: words } = JSON.parse(
  readFileSync(
    fileURLToPath(new URL('../../src/modules/events/locales/en/events.json', import.meta.url)),
    'utf8',
  ),
) as {
  gates: {
    flights: { change: string };
    form: { fields: { stand: string } };
    board: { title: string; states: Record<'Confirmed' | 'Proposed' | 'Sheet' | 'Warning', string> };
    proposal: { propose: string; confirm: { action: string }; reasons: { StandsTaken: string } };
  };
};
const { proposal } = words;
const changed = 'The proposed gates, or their flights, have changed since you read this page';
const asTheClientDoes = { 'X-Requested-With': 'hub' };
const NEW = '0001-01-01T00:00:00';
const stem = 'evt-test-e2e-8-6';
const stamp = Date.now().toString(36);
const title = { en: `Bench proposal ${stamp}`, it: `La proposta del banco ${stamp}` };
const { rome, bari } = benchAirports;
const prefix = 'E86-';
const stands = [1, 2, 3].map((number) => `${prefix}${number}`);
const extra = `${prefix}4`;
const day = new Date(Date.now() + 21 * 24 * 3600 * 1000).toISOString().slice(0, 10);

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

async function post(request: APIRequestContext, path: string, data: object, status: number) {
  const answer = await request.post(path, { headers: asTheClientDoes, data });
  expect(answer.status(), await answer.text()).toBe(status);
  return (await answer.json()) as { id: number };
}

function stand(request: APIRequestContext, name: string) {
  const open = { airportIcao: rome, name, size: 'C', use: null, closed: false, rowVersion: NEW };
  return post(request, '/api/events/stands', open, 201);
}

/** The stand of a slot, as somebody corrects it in the slot table. */
async function writeInTheTable(request: APIRequestContext, eventId: number, callsign: string, name: string) {
  const list = await request.get(`/api/events/slots?filter[eventId]=${eventId}&pageSize=100`);
  const { items } = (await list.json()) as { items: readonly { id: number; callsign: string | null }[] };
  const slot = items.find((row) => row.callsign === callsign);
  const saved = await request.put(`/api/events/slots/${slot?.id}`, {
    headers: asTheClientDoes,
    data: { ...slot, mainAircraftType: 'A320', otherAircraftTypes: null, stand: name },
  });
  expect(saved.status(), await saved.text()).toBe(200);
}

/** Three stands of size C, and four departures at one time: one more than the stands, and one on a stand of the table. */
async function eventWithFlights(request: APIRequestContext): Promise<number> {
  for (const name of stands) {
    await stand(request, name);
  }

  const { id } = await post(
    request,
    '/api/events/events',
    {
      kind: 'rfe',
      publicSlots: true,
      privateSlots: false,
      wholeDivision: false,
      organizer: 'Division',
      externalUrl: null,
      title,
      slug: `${stem}-${stamp}`,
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
  const airport = { eventId: id, icao: rome, ordinal: 1, rowVersion: NEW };
  const limits = { maxMovementsPerHour: null, maxArrivalsPerHour: null, maxDeparturesPerHour: null };
  await post(request, '/api/events/airports', { ...airport, ...limits }, 201);

  const header =
    'callsign\tflight_number\taircraft_types\tdeparture_icao\toff_block_utc\tarrival_icao\ton_block_utc\tstand\trotation\tleg';
  const line = (callsign: string, stand: string) =>
    [callsign, '', 'A320', rome, `${day} 18:00`, bari, `${day} 19:00`, stand, '', ''].join('\t');
  const text = [
    header,
    line('XEG861', stands[0]!),
    line('XEG862', ''),
    line('XEG863', ''),
    line('XEG864', ''),
  ].join('\n');
  await post(request, `/api/events/events/${id}/slots/load`, { text, mode: 'Add' }, 200);

  return id;
}

test('the hub proposes the gates, one is corrected and the others are confirmed as they were seen', async ({
  browser,
  afterwards,
}) => {
  const context = await browser.newContext({ baseURL: benchUrl });
  await readInEnglish(context);
  const signedIn = await context.request.post('/e2e/signin?as=events');
  expect(signedIn.status(), await signedIn.text()).toBe(200);
  await removeOurRows(context.request);
  afterwards(() => removeOurRows(context.request));
  const id = await eventWithFlights(context.request);

  const page = await context.newPage();
  await page.goto(`/staff/events/${id}?tab=gates&airport=${rome}`);
  const row = (callsign: string) =>
    page.getByRole('row').filter({ has: page.getByRole('cell', { name: callsign, exact: true }) });
  const gate = (name: string) => page.getByRole('cell', { name, exact: true });
  const board = page.getByRole('region', { name: words.board.title.replace('{{icao}}', rome) });
  const block = (callsign: string) => board.getByRole('link', { name: new RegExp(`^${callsign} `) });
  const { states } = words.board;
  await expect(block('XEG861')).toContainText(states.Sheet);
  await expect(board.getByText(states.Proposed)).toHaveCount(0);

  await page.getByRole('button', { name: proposal.propose }).click();
  await expect(page.getByText('2 gates proposed · 1 flight still has no gate')).toBeVisible();
  const reason = page.getByRole('listitem').filter({ hasText: proposal.reasons.StandsTaken });
  await expect(reason.getByRole('link', { name: 'XEG864' })).toBeVisible();
  await expect(gate(stands[0]!)).toHaveCount(1);
  await expect(row('XEG862')).toContainText(stands[1]!);
  await expect(row('XEG863')).toContainText(stands[2]!);
  await expect(page.getByText('⚠')).toHaveCount(0);
  await expect(block('XEG862')).toContainText(states.Proposed);
  await expect(block('XEG863')).toContainText(states.Proposed);
  await expect(block('XEG864')).toHaveCount(0);

  // Somebody else closes a stand while the page is open: the press confirms none, and the page reads again.
  const works = { fromUtc: null, toUtc: null, note: null, rowVersion: NEW };
  await post(
    context.request,
    '/api/events/gates/closures',
    { eventId: id, airportIcao: rome, stand: stands[2], ...works },
    201,
  );
  const confirmAll = async (count: number) => {
    await page.getByRole('button', { name: `Confirm all (${count})`, exact: true }).click();
    await page
      .getByRole('alertdialog')
      .getByRole('button', { name: proposal.confirm.action, exact: true })
      .click();
  };
  await confirmAll(2);
  await expect(page.getByText(changed, { exact: false })).toBeVisible();
  await expect(row('XEG863')).toContainText('The stand is closed for this event');
  // A proposal with a warning shows the warning, and still says that it is one.
  await expect(block('XEG863')).toContainText(states.Warning);
  await expect(block('XEG863')).toHaveAccessibleName(new RegExp(states.Proposed));
  await expect(
    page.getByText('2 proposed gates to confirm · 1 has a warning', { exact: true }),
  ).toBeVisible();

  // One corrected in its form, which confirms it; then the other, with the page as it is now.
  await row('XEG862').getByRole('link', { name: words.flights.change }).click();
  await page.getByLabel(words.form.fields.stand, { exact: true }).fill('XAPRON');
  await page.getByRole('button', { name: proposal.confirm.action, exact: true }).click();
  await expect(row('XEG862')).toContainText('XAPRON');
  await confirmAll(1);
  await expect(page.getByText('1 gate confirmed', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Confirm all/ })).toHaveCount(0);
  await expect(row('XEG863')).toContainText('Staff');
  await expect(block('XEG863')).toHaveAccessibleName(new RegExp(states.Confirmed));
  await expect(board.getByRole('link', { name: new RegExp(states.Proposed) })).toHaveCount(0);

  // One more, on a stand opened since; then the slot table gives that flight another, and the next proposal takes its own away.
  await stand(context.request, extra);
  await page.reload();
  await page.getByRole('button', { name: proposal.propose }).click();
  await expect(block('XEG864')).toContainText(states.Proposed);
  await writeInTheTable(context.request, id, 'XEG864', 'XREMOTE');
  await page.getByRole('button', { name: proposal.propose }).click();
  await expect(block('XEG864')).toHaveAccessibleName(new RegExp(`XREMOTE .* ${states.Sheet} `));
  await expect(row('XEG864')).toContainText('XREMOTE');
});
