import { lift, toggleMark } from 'prosemirror-commands';
import type { Mark, MarkType, NodeType, Node as ProseNode } from 'prosemirror-model';
import { liftListItem, sinkListItem, wrapInList } from 'prosemirror-schema-list';
import { TextSelection, type Command, type EditorState } from 'prosemirror-state';

import type { FormattingMark } from '../../../shared/forms/FormattingBar';
import type { TextColour } from '../../../shared/ui/textColours';

import { proseSchema } from './schema';

/**
 * The keys of the formatting bar, as commands of the writer in the page (design of phase 7, §3.6). The same bar the box of the
 * panel has (`FormattingBar`); there each key writes the signs around the selection (`markdownEdits.ts`), here it puts a mark
 * on the selection of the document, and the Markdown is written when the text goes back to the block (`markdown.ts`).
 *
 * Each is a ProseMirror `Command`: it answers whether it applies, and with `dispatch` it does it. Tried one at a time in
 * `commands.test.ts`, on the documents the converter reads.
 */

const { marks, nodes } = proseSchema;

const MARKS: Readonly<Record<FormattingMark, MarkType>> = {
  strong: marks.strong,
  em: marks.em,
  strike: marks.strike,
};

/** Bold, italic, struck through: on the selection, or on what is typed next when nothing is selected. */
export function markCommand(mark: FormattingMark): Command {
  return toggleMark(MARKS[mark]);
}

/** The list the cursor is in, the nearest one, with where it starts. */
function listAround(state: EditorState): { node: ProseNode; pos: number } | null {
  const { $from } = state.selection;
  for (let depth = $from.depth; depth > 0; depth--) {
    const node = $from.node(depth);
    if (node.type === nodes.bullet_list || node.type === nodes.ordered_list) {
      return { node, pos: $from.before(depth) };
    }
  }

  return null;
}

/**
 * A bulleted or numbered list, as the panel's key does it (`toggleList`): out of the list when the lines are already that list,
 * the other list when they are the other, into a list when they are none.
 */
export function listCommand(kind: 'bullets' | 'numbers'): Command {
  const type: NodeType = kind === 'bullets' ? nodes.bullet_list : nodes.ordered_list;

  return (state, dispatch) => {
    const around = listAround(state);

    if (around === null) {
      return wrapInList(type)(state, dispatch);
    }

    if (around.node.type === type) {
      // Out of the list, one level at a time: the lines of a list in a list go back to the list around them.
      return liftListItem(nodes.list_item)(state, dispatch) || lift(state, dispatch);
    }

    if (dispatch !== undefined) {
      dispatch(state.tr.setNodeMarkup(around.pos, type, { spread: around.node.attrs.spread as boolean }));
    }
    return true;
  };
}

/** One level in or out, inside a list; nothing outside one, as the panel's keys. */
export function indentCommand(direction: 'in' | 'out'): Command {
  return direction === 'in' ? sinkListItem(nodes.list_item) : liftListItem(nodes.list_item);
}

/** The link the selection starts in, with the words it covers, or `null`. */
function linkAround(state: EditorState): { mark: Mark; from: number; to: number } | null {
  const { $from } = state.selection;
  const mark = marks.link.isInSet($from.marks()) ?? marks.link.isInSet($from.nodeAfter?.marks ?? []);
  if (mark === undefined || mark === null) {
    return null;
  }

  // The run of text around the cursor that carries this very link.
  const start = $from.start();
  let run: { from: number; to: number } | null = null;
  let found: { from: number; to: number } | null = null;
  $from.parent.forEach((child, offset) => {
    const childFrom = start + offset;
    const childTo = childFrom + child.nodeSize;

    if (!mark.isInSet(child.marks)) {
      run = null;
      return;
    }

    run =
      run !== null && run.to === childFrom
        ? { from: run.from, to: childTo }
        : { from: childFrom, to: childTo };
    if (run.from <= $from.pos && $from.pos <= run.to) {
      found = run;
    }
  });

  const kept = found as { from: number; to: number } | null;
  return kept === null ? null : { mark, from: kept.from, to: kept.to };
}

/** The address of the link the selection is in, `''` when none: what the field of the bar opens on. */
export function linkAddressIn(state: EditorState): string {
  return (linkAround(state)?.mark.attrs.href as string | undefined) ?? '';
}

/**
 * A link on the selection (§4.5 of the editor's phase 3): an empty address takes the link away; a selection with no words in
 * it gets the name of the page chosen from the list, or the address itself, as words carrying the link; the cursor inside a
 * link changes that link's address.
 */
export function linkCommand(address: string, label: string | undefined): Command {
  const href = address.trim();

  return (state, dispatch) => {
    const { from, to, empty } = state.selection;
    const around = empty ? linkAround(state) : null;
    const tr = state.tr;

    if (href === '') {
      if (around !== null) {
        tr.removeMark(around.from, around.to, marks.link);
      } else if (!empty) {
        tr.removeMark(from, to, marks.link);
      } else {
        return false;
      }
    } else if (around !== null) {
      tr.removeMark(around.from, around.to, marks.link).addMark(
        around.from,
        around.to,
        marks.link.create({ href }),
      );
    } else if (empty) {
      const words = label ?? href;
      const linked = marks.link.create({ href });
      tr.insert(
        from,
        proseSchema.text(words, linked.addToSet(state.storedMarks ?? state.selection.$from.marks())),
      );
      tr.setSelection(TextSelection.create(tr.doc, from + words.length));
    } else {
      tr.removeMark(from, to, marks.link).addMark(from, to, marks.link.create({ href }));
    }

    dispatch?.(tr.scrollIntoView());
    return true;
  };
}

/** One colour of the closed set on the selection, in place of any other; `null` takes the colour away. */
export function colourCommand(colour: TextColour | null): Command {
  return (state, dispatch) => {
    const { from, to, empty } = state.selection;
    const tr = state.tr;

    if (empty) {
      tr.removeStoredMark(marks.colour);
      if (colour !== null) {
        tr.addStoredMark(marks.colour.create({ name: colour }));
      }
    } else {
      tr.removeMark(from, to, marks.colour);
      if (colour !== null) {
        tr.addMark(from, to, marks.colour.create({ name: colour }));
      }
    }

    dispatch?.(tr);
    return true;
  };
}
