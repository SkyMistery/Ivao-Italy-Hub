import { Schema, type DOMOutputSpec } from 'prosemirror-model';

import { PROSE_CLASSES } from '../../../shared/ui/markdownSyntax';
import { isTextColour, textColourClass } from '../../../shared/ui/textColours';

/**
 * The document of the writer in the page (design of phase 7, §3.2): a node or a mark for **every element `MarkdownContent`
 * draws**, not only for those the formatting bar has a key for, so a saved text goes in and comes out drawn the same.
 * What the reader reads as text — a GFM table, `:::note`, `10:30` — is text here too.
 *
 * Each element is drawn with the class `MarkdownContent` gives it (`PROSE_CLASSES`), so the page looks like the page while
 * somebody writes in it; and each is read back from that same element, which is the trip of a translation (§4.4).
 *
 * ⚠️ Two things a reader of this schema would not guess:
 * - A soft line break of the Markdown is a `\n` inside a text node, as the reader gives it; the page draws it as a space.
 * - The order of the marks is the order they nest in when written, outermost first, where two of them cover the same
 *   words: a link holds a colour (`[:ocean[pagina]](/about)`), because a colour around a link does not show, the link's own
 *   colour does (`markdown.ts`).
 */

/** `#` is drawn as `h2`, a level down (`MarkdownContent`); `####` and below as the browser's own. */
const HEADING_TAGS = ['h2', 'h3', 'h4', 'h4', 'h5', 'h6'] as const;

const headingSpec = (level: number): DOMOutputSpec => {
  const tag = HEADING_TAGS[level - 1] ?? 'h6';
  const className = PROSE_CLASSES.headings[level - 1];
  // `###` and `####` are both an `h4` on the page: the level says which one a translation came back as.
  return [tag, { ...(className === undefined ? {} : { class: className }), 'data-level': String(level) }, 0];
};

export const proseSchema = new Schema({
  nodes: {
    doc: { content: 'block+' },

    paragraph: {
      group: 'block',
      content: 'inline*',
      parseDOM: [{ tag: 'p' }],
      toDOM: () => ['p', 0],
    },

    heading: {
      group: 'block',
      content: 'inline*',
      attrs: { level: { default: 1, validate: 'number' } },
      defining: true,
      parseDOM: [1, 2, 3, 4, 5, 6].map((level) => ({
        tag: `${HEADING_TAGS[level - 1]}[data-level="${level}"]`,
        attrs: { level },
      })),
      toDOM: (node) => headingSpec(node.attrs.level as number),
    },

    blockquote: {
      group: 'block',
      content: 'block+',
      defining: true,
      parseDOM: [{ tag: 'blockquote' }],
      toDOM: () => ['blockquote', { class: PROSE_CLASSES.blockquote }, 0],
    },

    /** `spread` is the Markdown's blank line between items, which draws each item's paragraphs as paragraphs. */
    bullet_list: {
      group: 'block',
      content: 'list_item+',
      attrs: { spread: { default: false, validate: 'boolean' } },
      parseDOM: [{ tag: 'ul', getAttrs: (dom) => ({ spread: dom.hasAttribute('data-spread') }) }],
      toDOM: (node) => [
        'ul',
        { class: PROSE_CLASSES.bulletList, ...(node.attrs.spread === true ? { 'data-spread': '' } : {}) },
        0,
      ],
    },

    ordered_list: {
      group: 'block',
      content: 'list_item+',
      attrs: {
        start: { default: 1, validate: 'number' },
        spread: { default: false, validate: 'boolean' },
      },
      parseDOM: [
        {
          tag: 'ol',
          getAttrs: (dom) => ({
            start: dom.hasAttribute('start') ? Number(dom.getAttribute('start')) : 1,
            spread: dom.hasAttribute('data-spread'),
          }),
        },
      ],
      toDOM: (node) => [
        'ol',
        {
          class: PROSE_CLASSES.orderedList,
          ...(node.attrs.start === 1 ? {} : { start: String(node.attrs.start) }),
          ...(node.attrs.spread === true ? { 'data-spread': '' } : {}),
        },
        0,
      ],
    },

    list_item: {
      content: 'block+',
      attrs: { spread: { default: false, validate: 'boolean' } },
      defining: true,
      parseDOM: [{ tag: 'li', getAttrs: (dom) => ({ spread: dom.hasAttribute('data-spread') }) }],
      toDOM: (node) => ['li', node.attrs.spread === true ? { 'data-spread': '' } : {}, 0],
    },

    /** A fenced or indented block of code: the page draws it as a `pre` with the class of the code in a line. */
    code_block: {
      group: 'block',
      content: 'text*',
      marks: '',
      code: true,
      defining: true,
      attrs: {
        lang: { default: null, validate: 'string|null' },
        meta: { default: null, validate: 'string|null' },
      },
      parseDOM: [
        {
          tag: 'pre',
          preserveWhitespace: 'full',
          getAttrs: (dom) => ({ lang: dom.getAttribute('data-lang'), meta: dom.getAttribute('data-meta') }),
        },
      ],
      toDOM: (node) => [
        'pre',
        {
          ...(node.attrs.lang === null ? {} : { 'data-lang': node.attrs.lang as string }),
          ...(node.attrs.meta === null ? {} : { 'data-meta': node.attrs.meta as string }),
        },
        ['code', { class: PROSE_CLASSES.code }, 0],
      ],
    },

    /**
     * HTML written on lines of its own. The hub never draws it as HTML: `MarkdownContent` draws what was written, as words
     * (docs/UI-GUIDELINES.md), so here it is words that are written back as they were.
     */
    html_block: {
      group: 'block',
      content: 'text*',
      marks: '',
      code: true,
      parseDOM: [{ tag: 'div[data-html]', preserveWhitespace: 'full' }],
      toDOM: () => ['div', { 'data-html': '' }, 0],
    },

    horizontal_rule: {
      group: 'block',
      parseDOM: [{ tag: 'hr' }],
      toDOM: () => ['hr'],
    },

    text: { group: 'inline' },

    image: {
      group: 'inline',
      inline: true,
      atom: true,
      draggable: true,
      attrs: {
        src: { validate: 'string' },
        alt: { default: null, validate: 'string|null' },
        title: { default: null, validate: 'string|null' },
      },
      parseDOM: [
        {
          tag: 'img[src]',
          getAttrs: (dom) => ({
            src: dom.getAttribute('src') ?? '',
            alt: dom.getAttribute('alt'),
            title: dom.getAttribute('title'),
          }),
        },
      ],
      toDOM: (node) => [
        'img',
        {
          src: node.attrs.src as string,
          ...(node.attrs.alt === null ? {} : { alt: node.attrs.alt as string }),
          ...(node.attrs.title === null ? {} : { title: node.attrs.title as string }),
        },
      ],
    },

    hard_break: {
      group: 'inline',
      inline: true,
      selectable: false,
      parseDOM: [{ tag: 'br' }],
      toDOM: () => ['br'],
    },
  },

  marks: {
    link: {
      attrs: {
        href: { validate: 'string' },
        title: { default: null, validate: 'string|null' },
      },
      inclusive: false,
      parseDOM: [
        {
          tag: 'a[href]',
          getAttrs: (dom) => ({ href: dom.getAttribute('href') ?? '', title: dom.getAttribute('title') }),
        },
      ],
      toDOM: (mark) => [
        'a',
        {
          href: mark.attrs.href as string,
          ...(mark.attrs.title === null ? {} : { title: mark.attrs.title as string }),
          class: PROSE_CLASSES.link,
        },
        0,
      ],
    },

    /** `:ocean[parola]`, a name of the closed set only (`shared/ui/textColours.ts`); one colour at a time. */
    colour: {
      attrs: { name: { validate: (name) => typeof name === 'string' && isTextColour(name) } },
      parseDOM: [
        {
          tag: 'span',
          getAttrs: (dom) => {
            const name = /\btext-colour-([a-z]+)\b/.exec(dom.className)?.[1] ?? '';
            return isTextColour(name) ? { name } : false;
          },
        },
      ],
      toDOM: (mark) => ['span', { class: textColourClass(mark.attrs.name as 'brand') }, 0],
    },

    strong: {
      parseDOM: [{ tag: 'strong' }, { tag: 'b' }],
      toDOM: () => ['strong', 0],
    },

    em: {
      parseDOM: [{ tag: 'em' }, { tag: 'i' }],
      toDOM: () => ['em', 0],
    },

    strike: {
      parseDOM: [{ tag: 'del' }, { tag: 's' }],
      toDOM: () => ['del', 0],
    },

    /** Code in a line is always the innermost: the Markdown cannot write a mark inside it. */
    code: {
      code: true,
      parseDOM: [{ tag: 'code' }],
      toDOM: () => ['code', { class: PROSE_CLASSES.code }, 0],
    },
  },
});
