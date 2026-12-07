import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { api } from '../api/client';
import { ApiError } from '../api/problem';

import { REQUEST_LIMITS, translateFields, type FieldToTranslate } from './translation';

/**
 * Several fields at once (design of phase 7, §4.6): as few requests as the limits of one allow, one after the other, the
 * answers in the order asked; and all or nothing, so a page is never translated halfway. The hub is a double of `api.POST`.
 */

type Sent = { from: string; to: string; format: string; texts: string[] };

let refuseAt: number | null = null;
const post = vi.fn(async (_: string, init: { body: Sent }) => {
  await Promise.resolve();
  if (post.mock.calls.length - 1 === refuseAt) {
    return {
      data: undefined,
      error: { title: 'The translation is not available now.', status: 503 },
      response: new Response(null, { status: 503 }),
    };
  }
  return {
    data: { texts: init.body.texts.map((text) => `[${init.body.to}] ${text}`) },
    error: undefined,
    response: new Response(null, { status: 200 }),
  };
});

// The trip, as the root hands it down: a mark that shows the text went as HTML and came back.
const loadTrip = vi.fn(() =>
  Promise.resolve({
    markdownToHtml: (source: string) => `<p>${source}</p>`,
    htmlToMarkdown: (html: string) => html.replace(/<\/?p>/g, ''),
  }),
);

beforeEach(() => {
  refuseAt = null;
  post.mockClear();
  loadTrip.mockClear();
  vi.spyOn(api, 'POST').mockImplementation(post as never);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const plain = (text: string, from = 'it'): FieldToTranslate => ({ text, from, to: 'en', markdown: false });
const markdown = (text: string): FieldToTranslate => ({ text, from: 'it', to: 'en', markdown: true });

const sent = () => post.mock.calls.map(([, init]) => init.body);

test('plain texts and Markdown ones: one request each, and the answers in the order asked', async () => {
  const answers = await translateFields(
    [plain('Titolo'), markdown('Una **parola**'), plain('Riassunto')],
    loadTrip,
  );

  expect(answers).toEqual(['[en] Titolo', '[en] Una **parola**', '[en] Riassunto']);
  expect(sent()).toEqual([
    { from: 'it', to: 'en', format: 'plain', texts: ['Titolo', 'Riassunto'] },
    { from: 'it', to: 'en', format: 'html', texts: ['<p>Una **parola**</p>'] },
  ]);
});

test('no Markdown, no trip: ProseMirror is not loaded for plain texts', async () => {
  await translateFields([plain('Uno'), plain('Due')], loadTrip);
  expect(loadTrip).not.toHaveBeenCalled();
  expect(post).toHaveBeenCalledTimes(1);
});

test('two source languages are two requests', async () => {
  await translateFields([plain('Ciao'), plain('Hallo', 'de')], loadTrip);
  expect(sent().map((request) => request.from)).toEqual(['it', 'de']);
});

test('past a thousand texts, or fifty thousand characters, the list is cut into requests one after the other', async () => {
  const many = Array.from({ length: REQUEST_LIMITS.texts + 1 }, (_, index) => plain(`t${index}`));
  const answers = await translateFields(many, loadTrip);
  expect(sent().map((request) => request.texts.length)).toEqual([REQUEST_LIMITS.texts, 1]);
  expect(answers.at(-1)).toBe(`[en] t${REQUEST_LIMITS.texts}`);

  post.mockClear();
  const long = 'x'.repeat(20_000);
  await translateFields([plain(long), plain(long), plain(long)], loadTrip);
  expect(sent().map((request) => request.texts.length)).toEqual([2, 1]);
  expect(sent().every((request) => request.texts.join('').length <= REQUEST_LIMITS.characters)).toBe(true);
});

test('one request refused, and nothing is handed back: the refusal of the hub, as one field has it', async () => {
  refuseAt = 1;
  const many = Array.from({ length: REQUEST_LIMITS.texts + 1 }, (_, index) => plain(`t${index}`));

  await expect(translateFields(many, loadTrip)).rejects.toBeInstanceOf(ApiError);
  expect(post).toHaveBeenCalledTimes(2);
});
