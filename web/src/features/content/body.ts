import type { z } from 'zod';

import {
  newId,
  regionOf,
  spanOf,
  type BlockEnvelope,
  type Body,
  type Layout,
  type Region,
  type SectionEnvelope,
  type Span,
} from '../../blocks';
import { blankValues } from '../../shared/forms';
import { emptyLocalized } from '../../shared/i18n/localized';

/**
 * Changing a body, as functions that return a new one. The editor holds the draft in state and
 * saves it whole, so every operation here is a pure rewrite of the tree: no operation reaches into
 * the one the screen is currently drawing, and undoing is a matter of not calling the setter.
 *
 * Sections nest, so every walk here is recursive. Four is as deep as they go, which the server
 * enforces (`BlockDocumentWalker.MaxDepth`); the editor knows it only to stop offering a row where
 * the server would refuse one (`depthOf`).
 */

type SectionPatch = Partial<Omit<SectionEnvelope, 'id' | 'blocks' | 'sections'>>;

function mapSections(
  sections: SectionEnvelope[],
  change: (section: SectionEnvelope) => SectionEnvelope,
): SectionEnvelope[] {
  return sections.map((section) => change({ ...section, sections: mapSections(section.sections, change) }));
}

export function updateSection(body: Body, id: string, patch: SectionPatch): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) =>
      section.id === id ? { ...section, ...patch } : section,
    ),
  };
}

export function updateBlock(body: Body, id: string, patch: Partial<BlockEnvelope>): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => ({
      ...section,
      blocks: section.blocks.map((block) => (block.id === id ? { ...block, ...patch } : block)),
    })),
  };
}

/**
 * The props of a block with one language of one translated field written (design of phase 7, §3.5): the writer in the page
 * writes the language on screen, and the others stay as they were. `path` is the field's, `text` or `cards.2.title`.
 */
export function writtenAt(
  props: Record<string, unknown>,
  path: string,
  locale: string,
  text: string,
): Record<string, unknown> {
  const [step, ...rest] = path.split('.');
  if (step === undefined) {
    return props;
  }

  const here = props[step];

  if (rest.length === 0) {
    const value = here !== null && typeof here === 'object' && !Array.isArray(here) ? here : {};
    return { ...props, [step]: { ...value, [locale]: text } };
  }

  if (Array.isArray(here)) {
    const index = Number(rest[0]);
    const entry: unknown = here[index];
    if (!Number.isInteger(index) || entry === null || typeof entry !== 'object') {
      return props;
    }
    const list = [...(here as unknown[])];
    list[index] = writtenAt(entry as Record<string, unknown>, rest.slice(1).join('.'), locale, text);
    return { ...props, [step]: list };
  }

  return here !== null && typeof here === 'object'
    ? { ...props, [step]: writtenAt(here as Record<string, unknown>, rest.join('.'), locale, text) }
    : props;
}

export function findSection(body: Body, id: string): SectionEnvelope | undefined {
  for (const section of body.sections) {
    const found = section.id === id ? section : findSection({ ...body, sections: section.sections }, id);
    if (found !== undefined) {
      return found;
    }
  }

  return undefined;
}

/** How deep a section stands: 0 at the top of the page, 1 for a row in one, and so on; `undefined` if absent. */
export function depthOf(body: Body, id: string): number | undefined {
  const walk = (sections: SectionEnvelope[], depth: number): number | undefined => {
    for (const section of sections) {
      if (section.id === id) {
        return depth;
      }

      const below = walk(section.sections, depth + 1);
      if (below !== undefined) {
        return below;
      }
    }

    return undefined;
  };

  return walk(body.sections, 0);
}

/** Where a section stands among its siblings: the section it is a row of, `null` for one of the page, and its index. */
export function placeOf(body: Body, id: string): { parent: string | null; index: number } | undefined {
  const walk = (
    sections: SectionEnvelope[],
    parent: string | null,
  ): { parent: string | null; index: number } | undefined => {
    const index = sections.findIndex((section) => section.id === id);
    if (index !== -1) {
      return { parent, index };
    }

    for (const section of sections) {
      const below = walk(section.sections, section.id);
      if (below !== undefined) {
        return below;
      }
    }

    return undefined;
  };

  return walk(body.sections, null);
}

export function findBlock(
  body: Body,
  id: string,
): { block: BlockEnvelope; section: SectionEnvelope } | undefined {
  const walk = (
    sections: SectionEnvelope[],
  ): { block: BlockEnvelope; section: SectionEnvelope } | undefined => {
    for (const section of sections) {
      const block = section.blocks.find((candidate) => candidate.id === id);
      if (block !== undefined) {
        return { block, section };
      }

      const nested = walk(section.sections);
      if (nested !== undefined) {
        return nested;
      }
    }

    return undefined;
  };

  return walk(body.sections);
}

/**
 * A new section with the frame a section has when nobody has chosen one, at the top of the page or
 * **inside another one** — which is what the editor calls a *row*.
 *
 * `at` is the place among its siblings, for one inserted between two others (design of phase 3,
 * §4.1); with none it goes after the last.
 *
 * ⚠️ Nesting is not new: `MaxDepth` in the envelope validator has been 3 since M1, the renderer
 * draws a nested section inside its parent's width container, and `removeSection` prunes
 * recursively. What was missing was any way to make one, so none of the ten seeded pages and
 * templates has ever nested — we built three levels, validated them, drew them, and offered two
 * (nota `2026-09-10-che-cosa-fa-il-pagebuilder-di-hq.md`).
 *
 * What it buys: a section carries the frame — the background, the air around it, how wide it is —
 * and each row inside it carries its own column layout. So one band of colour can hold two columns
 * and then three, which before took two sections and therefore two bands.
 *
 * `region` puts a section of the first level in a side band of the page (design of phase 7, §5.4): it is born
 * `stacked`, the one shape a band takes, and a row never takes one.
 */
export function addSection(
  body: Body,
  locales: readonly string[],
  parentId?: string,
  at?: number,
  region?: Region | null,
): { body: Body; id: string } {
  const id = newId('s');
  const section: SectionEnvelope = {
    id,
    title: emptyLocalized(locales),
    layout: 'stacked',
    background: 'none',
    padding: 'md',
    width: 'default',
    blocks: [],
    sections: [],
  };

  const placed = (siblings: SectionEnvelope[], added: SectionEnvelope) =>
    siblings.toSpliced(at ?? siblings.length, 0, added);

  if (parentId === undefined) {
    const inPlace: SectionEnvelope =
      region === undefined || region === null ? section : { ...section, region };
    return { body: { ...body, sections: placed(body.sections, inPlace) }, id };
  }

  // A row is born without a frame of its own: the section around it already draws one, and a second
  // background inside the first is the thing that makes a page look assembled rather than composed.
  const row: SectionEnvelope = { ...section, background: 'none', padding: 'none' };

  return {
    body: {
      ...body,
      sections: mapSections(body.sections, (candidate) =>
        candidate.id === parentId ? { ...candidate, sections: placed(candidate.sections, row) } : candidate,
      ),
    },
    id,
  };
}

/**
 * A copy of a section right after it, among its siblings — new identifiers all the way down, no
 * capture carried over, and **no key**: a key names the section a template imposes, and a copy is
 * a section of the page's own (Carmine, 11 September 2026: a section set up well, background and
 * columns, is one to copy).
 */
export function duplicateSection(body: Body, id: string): { body: Body; id: string } {
  const copyId = newId('s');

  const clone = (section: SectionEnvelope, sectionId: string): SectionEnvelope => ({
    ...section,
    id: sectionId,
    key: null,
    required: null,
    locked: null,
    allowedBlocks: null,
    blocks: section.blocks.map((block) => ({ ...block, id: newId('b'), frozen: null })),
    sections: section.sections.map((nested) => clone(nested, newId('s'))),
  });

  const walk = (sections: SectionEnvelope[]): SectionEnvelope[] => {
    const index = sections.findIndex((section) => section.id === id);
    if (index >= 0) {
      return sections.toSpliced(index + 1, 0, clone(sections[index]!, copyId));
    }

    return sections.map((section) => ({ ...section, sections: walk(section.sections) }));
  };

  return { body: { ...body, sections: walk(body.sections) }, id: copyId };
}

export function removeSection(body: Body, id: string): Body {
  const prune = (sections: SectionEnvelope[]): SectionEnvelope[] =>
    sections
      .filter((section) => section.id !== id)
      .map((section) => ({ ...section, sections: prune(section.sections) }));

  return { ...body, sections: prune(body.sections) };
}

/**
 * Moves a section one place up or down **among its siblings**: a section of the page among the
 * page's sections, a row among the rows of its section. Until 11 September 2026 only the first
 * level moved, and the arrows on a row in the outline did nothing.
 *
 * On the first level the siblings are the sections **drawn with it** (design of phase 7, §5.4): the page's, or its side
 * band's. The sections of a body are one list wherever they stand, so the neighbour is the nearest one of the same place
 * in that direction, the way a block's is the nearest of its column (`moveBlock`); a section of the page never trades
 * places with one of a band, which would move nothing on the page.
 */
export function moveSection(body: Body, id: string, delta: -1 | 1): Body {
  const top = body.sections.findIndex((section) => section.id === id);
  if (top >= 0) {
    const region = regionOf(body.sections[top]!);
    let other = top + delta;
    while (other >= 0 && other < body.sections.length && regionOf(body.sections[other]!) !== region) {
      other += delta;
    }

    if (other < 0 || other >= body.sections.length) {
      return body;
    }

    const sections = [...body.sections];
    [sections[top], sections[other]] = [sections[other]!, sections[top]!];
    return { ...body, sections };
  }

  const walk = (sections: SectionEnvelope[]): SectionEnvelope[] =>
    sections.some((section) => section.id === id)
      ? move(sections, (section) => section.id === id, delta)
      : sections.map((section) => ({ ...section, sections: walk(section.sections) }));

  return { ...body, sections: walk(body.sections) };
}

/**
 * A section dropped onto another one (design M1 §9.3). Only within the same list: a drop that
 * crosses from one parent into another moves nothing, which is what makes the arrows and the drag
 * two ways of doing the *same* thing rather than two different powers. On the first level, only
 * within the same place, for the same reason: the page, or one side band (design of phase 7, §5.4).
 */
export function reorderSections(body: Body, activeId: string, overId: string): Body {
  const active = body.sections.find((section) => section.id === activeId);
  const over = body.sections.find((section) => section.id === overId);
  if (active !== undefined && over !== undefined && regionOf(active) !== regionOf(over)) {
    return body;
  }

  const walk = (sections: SectionEnvelope[]): SectionEnvelope[] => {
    const moved = reorder(sections, activeId, overId);
    return moved ?? sections.map((section) => ({ ...section, sections: walk(section.sections) }));
  };

  return { ...body, sections: walk(body.sections) };
}

/**
 * The same, for the blocks of one section — and of one **column**: the outline lists a column at a
 * time, and a block dropped onto one of another column would move in the list and not on the page.
 * Refused here, for the reason a drop across sections is: the drag and the arrows do the same thing.
 */
export function reorderBlocks(body: Body, activeId: string, overId: string): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => {
      const active = section.blocks.find((block) => block.id === activeId);
      const over = section.blocks.find((block) => block.id === overId);
      if (active !== undefined && over !== undefined && (active.column ?? 0) !== (over.column ?? 0)) {
        return section;
      }

      const moved = reorder(section.blocks, activeId, overId);
      return moved === null ? section : { ...section, blocks: moved };
    }),
  };
}

/** How a block starts: a data block live, because capturing is a decision somebody makes, and only once it is published. */
export function startingMode(kind: string): 'live' | null {
  return kind === 'Data' ? 'live' : null;
}

/**
 * A block as it is born, by the editor's hand or from a file (PR 3.0b): nothing captured, no width of its own, no code
 * unless it brings some, on the left unless a file says otherwise (PR 3.9). One place, so that the two never make
 * different blocks.
 */
export function newBlock(fields: {
  id?: string;
  type: string;
  version: number;
  props: Record<string, unknown>;
  renderMode: 'live' | 'frozen' | null;
  column: number | null;
  source?: string | null;
  align?: BlockEnvelope['align'] | undefined;
}): BlockEnvelope {
  return {
    id: fields.id ?? newId('b'),
    type: fields.type,
    version: fields.version,
    props: fields.props,
    renderMode: fields.renderMode,
    frozen: null,
    column: fields.column,
    source: fields.source ?? null,
    span: null,
    align: fields.align ?? null,
  };
}

/**
 * Adds a block to one column of a section — at its end, or at a place in it.
 *
 * `column` since 11 September 2026: it used to be 0 for every block, so in a section of two columns a
 * component always landed in the first and had to be moved into the second afterwards — which is the
 * friction the "add here" of an empty column exists to remove. It defaults to the first, which is also
 * where a block of a stacked section is.
 *
 * `at` since G15: the position **within the column**, counted over the blocks that stand in it, for a
 * component dropped between two of them. The blocks of a section are one list whatever column they
 * are in, so the place in that list is the place of the block the new one goes before; past the last
 * of the column, or with no `at`, it goes at the end of the list — which is the end of every column.
 */
export function addBlock(
  body: Body,
  sectionId: string,
  type: string,
  props: Record<string, unknown>,
  renderMode: 'live' | 'frozen' | null,
  column = 0,
  at?: number,
  version = 1,
): { body: Body; id: string } {
  const block = newBlock({ type, version, props, renderMode, column });
  const { id } = block;

  return {
    body: {
      ...body,
      sections: mapSections(body.sections, (section) => {
        if (section.id !== sectionId) {
          return section;
        }

        const before =
          at === undefined
            ? undefined
            : section.blocks.filter((candidate) => (candidate.column ?? 0) === column)[at];
        const position = before === undefined ? section.blocks.length : section.blocks.indexOf(before);

        return { ...section, blocks: section.blocks.toSpliced(position, 0, block) };
      }),
    },
    id,
  };
}

/**
 * A block dragged to a place on the page — another column, another section, another spot in its
 * own column (Carmine, 11 September 2026: "the elements in a section too, and between sections").
 * `at` is a slot as the page draws them: before the `at`-th block of that column, counting the
 * blocks as they stand — the moved one included, since it is still drawn while it is dragged — or
 * after the last. Dropped on the slot just before itself, a block stays where it is.
 */
export function moveBlockTo(body: Body, id: string, sectionId: string, column: number, at: number): Body {
  const found = findBlock(body, id);
  const target = findSection(body, sectionId);
  if (found === undefined || target === undefined) {
    return body;
  }

  const anchor = target.blocks.filter((block) => (block.column ?? 0) === column)[at];
  if (anchor?.id === id) {
    return body;
  }

  const moved: BlockEnvelope = { ...found.block, column };
  const without = removeBlock(body, id);

  return {
    ...without,
    sections: mapSections(without.sections, (section) => {
      if (section.id !== sectionId) {
        return section;
      }

      const position =
        anchor === undefined
          ? section.blocks.length
          : section.blocks.findIndex((block) => block.id === anchor.id);

      return { ...section, blocks: section.blocks.toSpliced(position, 0, moved) };
    }),
  };
}

/**
 * A section of a dashboard, written the way its tiles are drawn (D2, note
 * 2026-09-13-le-dashboard-a-tutto-schermo): every block with the width it is shown at, all in one
 * column, in the order the grid shows them. A dashboard seeded in columns reads as tiles already
 * (`spanOf`); the first time somebody adds or moves a tile the section is made to say so, so that
 * "before the third tile" means the third tile and not the third block of the first column.
 */
export function asTiles(body: Body, sectionId: string): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => {
      if (section.id !== sectionId) {
        return section;
      }

      const ordered = section.blocks
        .map((block, index) => ({ block, index }))
        .sort((one, other) => (one.block.column ?? 0) - (other.block.column ?? 0) || one.index - other.index)
        .map(({ block }) => ({ ...block, span: spanOf(block, section.layout), column: 0 }));

      return { ...section, layout: 'stacked', blocks: ordered };
    }),
  };
}

/** The width of one tile of a dashboard. */
export function setSpan(body: Body, id: string, span: Span): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => ({
      ...section,
      blocks: section.blocks.map((block) => (block.id === id ? { ...block, span } : block)),
    })),
  };
}

export function removeBlock(body: Body, id: string): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => ({
      ...section,
      blocks: section.blocks.filter((block) => block.id !== id),
    })),
  };
}

/** A copy of a block, right after it, with an identifier of its own and no capture carried over. */
export function duplicateBlock(body: Body, id: string): { body: Body; id: string } {
  const copyId = newId('b');

  return {
    body: {
      ...body,
      sections: mapSections(body.sections, (section) => {
        const index = section.blocks.findIndex((block) => block.id === id);
        if (index < 0) {
          return section;
        }

        const original = section.blocks[index]!;
        const copy: BlockEnvelope = {
          ...original,
          id: copyId,
          props: structuredClone(original.props),
          frozen: null,
        };

        return { ...section, blocks: section.blocks.toSpliced(index + 1, 0, copy) };
      }),
    },
    id: copyId,
  };
}

/**
 * Moves a block one place up or down **within its column**. The blocks of a section are one list
 * whatever column they stand in, so the neighbour is the nearest block of the same column in that
 * direction, and the two swap places in the list; the blocks of the other columns keep their order.
 * A block alone in its column has nowhere to go, as one alone in a stacked section never had.
 */
export function moveBlock(body: Body, id: string, delta: -1 | 1): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) => {
      const index = section.blocks.findIndex((block) => block.id === id);
      if (index < 0) {
        return section;
      }

      const column = section.blocks[index]!.column ?? 0;
      let other = index + delta;
      while (other >= 0 && other < section.blocks.length && (section.blocks[other]!.column ?? 0) !== column) {
        other += delta;
      }

      if (other < 0 || other >= section.blocks.length) {
        return section;
      }

      const blocks = [...section.blocks];
      [blocks[index], blocks[other]] = [blocks[other]!, blocks[index]!];
      return { ...section, blocks };
    }),
  };
}

/**
 * A block whose column no longer exists would be drawn nowhere, and the server refuses the save.
 * Narrowing a section's layout therefore pulls its blocks back into a column that is still there.
 */
export function clampColumns(body: Body, sectionId: string, layout: Layout, columns: number): Body {
  return {
    ...body,
    sections: mapSections(body.sections, (section) =>
      section.id === sectionId
        ? {
            ...section,
            layout,
            blocks: section.blocks.map((block) => ({
              ...block,
              column: Math.min(block.column ?? 0, columns - 1),
            })),
          }
        : section,
    ),
  };
}

/**
 * One list, with `activeId` taken out and put back where `overId` was. Null when the two are not in
 * the same list, so that a caller can keep looking further down the tree.
 */
function reorder<T extends { id: string }>(items: T[], activeId: string, overId: string): T[] | null {
  const from = items.findIndex((item) => item.id === activeId);
  const to = items.findIndex((item) => item.id === overId);

  if (from < 0 || to < 0) {
    return null;
  }

  const moved = [...items];
  moved.splice(to, 0, ...moved.splice(from, 1));
  return moved;
}

function move<T>(items: T[], matches: (item: T) => boolean, delta: -1 | 1): T[] {
  const index = items.findIndex(matches);
  const target = index + delta;

  if (index < 0 || target < 0 || target >= items.length) {
    return items;
  }

  const moved = [...items];
  [moved[index], moved[target]] = [moved[target]!, moved[index]!];
  return moved;
}

/**
 * The properties a block starts with, read off its own schema. Writing them by hand next to each
 * block would be the same description twice, and the one that would go stale is this one.
 *
 * What "empty" means for each kind of field is `blankValues`, in the form generator: a new block
 * and a new entry of a repeatable list are the same question, and G3 is where the second one
 * started being asked.
 */
export function defaultProps(
  schema: z.ZodType<Record<string, unknown>>,
  locales: readonly string[],
): Record<string, unknown> {
  return blankValues(schema, locales);
}
