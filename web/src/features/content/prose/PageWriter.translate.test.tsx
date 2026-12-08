import { fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import englishCommon from '../../../../../locales/en/common.json';
import type { WriterProps } from '../../../blocks';
import { api } from '../../../shared/api/client';
import { PRIVACY_SEEN_KEY } from '../../../shared/forms/translation';
import { TranslationOffer } from '../../../shared/forms/TranslationOffer';
import { renderWithProviders } from '../../../test/harness';

import { PageWriter } from './PageWriter';

// The real writer, not the test setup's stand-in.
vi.unmock('./PageWriter');

/**
 * «Translate from …» in the writer in the page, on a language still empty (design of phase 7, §3.5, §4.1): the button of a
 * field of the form, in the writer's bar — the same request, the same trip of the Markdown, the same words for a refusal —
 * and what comes back is a write of this language, like the copy beside it. The hub is a double of `api.POST`.
 */

const translate = englishCommon.form.translate;

type Sent = { from: string; to: string; format: string; texts: string[] };
type Answer = { data?: unknown; error?: unknown; status: number };

let answer: (body: Sent) => Answer | Promise<Answer>;
const post = vi.fn(async (_: string, init: { body: Sent }) => {
  const { data, error, status } = await answer(init.body);
  return { data, error, response: new Response(null, { status }) };
});
const translated = ({ texts, format }: Sent): Answer => ({
  data: { texts: texts.map((text) => (format === 'html' ? text.replace('<p>', '<p>EN ') : `EN ${text}`)) },
  status: 200,
});

beforeEach(() => {
  localStorage.removeItem(PRIVACY_SEEN_KEY);
  answer = translated;
  post.mockClear();
  vi.spyOn(api, 'POST').mockImplementation(post as never);
});
afterEach(() => {
  vi.restoreAllMocks();
});

function writer(overrides: Partial<WriterProps> = {}, offered = true) {
  const onWrite = vi.fn();
  const bar = document.createElement('div');
  document.body.append(bar);

  const props: WriterProps = {
    mode: 'prose',
    value: '',
    locale: 'en',
    others: [{ locale: 'it', text: 'Chi **siamo**' }],
    at: null,
    bar,
    onWrite,
    onLeave: vi.fn(),
    ...overrides,
  };
  renderWithProviders(
    <TranslationOffer loadTrip={offered ? () => import('./travel') : null}>
      <PageWriter {...props} />
    </TranslationOffer>,
  );
  const editable = () => document.querySelector<HTMLElement>('[contenteditable="true"]')!;
  return { onWrite, editable };
}

test('without the offer there is only the copy', () => {
  writer({}, false);
  expect(screen.getByRole('button', { name: 'Copy from Italian' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Translate from Italian' })).not.toBeInTheDocument();
});

test('a Markdown text goes as HTML, comes back as a write of this language, and the privacy sentence is said once', async () => {
  const { onWrite } = writer();
  const button = screen.getByRole('button', { name: 'Translate from Italian' });
  expect(button).toHaveAttribute('title', translate.privacy);
  expect(screen.getByText(translate.privacy)).toBeInTheDocument();

  fireEvent.click(button);

  await waitFor(() => expect(onWrite).toHaveBeenCalled());
  expect(onWrite.mock.lastCall?.[0]).toBe('EN Chi **siamo**');
  expect(post.mock.calls[0]?.[1].body).toEqual({
    from: 'it',
    to: 'en',
    format: 'html',
    texts: ['<p>Chi <strong>siamo</strong></p>'],
  });
  expect(localStorage.getItem(PRIVACY_SEEN_KEY)).toBe('true');
});

// A line, and a plain text of several lines (7.2): both have the bar on an empty language, and both travel as plain text.
test.each(['line', 'plain'] as const)('a %s goes as plain text', async (mode) => {
  const { onWrite } = writer({ mode, others: [{ locale: 'it', text: 'Chi siamo' }] });

  fireEvent.click(screen.getByRole('button', { name: 'Translate from Italian' }));

  await waitFor(() => expect(onWrite).toHaveBeenCalled());
  expect(onWrite.mock.lastCall?.[0]).toBe('EN Chi siamo');
  expect(post.mock.calls[0]?.[1].body).toMatchObject({ format: 'plain', texts: ['Chi siamo'] });
});

test('a refusal writes nothing and says why, in the bar', async () => {
  answer = () => ({ error: { status: 429 }, status: 429 });
  const { onWrite } = writer();

  fireEvent.click(screen.getByRole('button', { name: 'Translate from Italian' }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/Too many requests/);
  expect(onWrite).not.toHaveBeenCalled();
});

test('an answer that comes after something was typed is left out: what was typed wins', async () => {
  let release: () => void = () => undefined;
  answer = (body) => new Promise((resolve) => (release = () => resolve(translated(body))));
  const { onWrite, editable } = writer();

  fireEvent.click(screen.getByRole('button', { name: 'Translate from Italian' }));
  expect(await screen.findByRole('button', { name: translate.pending })).toBeDisabled();

  // Typed meanwhile: a write of its own, through the same transaction a keystroke makes.
  fireEvent.click(screen.getByRole('button', { name: 'Copy from Italian' }));
  release();

  await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
  await waitFor(() =>
    expect(screen.queryByRole('button', { name: translate.pending })).not.toBeInTheDocument(),
  );
  expect(editable()).toHaveTextContent('Chi siamo');
  expect(editable()).not.toHaveTextContent('EN');
  expect(onWrite.mock.calls.every(([text]) => !String(text).startsWith('EN'))).toBe(true);
});
