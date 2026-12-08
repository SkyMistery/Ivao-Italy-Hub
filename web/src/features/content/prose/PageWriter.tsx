import { Button } from '@ivao/atmosphere-react';
import { useMutation } from '@tanstack/react-query';
import { baseKeymap, toggleMark } from 'prosemirror-commands';
import { history, redo, undo } from 'prosemirror-history';
import { keymap } from 'prosemirror-keymap';
import type { Node, Slice } from 'prosemirror-model';
import { liftListItem, sinkListItem, splitListItem } from 'prosemirror-schema-list';
import { EditorState, Selection, TextSelection, type Command } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { newGesture, type WriterProps } from '../../../blocks';
import { FormattingBar, type FormattingCommands } from '../../../shared/forms/FormattingBar';
import {
  translateField,
  useTranslationOffer,
  type FieldToTranslate,
} from '../../../shared/forms/translation';
import { describeProblem } from '../../../shared/forms/useProblemDetails';
import { asSuggestions, useAddressesToLinkTo } from '../siteAddresses';

import {
  colourCommand,
  indentCommand,
  linkAddressIn,
  linkCommand,
  listCommand,
  markCommand,
} from './commands';
import { docToLine, lineToDoc, oneLine } from './line';
import { docToMarkdown, markdownToDoc } from './markdown';
import { proseSchema } from './schema';

/**
 * The writer in the page (design of phase 7, §3.2–§3.7): what `Written` draws in place of a text of a block while somebody
 * writes there. The editor hands it to the renderer through `Picking.Writer`, so ProseMirror is in the editor's piece of the
 * bundle and never in a visitor's page.
 *
 * - It starts from the text **in the language on screen** (`value`), never from what the page draws in its place (§3.5).
 * - A `prose` field is the document of `proseSchema`, read from the Markdown and written back with the reader of
 *   `MarkdownContent` (`markdown.ts`), and drawn with the page's own classes; a `line` is a line of plain text (`line.ts`),
 *   and so is a `plain` text: the page draws it as one paragraph, where a line break is a space (`WrittenMode`).
 * - What is written goes to the block at every pause and when the cursor leaves, and only if something was written: a block
 *   is rewritten in Markdown at its first write in the page, never when the writer opens (§2, principle 3).
 * - Inside the field ⌘Z is the field's own (`prosemirror-history`); one stay in the field is one step of the page's history
 *   (`gesture`, §3.7).
 * - Escape leaves, and so does Enter on a line or a plain text; Tab does not, and in a list it indents (§3.3). Leaving keeps the block picked.
 * - On a language still empty, its bar copies the other language's text and, where the installation translates and the
 *   member may ask (`useTranslationOffer`), translates it (§3.5, §4.1): the field's button of the form, here. What comes
 *   back is written like anything typed, and only into a field still empty: what was typed meanwhile wins.
 */
export function PageWriter({ mode, value, locale, others, at, bar, onWrite, onLeave }: WriterProps) {
  const { t, i18n } = useTranslation();
  const host = useRef<HTMLElement | null>(null);
  const view = useRef<EditorView | null>(null);
  const [empty, setEmpty] = useState(value.trim() === '');
  const latest = useRef({ onWrite, onLeave });
  useEffect(() => {
    latest.current = { onWrite, onLeave };
  });

  // What the link of the bar offers: the pages of the site, as the panel's field.
  const addresses = asSuggestions(useAddressesToLinkTo(mode === 'prose'));

  // Where the writer starts, read once: the writer is drawn for one stay in the field, and what changes in the block while
  // it is there is what it writes.
  const start = useRef({ mode, value, at });
  const leaving = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const element = host.current;
    if (element === null) {
      return;
    }

    const { mode: kind, value: text, at: point } = start.current;
    const prose = kind === 'prose';
    const gesture = newGesture();
    let pause: ReturnType<typeof setTimeout> | undefined;
    let changed = false;

    const written = (doc: Node) => (prose ? docToMarkdown(doc) : docToLine(doc));

    // What was written, to the block: once per pause, and on the way out.
    const flush = () => {
      clearTimeout(pause);
      pause = undefined;
      if (changed && view.current !== null) {
        changed = false;
        latest.current.onWrite(written(view.current.state.doc), gesture);
      }
    };

    // ⚠️ After the key, not during it. Taken out of the page at once, the field was no longer a field when the same Escape
    // reached the document (`isContentEditable` is false on an element no longer drawn), and the editor's Escape let go of
    // the block too (`useSelectionShortcuts`): one press did both. The same for Enter, which would have reached the panel.
    const leave: Command = () => {
      flush();
      clearTimeout(leaving.current);
      leaving.current = setTimeout(() => latest.current.onLeave(), 0);
      return true;
    };

    const keys: Record<string, Command> = prose
      ? {
          'Mod-z': undo,
          'Mod-y': redo,
          'Shift-Mod-z': redo,
          'Mod-b': toggleMark(proseSchema.marks.strong),
          'Mod-i': toggleMark(proseSchema.marks.em),
          Enter: splitListItem(proseSchema.nodes.list_item),
          'Shift-Enter': (state, dispatch) => {
            dispatch?.(state.tr.replaceSelectionWith(proseSchema.nodes.hard_break.create()).scrollIntoView());
            return true;
          },
          // Never out of the field (§3.3): in a list it indents, outside one it does nothing.
          Tab: (state, dispatch) => {
            sinkListItem(proseSchema.nodes.list_item)(state, dispatch);
            return true;
          },
          'Shift-Tab': (state, dispatch) => {
            liftListItem(proseSchema.nodes.list_item)(state, dispatch);
            return true;
          },
          Escape: leave,
        }
      : {
          'Mod-z': undo,
          'Mod-y': redo,
          'Shift-Mod-z': redo,
          Enter: leave,
          Tab: () => true,
          'Shift-Tab': () => true,
          Escape: leave,
        };

    const doc = prose ? markdownToDoc(text) : lineToDoc(text);
    const isEmpty = (next: Node) =>
      prose ? next.childCount === 1 && next.firstChild?.content.size === 0 : next.content.size === 0;

    const editor: EditorView = new EditorView(
      { mount: element },
      {
        state: EditorState.create({ doc, plugins: [history(), keymap(keys), keymap(baseKeymap)] }),
        // ⚠️ A line takes a paste of several lines as one: its schema has no break, so the lines pasted were glued together
        // («Title HelloWorld»). The words, with a space where each line ended; the plain text when there is one, else the
        // slice's own (a paste of HTML only), with a space between its blocks.
        ...(prose
          ? {}
          : {
              handlePaste: (into: EditorView, event: ClipboardEvent, slice: Slice) => {
                const pasted =
                  event.clipboardData?.getData('text/plain') ||
                  slice.content.textBetween(0, slice.content.size, '\n', '\n');
                into.dispatch(into.state.tr.insertText(oneLine(pasted)));
                return true;
              },
            }),
        dispatchTransaction: (transaction) => {
          const next = editor.state.apply(transaction);
          editor.updateState(next);

          if (transaction.docChanged) {
            changed = true;
            setEmpty(isEmpty(next.doc));
            clearTimeout(pause);
            pause = setTimeout(flush, PAUSE);
          }
        },
      },
    );
    view.current = editor;

    // The cursor where the click was, or at the end.
    let selection: Selection = Selection.atEnd(editor.state.doc);
    if (point !== null) {
      try {
        const found = editor.posAtCoords({ left: point.x, top: point.y });
        if (found !== null) {
          selection = TextSelection.create(editor.state.doc, found.pos);
        }
      } catch {
        // A document with no layout (a test) has no coordinates: the end it is.
      }
    }
    editor.dispatch(editor.state.tr.setSelection(selection));
    editor.focus();

    return () => {
      clearTimeout(leaving.current);
      flush();
      view.current = null;
      editor.destroy();
    };
  }, []);

  // ⚠️ Leaving by the focus: the cursor gone to anything that is not the writer or its bar — the bar, its two lists, the copy
  // button are portalled out of this element, but their focus comes here through React's tree — means the writing is over.
  const onBlur = () => {
    clearTimeout(leaving.current);
    leaving.current = setTimeout(() => latest.current.onLeave(), 0);
  };
  const onFocus = () => clearTimeout(leaving.current);

  const run = (command: Command) => {
    const current = view.current;
    if (current !== null) {
      command(current.state, current.dispatch);
      current.focus();
    }
  };

  const commands: FormattingCommands = {
    mark: (mark) => run(markCommand(mark)),
    list: (kind) => run(listCommand(kind)),
    indent: (direction) => run(indentCommand(direction)),
    linkAt: () => (view.current === null ? '' : linkAddressIn(view.current.state)),
    link: (address, label) => run(linkCommand(address, label)),
    colour: (colour) => run(colourCommand(colour)),
    focus: () => view.current?.focus(),
  };

  // The other language's text in place of this one, as one change: written to the block like anything typed (§3.5).
  const copyFrom = (text: string) =>
    run((state, dispatch) => {
      const doc = mode === 'prose' ? markdownToDoc(text) : lineToDoc(text);
      dispatch?.(state.tr.replaceWith(0, state.doc.content.size, doc.content));
      return true;
    });

  // The other language's text translated (§4.1), as the button of a field of the form: the same request, the same trip of
  // the Markdown, the same words for a refusal. It goes in only if the field is still empty and still open when it comes.
  const offer = useTranslationOffer();
  const translation = useMutation({
    mutationFn: (asked: FieldToTranslate) => {
      if (offer === null) {
        throw new Error('Translation is not offered here.');
      }
      return translateField(asked, offer.loadTrip);
    },
    onSuccess: (translated) => {
      offer?.sayPrivacyNoMore();
      const current = view.current;
      if (current !== null && current.state.doc.textContent.trim() === '') {
        copyFrom(translated);
      }
    },
  });
  const problem = describeProblem(translation.error, t, i18n.language);

  const names = new Intl.DisplayNames([i18n.language], { type: 'language' });
  const nameOf = (code: string) => names.of(code) ?? code;
  const other = others[0];
  const hint =
    other === undefined
      ? t('content.editor.write.empty')
      : t('content.editor.write.missing', {
          language: nameOf(locale),
          other: nameOf(other.locale),
          text: excerpt(mode === 'prose' ? plainOf(other.text) : other.text),
        });

  // A `plain` text is inside a `<p>` or a quote, where a `div` may not stand.
  const Frame = mode === 'prose' ? 'div' : 'span';

  return (
    <Frame className="relative block" onBlur={onBlur} onFocus={onFocus}>
      <Frame
        ref={(element: HTMLElement | null) => {
          host.current = element;
        }}
        // A line is inside the heading or the title it writes, which names it: a name of its own would rename the heading.
        // A paragraph has no name around it, and takes the writer's.
        {...(mode === 'line' ? {} : { 'aria-label': t('content.editor.write.label') })}
        // `pre-wrap`, as ProseMirror asks: without it a space typed at the end of a line is not seen until the next letter.
        className={`block whitespace-pre-wrap outline-none ${mode === 'prose' ? PROSE_FRAME : ''}`}
      />
      {empty ? (
        <span
          aria-hidden
          className="text-muted-foreground pointer-events-none absolute inset-x-0 top-0 truncate italic"
        >
          {hint}
        </span>
      ) : null}
      {bar === null || (mode !== 'prose' && (!empty || others.length === 0))
        ? null
        : createPortal(
            <div
              className="bg-body text-foreground border-primary flex flex-wrap items-center gap-1 rounded-md border p-0.5 shadow-sm"
              // ⚠️ A portal is out of the block in the page, not in React's tree: a click here, or in one of the bar's two
              // lists, goes on up through this writer to the section around the block, which would take it as a pick of
              // itself and let go of the block — and of the writing. Stopped here, as the bar of the commands stops its own.
              onClick={(event) => event.stopPropagation()}
              onDoubleClick={(event) => event.stopPropagation()}
              // A key of the bar keeps the cursor, and the selection, in the text it acts on.
              onMouseDown={(event) => {
                if (
                  event.target instanceof Element &&
                  event.currentTarget.contains(event.target) &&
                  event.target.closest('button') !== null
                ) {
                  event.preventDefault();
                }
              }}
            >
              {mode === 'prose' ? <FormattingBar commands={commands} addresses={addresses} /> : null}
              {empty
                ? others.map((entry) => (
                    <Button
                      key={entry.locale}
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => copyFrom(entry.text)}
                    >
                      {t('form.copyFrom', { language: nameOf(entry.locale) })}
                    </Button>
                  ))
                : null}
              {empty && offer !== null
                ? others.map((entry) => (
                    <Button
                      key={`translate-${entry.locale}`}
                      type="button"
                      variant="ghost"
                      size="sm"
                      // What leaves the hub (§4.5), as on the button of the form.
                      title={t('form.translate.privacy')}
                      disabled={translation.isPending}
                      onClick={() =>
                        translation.mutate({
                          text: entry.text,
                          from: entry.locale,
                          to: locale,
                          markdown: mode === 'prose',
                        })
                      }
                    >
                      {translation.isPending && translation.variables.from === entry.locale
                        ? t('form.translate.pending')
                        : t('form.translate.from', { language: nameOf(entry.locale) })}
                    </Button>
                  ))
                : null}
              {empty && offer !== null && others.length > 0 && offer.privacyToSay ? (
                <span className="text-muted-foreground px-1 text-xs">{t('form.translate.privacy')}</span>
              ) : null}
              {problem === null ? null : (
                <span role="alert" className="text-destructive px-1 text-xs">
                  {problem}
                </span>
              )}
            </div>,
            bar,
          )}
    </Frame>
  );
}

/** A pause in typing, as long as the panel's (`SchemaForm`, `LIVE_DELAY`). */
const PAUSE = 150;

/** The frame `MarkdownContent` draws a text in, so that the page does not move when the writer takes its place. */
const PROSE_FRAME = 'flex flex-col gap-3 leading-relaxed';

/** A Markdown text as it reads, without its signs: what the hint quotes of the other language. */
function plainOf(markdown: string): string {
  const doc = markdownToDoc(markdown);
  return doc.textBetween(0, doc.content.size, ' ', ' ');
}

/** The beginning of the other language's text, on one line. */
function excerpt(text: string): string {
  const line = text.replace(/\s+/g, ' ').trim();
  return line.length > 80 ? `${line.slice(0, 79)}…` : line;
}
