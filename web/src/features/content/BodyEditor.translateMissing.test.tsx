import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import englishCommon from '../../../../locales/en/common.json';
import type { Body } from '../../blocks';
import { api } from '../../shared/api/client';
import { PRIVACY_SEEN_KEY } from '../../shared/forms/translation';
import { TranslationOffer } from '../../shared/forms/TranslationOffer';
import type { MediaLibraryQuery } from '../../shared/ui';
import { renderWithProviders } from '../../test/harness';

import { BodyEditor, type TranslatableRow } from './BodyEditor';

/**
 * «Translate what is missing» in the editor's bar (design of phase 7, §4.6): every text still empty in the language on
 * screen, the row's title among them, translated in one request after a dialog that says how many and how long, written
 * as one step that one undo takes back; a refusal leaves the page as it was, and a text written meanwhile is left out.
 * The hub is a double of `api.POST`.
 */

const words = englishCommon.content.editor;
const missing = words.translateMissing;

const mediaLibrary = {
  queryKey: ['media', 'test'],
  queryFn: () => Promise.resolve({ items: [], page: 1, pageSize: 50, total: 0 }),
} as unknown as MediaLibraryQuery;

type Answer = { data?: unknown; error?: unknown; status: number };
type Sent = { texts: string[]; to: string; format: string };
let answer: (body: Sent) => Answer | Promise<Answer>;
const post = vi.fn(async (_: string, init: { body: Sent }) => {
  const { data, error, status } = await answer(init.body);
  return { data, error, response: new Response(null, { status }) };
});

// The language's mark in front of the words: inside the first paragraph for HTML, as a service answers it.
const translated = ({ texts, to, format }: Sent): Answer => ({
  data: {
    texts: texts.map((text) => (format === 'html' ? text.replace('<p>', `<p>(${to}) `) : `(${to}) ${text}`)),
  },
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

const loadTrip = () => import('./prose/travel');

function bodyOf(...blocks: { id: string; type: string; props: Record<string, unknown> }[]): Body {
  return {
    schemaVersion: 1,
    sections: [
      {
        id: 's1',
        key: null,
        title: { en: 'Intro', it: 'Intro' },
        layout: 'stacked',
        background: 'none',
        padding: 'md',
        width: 'default',
        blocks: blocks.map((block) => ({ ...block, version: 1, column: 0 })),
        sections: [],
      },
    ],
  } as unknown as Body;
}

/** The editor as a page has it: the row's title beside the body, which the step writes and the undo takes back. */
function Page({
  initial,
  title,
  onChange,
  onWrite,
}: {
  initial: Body;
  title: Record<string, string>;
  onChange: (body: Body) => void;
  onWrite: TranslatableRow['write'];
}) {
  const [held, setHeld] = useState(title);
  const row: TranslatableRow = {
    fields: [{ field: 'title', value: held }],
    write: (written, locale, step) => {
      onWrite(written, locale, step);
      setHeld((current) => ({
        ...current,
        ...Object.fromEntries(written.map(({ text }) => [locale, text])),
      }));
    },
  };

  return (
    <TranslationOffer loadTrip={loadTrip}>
      <BodyEditor
        initial={initial}
        onChange={onChange}
        toolbar={(tools) => <div role="toolbar">{tools}</div>}
        locales={['en', 'it']}
        division={{ defaultLocale: 'en', timezone: 'UTC' }}
        mediaLibrary={mediaLibrary}
        holds={() => false}
        row={row}
      />
      <p data-testid="title">{held.en}</p>
      <button type="button" onClick={() => setHeld((current) => ({ ...current, en: 'Typed meanwhile' }))}>
        type the title
      </button>
    </TranslationOffer>
  );
}

function draw(initial: Body, title: Record<string, string> = { en: 'Title', it: 'Titolo' }) {
  const onChange = vi.fn<(body: Body) => void>();
  const onWrite = vi.fn<TranslatableRow['write']>();
  renderWithProviders(<Page initial={initial} title={title} onChange={onChange} onWrite={onWrite} />);
  return { onChange, onWrite, last: () => onChange.mock.lastCall?.[0] };
}

const propsOf = (body: Body | undefined, index: number) => body?.sections[0]?.blocks[index]?.props;

test('without the offer there is no button', () => {
  const onChange = vi.fn();
  renderWithProviders(
    <BodyEditor
      initial={bodyOf()}
      onChange={onChange}
      toolbar={(tools) => <div role="toolbar">{tools}</div>}
      locales={['en', 'it']}
      division={{ defaultLocale: 'en', timezone: 'UTC' }}
      mediaLibrary={mediaLibrary}
      holds={() => false}
    />,
  );

  expect(screen.queryByRole('button', { name: missing.button })).not.toBeInTheDocument();
});

test('the dialog counts, one request translates the body and the title, and one undo takes it all back', async () => {
  const user = userEvent.setup();
  const initial = bodyOf(
    { id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: 'Chi siamo' } } },
    { id: 't', type: 'text', props: { markdown: { en: '', it: 'Una **parola**' } } },
    { id: 'w', type: 'heading', props: { level: 2, text: { en: 'Written', it: 'Scritto' } } },
  );
  const { onChange, onWrite, last } = draw(initial, { en: '', it: 'Titolo' });

  await user.click(screen.getByRole('button', { name: missing.button }));
  const dialog = await screen.findByRole('alertdialog');
  // Three fields, 6 + 9 + 14 characters, as they are written: what the member reads, not the HTML that travels.
  expect(dialog).toHaveTextContent('3 fields, 29 characters, from Italian.');
  expect(dialog).toHaveTextContent(englishCommon.form.translate.privacy);
  await user.click(screen.getByRole('button', { name: missing.confirm }));

  await waitFor(() =>
    expect(propsOf(last(), 0)).toEqual({ level: 2, text: { en: '(en) Chi siamo', it: 'Chi siamo' } }),
  );
  expect(propsOf(last(), 1)).toEqual({ markdown: { en: '(en) Una **parola**', it: 'Una **parola**' } });
  expect(propsOf(last(), 2)).toEqual({ level: 2, text: { en: 'Written', it: 'Scritto' } });
  expect(screen.getByTestId('title')).toHaveTextContent('(en) Titolo');

  // The title and the plain heading in one request, the Markdown as HTML in the other: the format is the request's.
  expect(post.mock.calls.map(([, init]) => init.body)).toEqual([
    { from: 'it', to: 'en', format: 'plain', texts: ['Titolo', 'Chi siamo'] },
    { from: 'it', to: 'en', format: 'html', texts: ['<p>Una <strong>parola</strong></p>'] },
  ]);

  // One step, the row's with it: what the owner is handed to take back on the undo.
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onWrite).toHaveBeenCalledWith([{ field: 'title', text: '(en) Titolo' }], 'en', {
    before: initial,
    after: last(),
  });

  await user.click(screen.getByRole('button', { name: words.undo }));
  expect(last()).toBe(initial);
});

test('only the title missing: still a step of its own, which the undo goes back over', async () => {
  const user = userEvent.setup();
  const initial = bodyOf({
    id: 'w',
    type: 'heading',
    props: { level: 2, text: { en: 'Done', it: 'Fatto' } },
  });
  const { onWrite, last } = draw(initial, { en: '', it: 'Titolo' });

  await user.click(screen.getByRole('button', { name: missing.button }));
  await user.click(await screen.findByRole('button', { name: missing.confirm }));

  await waitFor(() => expect(onWrite).toHaveBeenCalledTimes(1));
  const after = last();
  expect(after).not.toBe(initial);
  expect(after).toEqual(initial);
  expect(onWrite.mock.lastCall?.[2]).toEqual({ before: initial, after });
});

test('nothing missing: the dialog says so, and nothing can be sent', async () => {
  const user = userEvent.setup();
  draw(bodyOf({ id: 'w', type: 'heading', props: { level: 2, text: { en: 'Done', it: 'Fatto' } } }));

  await user.click(screen.getByRole('button', { name: missing.button }));
  expect(await screen.findByRole('alertdialog')).toHaveTextContent(
    'Every text of the page is written in English: there is nothing to translate.',
  );
  await user.click(screen.getByRole('button', { name: missing.confirm }));
  expect(post).not.toHaveBeenCalled();
});

test('a refusal leaves the page as it was and says why', async () => {
  const user = userEvent.setup();
  answer = () => ({
    error: { title: 'The translation is not available now: try again later, or write it.', status: 503 },
    status: 503,
  });
  const { onChange, onWrite } = draw(
    bodyOf({ id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: 'Chi siamo' } } }),
  );

  await user.click(screen.getByRole('button', { name: missing.button }));
  await user.click(await screen.findByRole('button', { name: missing.confirm }));

  expect(await screen.findByRole('alert')).toHaveTextContent('The translation is not available now');
  expect(onChange).not.toHaveBeenCalled();
  expect(onWrite).not.toHaveBeenCalled();
});

test('the members’ limit is said in its own words', async () => {
  const user = userEvent.setup();
  answer = () => ({ error: { status: 429 }, status: 429 });
  const { onChange } = draw(
    bodyOf({ id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: 'Chi siamo' } } }),
  );

  await user.click(screen.getByRole('button', { name: missing.button }));
  await user.click(await screen.findByRole('button', { name: missing.confirm }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/Too many requests/);
  expect(onChange).not.toHaveBeenCalled();
});

test('a text written while the answer was coming wins, and the bar says it was left out', async () => {
  const user = userEvent.setup();
  let release: () => void = () => undefined;
  answer = (body) =>
    new Promise((resolve) => {
      release = () => resolve(translated(body));
    });
  const { onWrite, last } = draw(
    bodyOf({ id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: 'Chi siamo' } } }),
    { en: '', it: 'Titolo' },
  );

  await user.click(screen.getByRole('button', { name: missing.button }));
  await user.click(await screen.findByRole('button', { name: missing.confirm }));
  expect(await screen.findByRole('button', { name: englishCommon.form.translate.pending })).toBeDisabled();

  await user.click(screen.getByRole('button', { name: 'type the title' }));
  release();

  expect(
    await screen.findByText('One field was written while the translation was coming, so it was left out.'),
  ).toHaveAttribute('role', 'status');
  expect(screen.getByTestId('title')).toHaveTextContent('Typed meanwhile');
  expect(onWrite).toHaveBeenCalledWith([], 'en', expect.anything());
  expect(propsOf(last(), 0)).toEqual({ level: 2, text: { en: '(en) Chi siamo', it: 'Chi siamo' } });
});
