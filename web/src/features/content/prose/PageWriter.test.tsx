import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import type { WriterProps } from '../../../blocks';
import { renderWithProviders } from '../../../test/harness';

import { PageWriter } from './PageWriter';

// The real writer, not the test setup's stand-in.
vi.unmock('./PageWriter');

/**
 * The writer in the page (design of phase 7, §3.5–§3.7) on its own: where it starts, what it writes, and when. Typing is a
 * browser's (`e2e/write-in-block.spec.ts`); here the changes come from its own buttons and keys, which go through the same
 * transactions.
 */

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
});
afterEach(() => {
  vi.useRealTimers();
});

function writer(overrides: Partial<WriterProps> = {}) {
  const onWrite = vi.fn();
  const onLeave = vi.fn();
  const bar = document.createElement('div');
  document.body.append(bar);

  const props: WriterProps = {
    mode: 'prose',
    value: 'Some **words**',
    locale: 'en',
    others: [],
    at: null,
    bar,
    onWrite,
    onLeave,
    ...overrides,
  };
  const view = renderWithProviders(<PageWriter {...props} />);
  const editable = () => document.querySelector<HTMLElement>('[contenteditable="true"]')!;
  return { onWrite, onLeave, bar, view, editable };
}

test('it draws the text as the page does, without the signs', () => {
  const { editable } = writer();

  expect(editable().querySelector('strong')).toHaveTextContent('words');
  expect(editable()).not.toHaveTextContent('**');
});

test('opened and left with nothing written, it writes nothing: a block is rewritten at its first write', () => {
  const { onWrite, onLeave, editable } = writer({ value: '* one\n* two' });

  fireEvent.keyDown(editable(), { key: 'Escape' });
  act(() => {
    vi.runAllTimers();
  });

  expect(onLeave).toHaveBeenCalled();
  expect(onWrite).not.toHaveBeenCalled();
});

const ITALIAN = 'Chi **siamo**\n\n- noi';

test('a language still empty says what the other has, and copies it as a write of this one', () => {
  const { onWrite } = writer({ value: '', others: [{ locale: 'it', text: ITALIAN }] });

  // As it reads, without the Markdown's signs, on one line.
  expect(screen.getByText(/Chi siamo noi/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Italian/ }));
  act(() => {
    vi.advanceTimersByTime(200);
  });

  expect(onWrite).toHaveBeenCalledTimes(1);
  expect(onWrite.mock.calls[0]?.[0]).toBe(ITALIAN);
});

test('every write of one stay is the same gesture, and the one left in the pause goes on the way out', () => {
  const { onWrite, bar, view } = writer({ value: 'One word' });
  const bold = () => bar.querySelector<HTMLButtonElement>('button')!;

  // Bold on the whole text (the cursor is at the end: select all first).
  const editable = document.querySelector<HTMLElement>('[contenteditable="true"]')!;
  fireEvent.keyDown(editable, { key: 'a', ctrlKey: true });
  fireEvent.click(bold());
  act(() => {
    vi.advanceTimersByTime(200);
  });
  fireEvent.click(bold());

  // Gone before the pause: what was left is written all the same.
  view.unmount();

  expect(onWrite).toHaveBeenCalledTimes(2);
  expect(onWrite.mock.calls[0]?.[0]).toBe('**One word**');
  expect(onWrite.mock.calls[1]?.[0]).toBe('One word');
  expect(onWrite.mock.calls[0]?.[1]).toBe(onWrite.mock.calls[1]?.[1]);
});

test('a line takes a paste of several lines as one, with a space where each ended', () => {
  const { onWrite, editable } = writer({ mode: 'line', value: 'Title' });

  fireEvent.paste(editable(), {
    clipboardData: {
      getData: (type: string) => (type === 'text/plain' ? ' Hello\r\n  World\n' : ''),
      types: ['text/plain'],
    },
  });
  act(() => {
    vi.advanceTimersByTime(200);
  });

  expect(editable()).toHaveTextContent('Title Hello World');
  expect(onWrite).toHaveBeenLastCalledWith('Title Hello World ', expect.any(Number));
});

test('a line has no bar, and Enter leaves it', () => {
  const { onLeave, bar, editable } = writer({ mode: 'line', value: 'About us' });

  expect(bar.querySelector('[role="toolbar"]')).toBeNull();
  expect(editable()).toHaveTextContent('About us');

  fireEvent.keyDown(editable(), { key: 'Enter' });
  // After the key, not during it (`leave`).
  expect(onLeave).not.toHaveBeenCalled();
  act(() => {
    vi.advanceTimersByTime(0);
  });
  expect(onLeave).toHaveBeenCalled();
});
