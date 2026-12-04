import { EditorState, TextSelection, type Command } from 'prosemirror-state';
import { describe, expect, test } from 'vitest';

import {
  colourCommand,
  indentCommand,
  linkAddressIn,
  linkCommand,
  listCommand,
  markCommand,
} from './commands';
import { docToMarkdown, markdownToDoc } from './markdown';

/**
 * The keys of the bar in the page (design of phase 7, §3.6), tried on the document the converter reads, and read back as the
 * Markdown the block saves: what each key writes must be what the same key writes in the panel's box (`markdownEdits.ts`),
 * up to the writer's normalisation.
 */

/** A document of `markdown`, with the selection over the first `selected` (or the cursor after `at`, with no words). */
function stateOf(markdown: string, selected: string, cursor = false): EditorState {
  const doc = markdownToDoc(markdown);
  let from = -1;
  doc.descendants((node, pos) => {
    if (from === -1 && node.isText && node.text!.includes(selected)) {
      from = pos + node.text!.indexOf(selected);
    }
  });
  if (from === -1) {
    throw new Error(`"${selected}" is not in the document`);
  }

  const selection = cursor
    ? TextSelection.create(doc, from + selected.length)
    : TextSelection.create(doc, from, from + selected.length);
  return EditorState.create({ doc, selection });
}

function run(state: EditorState, command: Command): string {
  let next = state;
  const applied = command(state, (tr) => {
    next = state.apply(tr);
  });
  expect(applied).toBe(true);
  return docToMarkdown(next.doc);
}

describe('marks', () => {
  test.each([
    ['strong', 'One **word** here'],
    ['em', 'One *word* here'],
    ['strike', 'One ~~word~~ here'],
  ] as const)('%s on the selection', (mark, written) => {
    expect(run(stateOf('One word here', 'word'), markCommand(mark))).toBe(written);
  });

  test('the same key again takes it away', () => {
    expect(run(stateOf('One **word** here', 'word'), markCommand('strong'))).toBe('One word here');
  });
});

describe('lists', () => {
  test('a line into a list, and back out', () => {
    expect(run(stateOf('A line', 'line', true), listCommand('bullets'))).toBe('- A line');
    expect(run(stateOf('- A line', 'line', true), listCommand('bullets'))).toBe('A line');
  });

  test('the other list changes the kind, and keeps the lines', () => {
    expect(run(stateOf('- One\n- Two', 'One', true), listCommand('numbers'))).toBe('1. One\n2. Two');
  });

  test('a line goes one level in under the line above, and back', () => {
    const nested = run(stateOf('- One\n- Two', 'Two', true), indentCommand('in'));
    expect(nested).toBe('- One\n  - Two');
    expect(run(stateOf(nested, 'Two', true), indentCommand('out'))).toBe('- One\n- Two');
  });

  test('outside a list, a level in is nothing', () => {
    const state = stateOf('A line', 'line', true);
    expect(indentCommand('in')(state)).toBe(false);
  });
});

describe('links', () => {
  test('a link on the selection, and its address read back', () => {
    const written = run(stateOf('See the page', 'page'), linkCommand('/about', undefined));
    expect(written).toBe('See the [page](/about)');
    expect(linkAddressIn(stateOf(written, 'pa', true))).toBe('/about');
  });

  test('with no words selected, the name of the page chosen goes in as the words', () => {
    expect(run(stateOf('See ', 'See', true), linkCommand('/about', 'About us'))).toBe(
      'See[About us](/about)',
    );
  });

  test('the cursor in a link changes its address; an empty one takes it away', () => {
    expect(run(stateOf('See [page](/a) now', 'pa', true), linkCommand('/b', undefined))).toBe(
      'See [page](/b) now',
    );
    expect(run(stateOf('See [page](/a) now', 'pa', true), linkCommand('', undefined))).toBe('See page now');
  });

  test('outside a link, an address is offered empty', () => {
    expect(linkAddressIn(stateOf('See page', 'pa', true))).toBe('');
  });
});

describe('colours', () => {
  test('one colour of the set, in place of another, and none', () => {
    const ocean = run(stateOf('One word here', 'word'), colourCommand('ocean'));
    expect(ocean).toBe('One :ocean[word] here');
    expect(run(stateOf(ocean, 'word'), colourCommand('brand'))).toBe('One :brand[word] here');
    expect(run(stateOf(ocean, 'word'), colourCommand(null))).toBe('One word here');
  });
});
