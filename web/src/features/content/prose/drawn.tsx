import { renderToStaticMarkup } from 'react-dom/server';

import { MarkdownContent } from '../../../shared/ui/MarkdownContent';

/**
 * What `MarkdownContent` draws for a text, in a form two drawings can be compared by (design of phase 7, §3.9): the static
 * HTML, with the blocks exactly as drawn and each run of words with the set of marks it is drawn with.
 *
 * Only for the tests. The marks are a set and not a nesting because a document of ProseMirror is flat: `<strong><em>` and
 * `<em><strong>` are the same bold italic words, and the writer may write either. **The colour is not a set**: the colour a
 * word shows is the innermost of a colour, a link and code in a line, the way the stylesheet resolves it, so a rewrite that
 * moved a colour inside a link, where it shows, from outside, where it does not, is a different drawing and fails.
 */
export function drawnShape(source: string): string {
  const html = renderToStaticMarkup(<MarkdownContent source={source} />);
  const host = document.createElement('div');
  host.innerHTML = html;

  const out: string[] = [];
  walk(host, { marks: [], colour: '' }, out);
  return out.join('');
}

/** The exact static HTML, for the measure of how often the writer changes the markup without changing the drawing. */
export const drawnHtml = (source: string) => renderToStaticMarkup(<MarkdownContent source={source} />);

interface Style {
  readonly marks: readonly string[];
  readonly colour: string;
}

const BLOCKS = new Set([
  'DIV',
  'P',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'UL',
  'OL',
  'LI',
  'BLOCKQUOTE',
  'PRE',
  'HR',
]);

const attributes = (element: Element) =>
  [...element.attributes]
    .map((attribute) => `${attribute.name}="${attribute.value}"`)
    .sort()
    .join(' ');

const styleKey = (style: Style) => `{${[...new Set(style.marks)].sort().join(',')}|${style.colour}}`;

function walk(parent: Node, style: Style, out: string[]) {
  let run: { text: string; key: string } | null = null;

  const flush = () => {
    if (run !== null) {
      out.push(`${run.key}${JSON.stringify(run.text)}`);
      run = null;
    }
  };

  const inline = (node: Node, current: Style) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const key = styleKey(current);
      const text = node.textContent ?? '';
      if (run?.key === key) {
        run.text += text;
      } else {
        flush();
        run = { text, key };
      }
      return;
    }

    if (!(node instanceof Element)) {
      return;
    }

    if (BLOCKS.has(node.tagName) || node.parentElement?.tagName === 'PRE') {
      flush();
      out.push(`<${node.tagName} ${attributes(node)}>`);
      walk(node, current, out);
      out.push(`</${node.tagName}>`);
      return;
    }

    if (node.tagName === 'IMG' || node.tagName === 'BR') {
      flush();
      out.push(`${styleKey(current)}<${node.tagName} ${attributes(node)}>`);
      return;
    }

    const next: Style = (() => {
      switch (node.tagName) {
        case 'STRONG':
        case 'EM':
        case 'DEL':
          return { ...current, marks: [...current.marks, node.tagName] };
        case 'CODE':
          return { marks: [...current.marks, 'CODE'], colour: 'code' };
        case 'A':
          return { marks: [...current.marks, `A ${attributes(node)}`], colour: 'link' };
        case 'SPAN':
          return { ...current, colour: node.className };
        default:
          return { ...current, marks: [...current.marks, `${node.tagName} ${attributes(node)}`] };
      }
    })();

    node.childNodes.forEach((child) => inline(child, next));
  };

  parent.childNodes.forEach((child) => inline(child, style));
  flush();
}
