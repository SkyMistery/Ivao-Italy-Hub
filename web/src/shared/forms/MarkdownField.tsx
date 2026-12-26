import { Textarea } from '@ivao/atmosphere-react';
import { useRef, type KeyboardEvent } from 'react';
import { useFormContext } from 'react-hook-form';

import { FormattingBar, type FormattingCommands, type FormattingMark } from './FormattingBar';
import {
  linkAddressAt,
  moveListLines,
  toggleList,
  toggleMark,
  writeColour,
  writeLink,
  type InlineMark,
  type TextState,
} from './markdownEdits';
import type { Suggestion } from './schema';

const SIGNS: Readonly<Record<FormattingMark, InlineMark>> = { strong: '**', em: '*', strike: '~~' };
const MARK_KEYS: Readonly<Record<string, FormattingMark>> = { b: 'strong', i: 'em' };

/**
 * The box of a text the renderer draws with `MarkdownContent`, with the bar that writes the marks (design of the editor, phase
 * 3, §4.6). What is typed stays what is stored: the bar only writes Markdown around the selection, and whoever writes keeps
 * seeing the signs — in the page the same text is written without them (design of phase 7, §3.1, answer 5). A piece of the
 * generated form and not a component of the closed list, drawn only by `LocaleFields`; its bar is `FormattingBar`, the same
 * one the writer in the page has.
 */
export function MarkdownField({
  name,
  addresses,
}: {
  name: string;
  /** What the link offers (`suggestAddresses`); without it an address is written in full. */
  addresses: readonly Suggestion[] | undefined;
}) {
  const { register, setValue } = useFormContext();
  const box = useRef<HTMLTextAreaElement | null>(null);
  const { ref, ...field } = register(name);

  const selection = (): TextState | null =>
    box.current === null
      ? null
      : {
          value: box.current.value,
          start: box.current.selectionStart,
          end: box.current.selectionEnd,
        };

  const apply = (edit: (state: TextState) => TextState) => {
    const state = selection();
    if (state === null) {
      return;
    }

    const next = edit(state);
    setValue(name, next.value, { shouldDirty: true, shouldValidate: true });
    box.current?.focus();
    box.current?.setSelectionRange(next.start, next.end);
  };

  // The signs around the selection (`markdownEdits.ts`).
  const commands: FormattingCommands = {
    mark: (mark) => apply((state) => toggleMark(state, SIGNS[mark])),
    list: (kind) => apply((state) => toggleList(state, kind)),
    indent: (direction) => apply((state) => moveListLines(state, direction)),
    linkAt: () => {
      const state = selection();
      return state === null ? '' : linkAddressAt(state);
    },
    link: (address, label) => apply((state) => writeLink(state, address, label)),
    colour: (colour) => apply((state) => writeColour(state, colour)),
    focus: () => box.current?.focus(),
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const mark = MARK_KEYS[event.key.toLowerCase()];
    if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && mark !== undefined) {
      event.preventDefault();
      commands.mark(mark);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <FormattingBar commands={commands} addresses={addresses ?? []} />
      <Textarea
        id={name}
        rows={6}
        {...field}
        ref={(element) => {
          ref(element);
          box.current = element;
        }}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
