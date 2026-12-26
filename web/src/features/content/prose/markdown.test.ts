import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { DOMParser as ProseParser, DOMSerializer } from 'prosemirror-model';
import { describe, expect, test } from 'vitest';

import { composeRegistry } from '../../../app/registry';

import { drawnHtml, drawnShape } from './drawn';
import { docToMarkdown, markdownToDoc } from './markdown';
import { proseSchema } from './schema';

/**
 * The converter alone (design of phase 7, §3.9): every Markdown text the hub ships, and every case the reader was measured
 * on, goes Markdown → ProseMirror → Markdown and is **drawn the same** by `MarkdownContent`; and a second trip changes
 * nothing more, so the writer is stable.
 */

const root = resolve(process.cwd(), '..');

function stringsOf(value: unknown, into: string[] = []): string[] {
  if (typeof value === 'string') {
    into.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => stringsOf(item, into));
  } else if (value !== null && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      // A seed names a translated string with `{ "$t": key }`: the words are in the language files, read below.
      if (key !== '$t') {
        stringsOf(item, into);
      }
    }
  }
  return into;
}

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as unknown;

/**
 * Every string of the seeds, in every language: not only the fields the schemas mark `markdown`, because a title read as
 * Markdown must come back drawn the same too, and more texts is a stronger proof.
 */
const seedTexts = [
  ...readdirSync(`${root}/locales`).flatMap((lang) =>
    stringsOf(readJson(`${root}/locales/${lang}/seed.json`)),
  ),
  ...readdirSync(`${root}/seed`).flatMap((directory) =>
    readdirSync(`${root}/seed/${directory}`)
      .filter((file) => file.endsWith('.json'))
      .flatMap((file) => stringsOf(readJson(`${root}/seed/${directory}/${file}`))),
  ),
];

/** Every string of the example of every block, the core's and the modules'. */
const exampleTexts = composeRegistry().blocks.flatMap((block) => stringsOf(block.example));

/** The table of 7 November and the cases of `markdownSyntax` (`MarkdownContent.test.tsx`). */
const readerCases = [
  '| a | b |\n|---|---|\n| 1 | 2 |',
  'nota[^1]\n\n[^1]: testo della nota',
  '- [ ] da fare',
  'vedi www.ivao.aero',
  'alle 10:30 in punto',
  'Frequenza:LIRF_APP',
  'nota:importante',
  ':ocean senza parole',
  ':ocean[] senza parole',
  'ore 10:30[1]',
  ':smile: e basta',
  'un nome:strano{a=1} qui',
  '::leaf',
  ':::note',
  ':::note\ncontenuto\n:::\n\ndopo',
  '~~via~~',
  'circa ~30~ minuti',
  'una :brand[parola] qui',
  'una :ocean[parola] qui',
  'una :aurora[parola] qui',
  'una :danger[parola] qui',
  'una :orange[parola] qui',
  ':ocean[una **parola**]',
  ':ocean[[pagina](/about)]',
  '[:ocean[pagina]](/about)',
  ':ocean[parola]{.x style="color:red" onclick="y"}',
  '![foto:bella 10:30](/x.png)',
  '![il **logo**](/x.png)',
  '[see [here]](//elsewhere.example)',
  '[there][r]\n\n[r]: //elsewhere.example',
  '[ok](/about)',
  '[ok][r]\n\n[r]: https://example.org',
  'A paragraph with a [link](https://example.com).\n\n- and a list',
  '<script>alert(1)</script>',
];

/** What the schema has a node or a mark for, and the corners of the writer, one by one. */
const writerCases = [
  '',
  '# Uno\n\n## Due\n\n### Tre\n\n#### Quattro\n\n##### Cinque\n\n###### Sei',
  'Titolo\n======\n\nSotto\n------',
  '#',
  '_corsivo_ e *corsivo*, __forte__ e **forte**, ***tutti e due***',
  '**forte *e corsivo***, *corsivo **e forte***',
  '**a** **b**',
  '* uno\n* due\n\n+ tre',
  '- uno\n- due\n\n- tre',
  '- uno\n  - due\n    - tre\n- quattro',
  '1. uno\n2. due\n3. tre',
  '3. tre\n4. quattro',
  '1) uno\n2) due',
  '-\n- vuoto sopra',
  '- uno\n\n  ancora uno\n- due',
  '- > citazione\n- ```\n  codice\n  ```',
  '> una citazione\n> su due righe\n>\n> > e una dentro',
  '>',
  '```ts title="x"\nconst a = 1;\n```',
  '    codice rientrato',
  '~~~\ncon le tilde\n~~~',
  '`codice` e ``con un ` dentro``',
  '**`forte`** e [`link`](/a)',
  'riga\\\ndue, e riga  \ntre',
  'un a capo\nmorbido',
  '---\n\n***\n\n___',
  '![foto](/x.png "titolo") e [link](/a "titolo")',
  '[![foto](/x.png)](/a)',
  '[uno][] e [due] e [tre][x]\n\n[uno]: /1\n[due]: /2 "Due"\n[x]: </con spazio>',
  '[a][r] [b][R]\n\n[r]: /primo\n[R]: /secondo',
  '<div>\nhtml su righe sue\n</div>\n\ndopo',
  'in riga <b>html</b> e <!-- commento -->',
  '&amp; &copy; &#35; \\* \\_ \\# \\[',
  'un * letterale, un _ letterale, LIRF_APP, a*b*c, snake_case_word',
  '2 * 3 = 6 e 4 [nota] e #hashtag e 1. non lista',
  '\\:ocean[scritto così]',
  ':ocean[una] :danger[due]',
  ':ocean[una :danger[dentro] fuori]',
  ':ocean[vedi [questa](/a) pagina]',
  '~~:ocean[barrato]~~ e :ocean[~~barrato~~]',
  '~~a~~~b',
  'a ~~ b',
  '<https://example.org> e <mail@example.org>',
  '# Titolo con **forte** e :ocean[colore]',
  'riga con spazi finali   ',
  '1986\\. Un anno',
  '+ uno',
  '* * *',
  '[uno](javascript:alert(1)) e ![due](javascript:alert(1)) e [tre](/a	b)',
  '[con titolo](https://example.org "Il titolo") e ![foto](https://example.org/x.png)',
];

const corpus = [...new Set([...seedTexts, ...exampleTexts, ...readerCases, ...writerCases])];

/** A name a reader of the run can find the text by: its start, and where it came from in the list. */
const cases = corpus.map(
  (source, index) => [`#${index} ${JSON.stringify(source).slice(0, 60)}`, source] as const,
);

const trip = (source: string) => docToMarkdown(markdownToDoc(source));

describe('the converter', () => {
  test('there are texts to try it on, from the seeds and from the examples', () => {
    // The guard that stops every case below from passing because a path was wrong.
    expect(seedTexts.length).toBeGreaterThan(100);
    expect(exampleTexts.length).toBeGreaterThan(50);
  });

  test.each(cases)('%s comes back drawn the same', (_, source) => {
    expect(drawnShape(trip(source))).toBe(drawnShape(source));
  });

  test.each(cases)('%s is stable after one trip', (_, source) => {
    const once = trip(source);
    expect(trip(once)).toBe(once);
  });
});

describe('what the writer writes', () => {
  test.each([
    ['_corsivo_', '*corsivo*'],
    ['__forte__', '**forte**'],
    ['* uno\n* due', '- uno\n- due'],
    ['1. uno\n1. due', '1. uno\n2. due'],
    ['~~via~~', '~~via~~'],
    ['una :ocean[parola] qui', 'una :ocean[parola] qui'],
  ])('%j is written the way the bar of the panel writes it: %j', (source, written) => {
    expect(trip(source)).toBe(written);
  });

  test.each([
    'alle 10:30 in punto',
    'Frequenza:LIRF_APP',
    'circa ~30~ minuti',
    'nota:importante',
    ':smile: e basta',
  ])(
    '%j gets no backslash: a colon and a tilde are escaped only where they would mean something',
    (source) => {
      expect(trip(source)).toBe(source);
    },
  );

  /** The writer's own escape of a bracket comes with it, as on `[nota]` anywhere, and the page draws it the same. */
  test('a colour written as words stays words', () => {
    expect(trip('\\:ocean[scritto così]')).toBe('\\:ocean\\[scritto così]');
    expect(drawnShape(trip('\\:ocean[scritto così]'))).toBe(drawnShape('\\:ocean[scritto così]'));
  });

  /** §3.2: a rewrite that fills a common text with backslashes stops the PR. These are the texts the hub ships. */
  test('no text of the seeds or of the examples gains a backslash', () => {
    const gaining = [...new Set([...seedTexts, ...exampleTexts])].filter((source) => {
      const count = (text: string) => text.split('\\').length - 1;
      return count(trip(source)) > count(source);
    });

    expect(gaining).toEqual([]);
  });

  /**
   * The strict form of the check, where it holds: the texts the hub ships come back with the same static HTML, not only the
   * same drawing (measured on 1 December 2026: every one of them comes back written exactly as it was).
   */
  test('every text of the seeds and of the examples comes back with the same static HTML', () => {
    const changed = [...new Set([...seedTexts, ...exampleTexts])].filter(
      (source) => drawnHtml(trip(source)) !== drawnHtml(source),
    );

    expect(changed).toEqual([]);
  });
});

describe('the schema', () => {
  test('a colour around a link is left outside it, where it does not show, and one inside stays', () => {
    expect(trip(':ocean[[pagina](/about)]')).toBe('[pagina](/about)');
    expect(trip('[:ocean[pagina]](/about)')).toBe('[:ocean[pagina]](/about)');
  });

  /**
   * The master's review of #565, point 2: an empty link has no words for a mark to sit on, and goes. The page drew it as an
   * `<a>` with nothing in it: no reader sees it, and a keyboard stopped on it for nothing. A link around a picture stays.
   */
  test('an empty link goes, and a link around a picture stays', () => {
    expect(trip('[](/a)')).toBe('');
    expect(trip('x [](/a) y')).toBe('x  y');
    expect(trip('[![foto](/x.png)](/a)')).toBe('[![foto](/x.png)](/a)');
  });

  /**
   * The master's review of #565, point 1: the editor draws every address the way `MarkdownContent` does, so one the content's
   * rule refuses is no link there either, and a link leads outside the same way.
   */
  test.each(cases)('%s draws the addresses MarkdownContent draws', (_, source) => {
    const addresses = (root: ParentNode) => [
      ...[...root.querySelectorAll('a')].map((a) =>
        ['href', 'target', 'rel', 'title'].map((name) => a.getAttribute(name)).join(' | '),
      ),
      ...[...root.querySelectorAll('img')].map((img) =>
        ['src', 'alt', 'title'].map((name) => img.getAttribute(name)).join(' | '),
      ),
    ];

    const fromSchema = document.createElement('div');
    fromSchema.appendChild(
      DOMSerializer.fromSchema(proseSchema).serializeFragment(markdownToDoc(source).content),
    );
    const fromRenderer = document.createElement('div');
    fromRenderer.innerHTML = drawnHtml(source);

    expect(addresses(fromSchema)).toEqual(addresses(fromRenderer));
  });

  /** The master's review of #565, point 3: a service that drops `data-level` still gives the headings back. */
  test('a heading without its level is read by its tag', () => {
    const host = document.createElement('div');
    host.innerHTML = '<h2>uno</h2><h3>due</h3><h4>tre</h4><h5>cinque</h5><h6>sei</h6>';

    const back = ProseParser.fromSchema(proseSchema).parse(host);
    expect(docToMarkdown(back)).toBe('# uno\n\n## due\n\n### tre\n\n##### cinque\n\n###### sei');
  });

  /** The trip of a translation (§4.4): the document drawn as HTML by the schema is read back as the same document. */
  test.each(cases)('%s goes through its own HTML and back unchanged', (_, source) => {
    const doc = markdownToDoc(source);
    const host = document.createElement('div');
    host.appendChild(DOMSerializer.fromSchema(proseSchema).serializeFragment(doc.content));

    const back = ProseParser.fromSchema(proseSchema).parse(host, { preserveWhitespace: 'full' });
    expect(docToMarkdown(back)).toBe(docToMarkdown(doc));
  });
});
