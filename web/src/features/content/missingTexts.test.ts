import { expect, test } from 'vitest';

import { registry } from '../../app/registry';
import type { Body } from '../../blocks';

import { missingInRow, missingTexts, sourceOf, textAt } from './missingTexts';

/**
 * What «Translate what is missing» finds (design of phase 7, §4.6): every translated text of the body still empty in the
 * language on screen while another language has it, read by each block's own schema, at the path the writer in the page
 * writes to.
 */

const LOCALES = ['en', 'it'];

function bodyOf(...blocks: { id: string; type: string; props: Record<string, unknown> }[]): Body {
  return {
    schemaVersion: 1,
    sections: [
      {
        id: 's1',
        key: null,
        // A section's name is not a text of the page: never asked for.
        title: { en: '', it: 'Introduzione' },
        layout: 'stacked',
        background: 'none',
        padding: 'md',
        width: 'default',
        blocks: blocks.slice(0, 1).map((block) => ({ ...block, version: 1, column: 0 })),
        sections: [
          {
            id: 's2',
            key: null,
            title: null,
            layout: 'stacked',
            background: 'none',
            padding: 'md',
            width: 'default',
            blocks: blocks.slice(1).map((block) => ({ ...block, version: 1, column: 0 })),
            sections: [],
          },
        ],
      },
    ],
  } as unknown as Body;
}

test('the texts empty in the language on screen, with where they go, in the order of the page, rows included', () => {
  const body = bodyOf(
    { id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: 'Chi siamo' } } },
    { id: 't', type: 'text', props: { markdown: { en: '', it: 'Una **parola**' } } },
    {
      id: 'c',
      type: 'cardGrid',
      props: {
        columns: 3,
        accent: 'brand',
        cards: [
          { title: { en: 'Written', it: 'Scritto' }, text: { en: '', it: 'Testo' } },
          { title: { en: '  ', it: 'Seconda' } },
        ],
      },
    },
  );

  expect(missingTexts(body, 'en', LOCALES, registry.blocks)).toEqual([
    { block: 'h', field: 'text', from: 'it', text: 'Chi siamo', markdown: false },
    { block: 't', field: 'markdown', from: 'it', text: 'Una **parola**', markdown: true },
    { block: 'c', field: 'cards.0.text', from: 'it', text: 'Testo', markdown: false },
    { block: 'c', field: 'cards.1.title', from: 'it', text: 'Seconda', markdown: false },
  ]);
});

test('a text written in no language, or written already, is not missing; nor is a block of a type this build does not know', () => {
  const body = bodyOf(
    { id: 'h', type: 'heading', props: { level: 2, text: { en: '', it: '' } } },
    { id: 't', type: 'text', props: { markdown: { en: 'Done', it: '' } } },
    { id: 'x', type: 'unknown.block', props: { text: { en: '', it: 'Sconosciuto' } } },
  );

  expect(missingTexts(body, 'en', LOCALES, registry.blocks)).toEqual([]);
  // In the other direction the written one is.
  expect(missingTexts(body, 'it', LOCALES, registry.blocks)).toEqual([
    { block: 't', field: 'markdown', from: 'en', text: 'Done', markdown: true },
  ]);
});

test('with more languages, the first written one in the division’s order is the source', () => {
  expect(sourceOf({ en: '', it: 'Ciao', de: 'Hallo' }, 'en', ['en', 'de', 'it'])).toBe('de');
  expect(sourceOf({ en: 'Hi', it: '' }, 'en', ['en', 'it'])).toBeNull();
  expect(sourceOf(undefined, 'en', ['en', 'it'])).toBeNull();
});

test('the row’s fields, and the text at a path', () => {
  expect(
    missingInRow(
      [
        { field: 'title', value: { en: '', it: 'Titolo' } },
        { field: 'summary', value: { en: 'Done', it: 'Fatto' } },
      ],
      'en',
      LOCALES,
    ),
  ).toEqual([{ block: null, field: 'title', from: 'it', text: 'Titolo', markdown: false }]);

  const props = { cards: [{ title: { en: 'A' } }, { title: { en: 'B', it: 'Bi' } }] };
  expect(textAt(props, 'cards.1.title', 'it')).toBe('Bi');
  expect(textAt(props, 'cards.0.title', 'it')).toBe('');
  expect(textAt(props, 'cards.7.title', 'en')).toBe('');
});
