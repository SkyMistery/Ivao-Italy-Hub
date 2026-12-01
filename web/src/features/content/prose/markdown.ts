import type {
  BlockContent,
  Definition,
  DefinitionContent,
  ListItem,
  PhrasingContent,
  Root,
  RootContent,
} from 'mdast';
import type { Mark, Node } from 'prosemirror-model';

import { readMarkdown, writeMarkdown } from '../../../shared/ui/markdownTree';

import { proseSchema } from './schema';

/**
 * Markdown ↔ ProseMirror (design of phase 7, §3.2): the only new code between the text a block saves and the writer in the
 * page. The Markdown is read by `MarkdownContent`'s own reader into `mdast`, turned into a document of `proseSchema`, and
 * written back through `mdast` by the writing half of the same extensions. The text saved stays Markdown, with the same
 * syntax (§2 point 3).
 *
 * ⚠️ The writer normalises, and that is wanted: `_corsivo_` comes back `*corsivo*`, a `*` list a `-` list, a reference link
 * an inline one, a literal `*` as `\*`. What it must never do is change what the page draws, and `markdown.test.ts` proves
 * it on every text of the seeds and of the examples (§3.9).
 */

const { nodes, marks } = proseSchema;

/** The order of the marks in the schema, outermost first where two cover the same words. */
const RANK = new Map(Object.values(marks).map((type, index) => [type, index]));

type Flow = RootContent | BlockContent | DefinitionContent;

/** The reader's tree into a document. An empty text is a document with one empty paragraph, where the cursor can go. */
export function markdownToDoc(source: string): Node {
  const tree = readMarkdown(source);
  const definitions = new Map<string, Definition>();

  // The first definition of a label wins, as it does for the reader (CommonMark, «Link reference definitions»).
  for (const child of tree.children) {
    visitDefinitions(child, definitions);
  }

  const blocks = flow(tree.children, definitions);
  return nodes.doc.create(null, blocks.length > 0 ? blocks : [nodes.paragraph.create()]);
}

/** A document back into the Markdown a block saves. */
export function docToMarkdown(doc: Node): string {
  const tree: Root = { type: 'root', children: flowOut(doc) };
  return writeMarkdown(tree);
}

function visitDefinitions(node: Flow | PhrasingContent | ListItem, definitions: Map<string, Definition>) {
  if (node.type === 'definition') {
    if (!definitions.has(node.identifier)) {
      definitions.set(node.identifier, node);
    }
    return;
  }

  if ('children' in node) {
    for (const child of node.children as (Flow | ListItem)[]) {
      visitDefinitions(child, definitions);
    }
  }
}

function flow(children: readonly (Flow | ListItem)[], definitions: Map<string, Definition>): Node[] {
  return children.flatMap((child): Node[] => {
    switch (child.type) {
      case 'paragraph':
        return [nodes.paragraph.create(null, inline(child.children, [], definitions))];
      case 'heading':
        return [nodes.heading.create({ level: child.depth }, inline(child.children, [], definitions))];
      case 'blockquote':
        return [nodes.blockquote.create(null, filled(flow(child.children, definitions)))];
      case 'list':
        return [
          child.ordered === true
            ? nodes.ordered_list.create(
                { start: child.start ?? 1, spread: child.spread === true },
                flow(child.children, definitions),
              )
            : nodes.bullet_list.create({ spread: child.spread === true }, flow(child.children, definitions)),
        ];
      case 'listItem':
        return [
          nodes.list_item.create(
            { spread: child.spread === true },
            filled(flow(child.children, definitions)),
          ),
        ];
      case 'code':
        return [
          nodes.code_block.create(
            { lang: child.lang ?? null, meta: child.meta ?? null },
            child.value === '' ? [] : [proseSchema.text(child.value)],
          ),
        ];
      case 'html':
        return [nodes.html_block.create(null, child.value === '' ? [] : [proseSchema.text(child.value)])];
      case 'thematicBreak':
        return [nodes.horizontal_rule.create()];
      case 'definition':
        // Drawn as nothing: its address is already on every link that names it.
        return [];
      default:
        throw new Error(`The reader gave a block the writer does not know: ${child.type}`);
    }
  });
}

/** A container the Markdown left empty (`>` alone, `-` alone) holds an empty paragraph, which is written as nothing. */
const filled = (children: Node[]) => (children.length > 0 ? children : [nodes.paragraph.create()]);

function inline(
  children: readonly PhrasingContent[],
  active: readonly Mark[],
  definitions: Map<string, Definition>,
): Node[] {
  const within = (mark: Mark, of: readonly PhrasingContent[]) =>
    inline(of, mark.addToSet(active), definitions);

  return children.flatMap((child): Node[] => {
    switch (child.type) {
      case 'text':
        return child.value === '' ? [] : [proseSchema.text(child.value, active)];
      // HTML in a line is drawn as the words it is (`MarkdownContent`), so it is words; the writer escapes its `<`.
      case 'html':
        return child.value === '' ? [] : [proseSchema.text(child.value, active)];
      case 'emphasis':
        return within(marks.em.create(), child.children);
      case 'strong':
        return within(marks.strong.create(), child.children);
      case 'delete':
        return within(marks.strike.create(), child.children);
      case 'inlineCode':
        return child.value === ''
          ? []
          : [proseSchema.text(child.value, marks.code.create().addToSet(active))];
      case 'break':
        return [nodes.hard_break.create(null, null, active)];
      case 'textDirective':
        // Only a colour of the set gets this far: the reader made every other directive text (`markdownSyntax.ts`).
        return within(marks.colour.create({ name: child.name }), child.children);
      case 'link':
        return linked(child.url, child.title ?? null, child.children, active, definitions);
      case 'linkReference': {
        const definition = definitions.get(child.identifier);
        return definition === undefined
          ? inline(child.children, active, definitions)
          : linked(definition.url, definition.title ?? null, child.children, active, definitions);
      }
      case 'image':
        return [picture(child.url, child.alt ?? null, child.title ?? null, active)];
      case 'imageReference': {
        const definition = definitions.get(child.identifier);
        return definition === undefined
          ? []
          : [picture(definition.url, child.alt ?? null, definition.title ?? null, active)];
      }
      default:
        throw new Error(`The reader gave a piece of a line the writer does not know: ${child.type}`);
    }
  });
}

/**
 * ⚠️ A colour around a link does not show: the link draws in its own colour (`PROSE_CLASSES.link`), whatever is around it.
 * So the words of a link leave the colour outside behind, and the page draws what it drew; a colour inside the link stays,
 * and shows.
 */
function linked(
  url: string,
  title: string | null,
  children: readonly PhrasingContent[],
  active: readonly Mark[],
  definitions: Map<string, Definition>,
) {
  const outside = active.filter((mark) => mark.type !== marks.colour);
  return inline(children, marks.link.create({ href: url, title }).addToSet(outside), definitions);
}

const picture = (src: string, alt: string | null, title: string | null, active: readonly Mark[]) =>
  nodes.image.create({ src, alt, title }, null, active);

function flowOut(parent: Node): Flow[] {
  const out: Flow[] = [];

  parent.forEach((child) => {
    const block = blockOut(child);
    if (block !== null) {
      out.push(block);
    }
  });

  return out;
}

function blockOut(node: Node): Flow | null {
  switch (node.type) {
    case nodes.paragraph:
      // A paragraph left empty is written as nothing, as the panel's empty line is.
      return node.childCount === 0 ? null : { type: 'paragraph', children: phrasingOut(node) };
    case nodes.heading:
      return {
        type: 'heading',
        depth: node.attrs.level as 1 | 2 | 3 | 4 | 5 | 6,
        children: phrasingOut(node),
      };
    case nodes.blockquote:
      return { type: 'blockquote', children: flowOut(node) as BlockContent[] };
    case nodes.bullet_list:
    case nodes.ordered_list: {
      const items: ListItem[] = [];
      node.forEach((item) => {
        items.push({
          type: 'listItem',
          spread: item.attrs.spread as boolean,
          children: flowOut(item) as BlockContent[],
        });
      });
      return node.type === nodes.ordered_list
        ? {
            type: 'list',
            ordered: true,
            start: node.attrs.start as number,
            spread: node.attrs.spread as boolean,
            children: items,
          }
        : { type: 'list', ordered: false, spread: node.attrs.spread as boolean, children: items };
    }
    case nodes.code_block:
      return {
        type: 'code',
        lang: node.attrs.lang as string | null,
        meta: node.attrs.meta as string | null,
        value: node.textContent,
      };
    case nodes.html_block:
      return { type: 'html', value: node.textContent };
    case nodes.horizontal_rule:
      return { type: 'thematicBreak' };
    default:
      throw new Error(`The document has a block the Markdown does not know: ${node.type.name}`);
  }
}

/** A piece of a line that holds others, in `mdast`. */
type Holder = Extract<PhrasingContent, { children: PhrasingContent[] }>;

function holderOf(mark: Mark): Holder {
  switch (mark.type) {
    case marks.link:
      return {
        type: 'link',
        url: mark.attrs.href as string,
        title: mark.attrs.title as string | null,
        children: [],
      };
    case marks.colour:
      return { type: 'textDirective', name: mark.attrs.name as string, attributes: {}, children: [] };
    case marks.strong:
      return { type: 'strong', children: [] };
    case marks.em:
      return { type: 'emphasis', children: [] };
    case marks.strike:
      return { type: 'delete', children: [] };
    default:
      throw new Error(`The document has a mark the Markdown does not know: ${mark.type.name}`);
  }
}

function leafOf(node: Node): PhrasingContent {
  if (node.isText) {
    const value = node.text ?? '';
    return node.marks.some((mark) => mark.type === marks.code)
      ? { type: 'inlineCode', value }
      : { type: 'text', value };
  }

  if (node.type === nodes.image) {
    return {
      type: 'image',
      url: node.attrs.src as string,
      alt: node.attrs.alt as string | null,
      title: node.attrs.title as string | null,
    };
  }

  if (node.type === nodes.hard_break) {
    return { type: 'break' };
  }

  throw new Error(`The document has a piece of a line the Markdown does not know: ${node.type.name}`);
}

/**
 * The flat marks of a line back into the nesting of the Markdown. A mark that goes on over the next pieces is opened outside
 * one that stops sooner, so `**bold *and italic***` comes back as one bold and not as two; between two marks that cover the
 * same words the order of the schema decides, outermost first (`schema.ts`). Code in a line is never a holder: it is the
 * leaf itself.
 */
function phrasingOut(parent: Node): PhrasingContent[] {
  const pieces: Node[] = [];
  parent.forEach((child) => pieces.push(child));

  const root: PhrasingContent[] = [];
  const open: { mark: Mark; holder: Holder }[] = [];
  const holding = () => open.at(-1)?.holder.children ?? root;

  const holders = (node: Node) => node.marks.filter((mark) => mark.type !== marks.code);

  /** How many pieces from `index` on carry `mark`. */
  const reach = (mark: Mark, index: number) => {
    let count = 0;
    while (index + count < pieces.length && mark.isInSet(pieces[index + count]?.marks ?? [])) {
      count += 1;
    }
    return count;
  };

  pieces.forEach((piece, index) => {
    const wanted = holders(piece);

    // Keep open what this piece still carries, from the outside in; close the rest.
    let kept = 0;
    while (open[kept]?.mark.isInSet(wanted) === true) {
      kept += 1;
    }
    open.length = kept;

    const opening = wanted
      .filter((mark) => !open.some((entry) => entry.mark.eq(mark)))
      .map((mark) => ({ mark, reach: reach(mark, index), rank: RANK.get(mark.type) ?? 0 }))
      .sort((a, b) => b.reach - a.reach || a.rank - b.rank);

    for (const { mark } of opening) {
      const holder = holderOf(mark);
      holding().push(holder);
      open.push({ mark, holder });
    }

    holding().push(leafOf(piece));
  });

  return mergeText(root);
}

/** Two texts side by side are one text: the writer would otherwise read the seam as nothing, which is right, but untidy. */
function mergeText(children: PhrasingContent[]): PhrasingContent[] {
  const merged: PhrasingContent[] = [];

  for (const child of children) {
    if ('children' in child) {
      child.children = mergeText(child.children);
    }

    const last = merged.at(-1);
    if (last?.type === 'text' && child.type === 'text') {
      last.value += child.value;
    } else {
      merged.push(child);
    }
  }

  return merged;
}
