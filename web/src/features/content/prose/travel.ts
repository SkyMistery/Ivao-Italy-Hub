import { DOMParser as ProseParser, DOMSerializer, type DOMOutputSpec } from 'prosemirror-model';

import { docToMarkdown, markdownToDoc } from './markdown';
import { proseSchema } from './schema';

/**
 * The trip of a Markdown field through the translation service (design of phase 7, §4.4). The service translates plain text
 * or HTML, and Markdown sent as text comes back with its marks moved (`**` cut off the word, lists renumbered); so the field
 * travels **as HTML**, written and read with the schema of §3.2 in both directions: Markdown → document (`markdownToDoc`) →
 * HTML (`DOMSerializer`), and the answer HTML → document (`DOMParser`) → Markdown (`docToMarkdown`). No new dependency, no
 * second converter.
 *
 * ⚠️ Code — in a line or in a block — and HTML written on lines of its own go out marked `notranslate`, which the service
 * leaves as it is: a callsign or an ICAO code stays what it was. That is the `toDOM` of the trip, not of the page, so it lives
 * here and the schema does not change.
 */

const NO_TRANSLATE = 'notranslate';

const { nodes, marks } = DOMSerializer.fromSchema(proseSchema);

const travel = new DOMSerializer(
  {
    ...nodes,
    code_block: (node) =>
      [
        'pre',
        {
          class: NO_TRANSLATE,
          ...(node.attrs.lang === null ? {} : { 'data-lang': node.attrs.lang as string }),
          ...(node.attrs.meta === null ? {} : { 'data-meta': node.attrs.meta as string }),
        },
        ['code', 0],
      ] satisfies DOMOutputSpec,
    // HTML written on lines of its own, which the page draws as the words that were written: not words to translate.
    html_block: () => ['div', { 'data-html': '', class: NO_TRANSLATE }, 0] satisfies DOMOutputSpec,
  },
  {
    ...marks,
    code: () => ['code', { class: NO_TRANSLATE }, 0] satisfies DOMOutputSpec,
  },
);

const parser = ProseParser.fromSchema(proseSchema);

/** A Markdown text as the HTML the service is sent. */
export function markdownToHtml(source: string): string {
  // Built in a document of its own: in the page's, a picture starts loading as soon as its element exists.
  const inert = document.implementation.createHTMLDocument('');
  const host = inert.createElement('div');
  host.appendChild(travel.serializeFragment(markdownToDoc(source).content, { document: inert }));
  return host.innerHTML;
}

/**
 * The HTML the service answered, back into Markdown. It is read in a document of its own (`DOMParser` of the browser), which
 * runs no script and loads no picture: what a service answers is not trusted to touch the page.
 */
export function htmlToMarkdown(html: string): string {
  const inert = new window.DOMParser().parseFromString(html, 'text/html');
  return docToMarkdown(parser.parse(inert.body, { preserveWhitespace: 'full' }));
}
