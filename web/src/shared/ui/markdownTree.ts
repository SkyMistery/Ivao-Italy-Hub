import type { Root } from 'mdast';
import { directiveToMarkdown } from 'mdast-util-directive';
import { gfmStrikethroughToMarkdown } from 'mdast-util-gfm-strikethrough';
import { toMarkdown, type Options as WritingOptions, type Unsafe } from 'mdast-util-to-markdown';
import remarkParse from 'remark-parse';
import { unified, type Plugin } from 'unified';

import { hubMarkdown } from './markdownSyntax';

/**
 * The hub's Markdown as a tree, both ways (design of phase 7, §2 point 1, §3.2): the reader of `MarkdownContent` and the
 * writing half of its two extensions, for whoever works on the tree — the writer in the page, the translation.
 *
 * ⚠️ Beside `markdownSyntax.ts` and not in it, because `MarkdownContent` imports that one and every page a visitor opens
 * draws with it: the writer is the editor's, and a visitor's page does not download it.
 */

/** The reader of `MarkdownContent`, whole: the same parser, the same two extensions, the same colours. */
const reader = unified()
  .use(remarkParse)
  .use(hubMarkdown as unknown as Plugin<[], Root>);

/**
 * A text read the way `MarkdownContent` reads it (design of phase 7, §2 point 1): the editor that writes in the page, and the
 * translation, take their tree from here and never from a reader of their own, because two readers of one text read it two
 * ways (the table of 7 November). The colours are already drawn: a directive that is not one is text again.
 */
export function readMarkdown(source: string): Root {
  return reader.runSync(reader.parse(source), source);
}

/**
 * The writing half of the two extensions, with only the escapes this reader needs.
 *
 * ⚠️ The libraries' own escapes are written for the whole of GFM and of directives, and this reader has a part of each:
 * they would write `10\:30` and `circa \~30\~ minuti`, a backslash in a sentence the staff wrote every day for a danger
 * that is not there (design of phase 7, §3.2). A colon is escaped only where it would open a colour, `:ocean[`; a tilde only
 * beside another, where two would strike.
 */
const COLOUR_OPENING: Unsafe = { character: ':', after: '[a-z]+\\[', inConstruct: 'phrasing' };

const strikethroughWriting = gfmStrikethroughToMarkdown();
const directiveWriting = directiveToMarkdown();
const besideTheStrike = strikethroughWriting.unsafe?.find((pattern) => pattern.character === '~');

const WRITING: WritingOptions = {
  bullet: '-',
  emphasis: '*',
  strong: '*',
  rule: '-',
  fences: true,
  listItemIndent: 'one',
  extensions: [
    {
      ...strikethroughWriting,
      unsafe:
        besideTheStrike === undefined
          ? []
          : [
              { ...besideTheStrike, after: '~' },
              { ...besideTheStrike, before: '~' },
            ],
    },
    {
      ...directiveWriting,
      unsafe: [
        ...(directiveWriting.unsafe ?? []).filter((pattern) => pattern.character !== ':'),
        COLOUR_OPENING,
      ],
    },
  ],
};

/**
 * A tree written back as the Markdown `readMarkdown` reads, in the forms the formatting bar of the panel writes (`**`, `*`,
 * `~~`, `-` and `1.`), so the text the panel shows after a writing in the page looks like one the panel wrote.
 */
export function writeMarkdown(tree: Root): string {
  return toMarkdown(tree, WRITING).replace(/\n$/, '');
}
