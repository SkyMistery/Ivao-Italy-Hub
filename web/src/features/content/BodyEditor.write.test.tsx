import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';

import englishCommon from '../../../../locales/en/common.json';
import type { Body } from '../../blocks';
import type { MediaLibraryQuery } from '../../shared/ui';
import { renderWithProviders } from '../../test/harness';

import { BodyEditor } from './BodyEditor';

// The real writer, not the test setup's stand-in.
vi.unmock('./prose/PageWriter');

/**
 * Writing in the page, as the editor holds it (design of phase 7, §3.5–§3.7): what is written reaches the body as one step
 * of the history, in the language on screen, and the panel is drawn again with it — the trap of #530, where the panel's
 * next keystroke took back what had come from outside. The keystrokes themselves are a browser's
 * (`e2e/write-in-block.spec.ts`); here the write comes from the bar's bold, which goes through the same transaction.
 */

const editor = englishCommon.content.editor;
const words = englishCommon.form.markdown;

const mediaLibrary = {
  queryKey: ['media', 'test'],
  queryFn: () => Promise.resolve({ items: [], page: 1, pageSize: 50, total: 0 }),
} as unknown as MediaLibraryQuery;

function bodyWith(props: Record<string, unknown>, type = 'text'): Body {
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
        blocks: [{ id: 'b1', type, version: 1, column: 0, props }],
        sections: [],
      },
    ],
  } as unknown as Body;
}

function draw(body: Body, { locked = false, locales = ['en', 'it'] } = {}) {
  const onChange = vi.fn<(changed: Body) => void>();

  renderWithProviders(
    <BodyEditor
      initial={body}
      onChange={onChange}
      toolbar={(tools) => <div role="toolbar">{tools}</div>}
      locales={locales}
      division={{ defaultLocale: 'en', timezone: 'UTC' }}
      mediaLibrary={mediaLibrary}
      holds={() => false}
      locked={locked}
    />,
  );

  return { onChange, last: () => onChange.mock.lastCall?.[0] };
}

const markdownOf = (body: Body | undefined) =>
  (body?.sections[0]?.blocks[0]?.props.markdown as Record<string, string> | undefined) ?? {};

// The writer's piece, read once before the tests: in the whole suite the first read of ProseMirror outlasts a `waitFor`.
beforeAll(async () => {
  await import('./prose/PageWriter');
}, 30_000);

/** Picks the block on the page and clicks again on its text: the writer opens there. */
async function writeIn(text: string) {
  // The writer is a piece of the bundle of its own (`BodyEditor`, `loadPageWriter`): until it has come, a text is only drawn.
  await vi.waitFor(() => expect(screen.getByText(text).closest('[data-written]')).not.toBeNull(), {
    timeout: 5_000,
  });
  fireEvent.click(screen.getByText(text));
  fireEvent.click(screen.getByText(text));
  const editable = document.querySelector<HTMLElement>('[contenteditable="true"]');
  expect(editable).not.toBeNull();
  return editable!;
}

/** Bold on the whole text, from the bar over the block. */
function boldAll(editable: HTMLElement) {
  fireEvent.keyDown(editable, { key: 'a', ctrlKey: true });
  const bar = document.querySelector<HTMLElement>('[data-picked] > [data-chrome]')!;
  fireEvent.click(within(bar).getByRole('button', { name: words.bold }));
}

afterEach(() => {
  vi.useRealTimers();
});

test('a write in the page reaches the body in the language on screen, and the panel shows it', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { last } = draw(bodyWith({ markdown: { en: 'One word', it: 'Una parola' } }));

  boldAll(await writeIn('One word'));
  act(() => {
    vi.advanceTimersByTime(300);
  });

  expect(markdownOf(last())).toEqual({ en: '**One word**', it: 'Una parola' });

  // The panel was drawn again: its box holds the write, with the signs (answer 5).
  const box = document.querySelector<HTMLTextAreaElement>('#content-properties textarea')!;
  expect(box.value).toBe('**One word**');

  // And a keystroke there keeps it.
  vi.useRealTimers();
  const user = userEvent.setup();
  await user.type(box, '!');
  await vi.waitFor(() => expect(markdownOf(last()).en).toBe('**One word**!'));
});

test('all one stay in the field wrote is one step of the history, taken back by one undo outside it', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { last } = draw(bodyWith({ markdown: { en: 'One word', it: 'Una parola' } }));

  const editable = await writeIn('One word');
  boldAll(editable);
  act(() => {
    vi.advanceTimersByTime(300);
  });
  fireEvent.click(
    within(document.querySelector<HTMLElement>('[data-picked] > [data-chrome]')!).getByRole('button', {
      name: words.strike,
    }),
  );
  act(() => {
    vi.advanceTimersByTime(300);
  });
  expect(markdownOf(last()).en).toBe('**~~One word~~**');

  fireEvent.keyDown(editable, { key: 'Escape' });
  act(() => {
    vi.runAllTimers();
  });

  fireEvent.click(screen.getByRole('button', { name: editor.undo }));
  expect(markdownOf(last()).en).toBe('One word');
});

test('a block only opened in the page is not written', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { onChange } = draw(bodyWith({ markdown: { en: '* one\n* two', it: 'uno' } }));

  const editable = await writeIn('one');
  fireEvent.keyDown(editable, { key: 'Escape' });
  act(() => {
    vi.runAllTimers();
  });

  expect(onChange).not.toHaveBeenCalled();
});

test('a locked body draws its text, and no writer opens', () => {
  draw(bodyWith({ markdown: { en: 'One word', it: 'Una parola' } }), { locked: true });

  fireEvent.click(screen.getByText('One word'));
  fireEvent.click(screen.getByText('One word'));

  expect(document.querySelector('[contenteditable="true"]')).toBeNull();
});

test('a write in a card reaches that card alone, in the language on screen (7.2)', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { last } = draw(
    bodyWith(
      {
        columns: 2,
        accent: 'brand',
        cards: [
          { title: { en: 'Fly', it: 'Vola' } },
          { title: { en: 'Control', it: 'Controlla' }, text: { en: 'Down here.', it: 'Quaggiù.' } },
        ],
      },
      'cardGrid',
    ),
  );

  // The panel's list names the card too: the one in the page is the text that says which field it is.
  const title = () => document.querySelector<HTMLElement>('[data-written="cards.1.title"]');
  await vi.waitFor(() => expect(title()).not.toBeNull(), { timeout: 5_000 });
  fireEvent.click(title()!);
  fireEvent.click(title()!);
  const editable = document.querySelector<HTMLElement>('[contenteditable="true"]')!;
  expect(editable).toHaveTextContent('Control');
  fireEvent.paste(editable, {
    clipboardData: {
      getData: (type: string) => (type === 'text/plain' ? ' tower' : ''),
      types: ['text/plain'],
    },
  });
  act(() => {
    vi.advanceTimersByTime(300);
  });

  expect(last()?.sections[0]?.blocks[0]?.props.cards).toEqual([
    // The first card is untouched, and its text nobody wrote is still not there (`writtenValues`).
    { title: { en: 'Fly', it: 'Vola' } },
    { title: { en: 'Control tower', it: 'Controlla' }, text: { en: 'Down here.', it: 'Quaggiù.' } },
  ]);
});
