import { z } from 'zod';

/**
 * The envelope of `body_json`, as zod. It is the one contract the server also knows — id, type,
 * version, props, renderMode, frozen — and nothing in it says what a block *means*: `props` stays
 * opaque here too, and is checked by the schema the block itself registers (design M0 §5.2).
 *
 * The backend validates the same shape with `BlockDocumentWalker`. The lists below are the place
 * where they have to agree by hand: they are values inside an opaque document, so the OpenAPI
 * contract cannot carry them. `BlockDocumentWalker.Layouts`, `RenderModes`, `Backgrounds`, `Spans`,
 * `Aligns` and `Regions` are the other half, and the integration test that posts a value the server does not
 * know is what keeps the pair honest.
 */

/** How a section arranges its blocks. */
export const LAYOUTS = ['stacked', '1/2+1/2', '1/3+2/3', '2/3+1/3', '3x1/3'] as const;
export type Layout = (typeof LAYOUTS)[number];

/** What a data block does when the page is read. */
export const RENDER_MODES = ['live', 'frozen'] as const;
export type RenderMode = (typeof RENDER_MODES)[number];

/**
 * What sits behind a section. Four since G3, seven since 11 September 2026, when Carmine asked
 * for the palette of va.ivao.aero's page builder — `brand`, `deep` and `dark` are dark grounds,
 * drawn in the dark theme so that what is on them reads by construction (the renderer explains
 * how) — and **eight since 12 September**, when `aurora` joined them and `accent` stopped being a
 * grey. There is still no free colour, and deliberately — that is the one piece of theirs not
 * taken, because a colour chosen by hand cannot promise that the text on it can be read.
 *
 * `image` is the one that carries something with it — `mediaId`, a file of the library. A background
 * belongs to the section and never to a block, so that the ground under two blocks does not depend
 * on which two they are.
 *
 * ⚠️ The other half is `BlockDocumentWalker.Backgrounds` on the server, and the two agree by hand.
 */
export const BACKGROUNDS = ['none', 'muted', 'accent', 'brand', 'deep', 'dark', 'aurora', 'image'] as const;
export type Background = (typeof BACKGROUNDS)[number];
export const PADDINGS = ['none', 'sm', 'md', 'lg'] as const;

/**
 * How wide a section is. Four, and not the three of design §1.4: `narrow` was already written by
 * M0 and is carried by bodies that are already published, so removing it would not be an additive
 * change (implementation plan §D, G3 task 4). The design has been corrected to say four.
 */
export const WIDTHS = ['narrow', 'default', 'wide', 'full'] as const;

/**
 * The widths of a tile on a dashboard, in columns of twelve: ¼, ⅓, ½, ⅔, ¾ and the whole row (note
 * 2026-09-13-le-dashboard-a-tutto-schermo §3.5). The server holds the same six in
 * `BlockDocumentWalker.Spans`.
 */
export const SPANS = [3, 4, 6, 8, 9, 12] as const;
export type Span = (typeof SPANS)[number];

/**
 * Where a block stands in its column: on the left, in the middle, on the right (design of the editor's phase 3, §5.6).
 * On the envelope beside `column` and `span`, because it is where the block is put and not what it says; absent is the
 * left. It means something only for a block whose registration declares `alignable` — a heading, a text, a picture, a
 * row of buttons —, and the renderer's wrapper is what draws it. The server holds the same three in
 * `BlockDocumentWalker.Aligns`.
 */
export const ALIGNS = ['left', 'center', 'right'] as const;
export type Align = (typeof ALIGNS)[number];

const isAlign = (value: unknown): value is Align => ALIGNS.includes(value as Align);

/**
 * Where a section of the first level stands (design 14 §5.2): in the band on the left (`start`) or on the right (`end`)
 * of a page; absent, it belongs to the page, as an absent `align` is the left. On the envelope of the section, so that a
 * body read and saved again keeps it. The server holds the same two in `BlockDocumentWalker.Regions` and refuses one on
 * a row, a band with rows or columns, a block in a band that is not a data block, and a band on anything but a page.
 */
export const REGIONS = ['start', 'end'] as const;
export type Region = (typeof REGIONS)[number];

/** The band a section stands in, or `null` for the page: a row never stands in one, and an absent `region` is the page. */
export function regionOf(section: SectionEnvelope): Region | null {
  return section.region ?? null;
}

/**
 * Whether a block still carries the alignment it had in its own `props` before PR 3.9. Only `buttonGroup` had one, and
 * the only one asked is a block that is `alignable`: whatever `align` its props hold is that old one, because an
 * alignable block may not declare one of its own (`align.test.tsx`). `hero` keeps its own — it places what is inside
 * its ground, not the block in its column — and is not alignable.
 */
export function carriesOldAlign(block: Pick<BlockEnvelope, 'props'>): boolean {
  return Object.hasOwn(block.props, 'align');
}

/**
 * The alignment an alignable block is drawn with: its envelope's, or else the one an older body wrote in its props, or
 * else the left. A body saved before 3.9 is never rewritten for it (design §2, principle 4): it is read as it is, and
 * what moves the old value onto the envelope is the next thing the properties panel writes to the block (`placedAt`).
 */
export function alignOf(block: Pick<BlockEnvelope, 'align' | 'props'>): Align {
  if (isAlign(block.align)) {
    return block.align;
  }

  return isAlign(block.props.align) ? block.props.align : 'left';
}

/**
 * What a block writes on its envelope to stand at `align`: the alignment, absent for the left, and its props — today's,
 * or the ones being written — without the old `align`, so that the old one can never come back from under the new.
 */
export function placedAt(
  block: Pick<BlockEnvelope, 'props'>,
  align: Align,
  props: Record<string, unknown> = block.props,
): Pick<BlockEnvelope, 'align' | 'props'> {
  return {
    align: align === 'left' ? null : align,
    props: Object.fromEntries(Object.entries(props).filter(([key]) => key !== 'align')),
  };
}

/** What each column of a layout is worth in twelfths, for a block on a dashboard that names no span. */
const COLUMN_TWELFTHS: Record<Layout, readonly Span[]> = {
  stacked: [12],
  '1/2+1/2': [6, 6],
  '1/3+2/3': [4, 8],
  '2/3+1/3': [8, 4],
  '3x1/3': [4, 4, 4],
};

/**
 * The width of a block drawn as a tile: its own `span`, or — for a block written before dashboards
 * were grids, or into a section with columns — the share of the row its column had. So a dashboard
 * seeded in two columns reads as two tiles side by side without anybody rewriting it.
 */
export function spanOf(block: { span?: number | null; column?: number | null }, layout: Layout): Span {
  if (SPANS.includes(block.span as Span)) {
    return block.span as Span;
  }

  return COLUMN_TWELFTHS[layout][block.column ?? 0] ?? 12;
}

/** How many columns a layout has; a block may only claim one of them. */
export function columnsOf(layout: Layout | null | undefined): number {
  if (layout === undefined || layout === null || layout === 'stacked') {
    return 1;
  }
  return layout === '3x1/3' ? 3 : 2;
}

export const blockEnvelopeSchema = z.object({
  id: z.string(),
  type: z.string(),
  version: z.number().int().default(1),
  /** Opaque here: the block's own schema is what reads it. */
  props: z.record(z.string(), z.unknown()).default({}),
  renderMode: z.enum(RENDER_MODES).nullish().default(null),
  /** What the provider answered when the page was published. Never written by the editor. */
  frozen: z.unknown().nullish().default(null),
  column: z.number().int().nullish().default(null),
  /** Its width on a dashboard, one of `SPANS`; absent everywhere else. */
  span: z.number().int().nullish().default(null),
  /** Where it stands in its column, one of `ALIGNS`; absent is the left, and so is any block that is not `alignable`. */
  align: z.enum(ALIGNS).nullish().default(null),
  /**
   * The source of an interactive block (12 September 2026,
   * `decisions/2026-09-12-il-blocco-interattivo.md`).
   *
   * ⚠️ On the **envelope** and not in `props`, and that is the whole design rather than a detail:
   * the frame is served by an endpoint, so the server has to read this string — and the server never
   * reads inside `props` (plan §16.5). Beside `renderMode` and `frozen`, which are the other two
   * fields the backend knows on any block, it can read it without learning what a block is.
   *
   * Opaque here as it is there: this says it is a string, `BlockDocumentWalker` says how long it may
   * be (64 KB a block, 256 KB a page), and neither of them ever looks at what it says.
   */
  source: z.string().nullish().default(null),
});

export type BlockEnvelope = z.output<typeof blockEnvelopeSchema>;

/**
 * `| undefined` is spelled out on every optional member because the project compiles with
 * `exactOptionalPropertyTypes`: without it, "absent" and "present and undefined" are different
 * types, and zod's `.nullish()` produces the second.
 */
export interface SectionEnvelope {
  id: string;
  key?: string | null | undefined;
  title?: Record<string, string> | null | undefined;
  layout: Layout;
  background: (typeof BACKGROUNDS)[number];
  /** The picture behind the section, when its background is `image`. Ignored otherwise. */
  mediaId?: number | null | undefined;
  padding: (typeof PADDINGS)[number];
  width: (typeof WIDTHS)[number];
  collapsed?: boolean | null | undefined;
  /** Template only: the page made from it may not remove this section. */
  required?: boolean | null | undefined;
  /** Template only: the page made from it may only edit the properties of its blocks. */
  locked?: boolean | null | undefined;
  /** Template only: which block types may be added here. Null means any. */
  allowedBlocks?: string[] | null | undefined;
  renderMode?: RenderMode | null | undefined;
  /** The side band this section of the first level stands in, one of `REGIONS`; absent, the page. */
  region?: Region | null | undefined;
  blocks: BlockEnvelope[];
  sections: SectionEnvelope[];
}

export const sectionSchema: z.ZodType<SectionEnvelope> = z.lazy(() =>
  z.object({
    id: z.string(),
    key: z.string().nullish(),
    title: z.record(z.string(), z.string()).nullish(),
    layout: z.enum(LAYOUTS).default('stacked'),
    background: z.enum(BACKGROUNDS).default('none'),
    mediaId: z.number().int().nullish(),
    padding: z.enum(PADDINGS).default('md'),
    width: z.enum(WIDTHS).default('default'),
    collapsed: z.boolean().nullish(),
    required: z.boolean().nullish(),
    locked: z.boolean().nullish(),
    allowedBlocks: z.array(z.string()).nullish(),
    renderMode: z.enum(RENDER_MODES).nullish(),
    region: z.enum(REGIONS).nullish(),
    blocks: z.array(blockEnvelopeSchema).default([]),
    sections: z.array(z.lazy(() => sectionSchema)).default([]),
  }),
);

/** The only envelope version M0 reads, the same constant the server holds. */
export const SCHEMA_VERSION = 1;

export const bodySchema = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  sections: z.array(sectionSchema).default([]),
});

export type Body = z.output<typeof bodySchema>;

/** An empty page: what a content row starts with when nobody chose a template. */
export function emptyBody(): Body {
  return { schemaVersion: SCHEMA_VERSION, sections: [] };
}

/**
 * A body that came from the API, which is `unknown` in the contract because the server treats it
 * as opaque. Anything that does not parse is drawn as an empty page rather than crashing the
 * screen: a visitor is never shown a stack trace, and an editor is told by the server instead.
 */
export function readBody(value: unknown): Body {
  const parsed = bodySchema.safeParse(value);
  return parsed.success ? parsed.data : emptyBody();
}

/**
 * The blocks that draw the title of the page they are at the top of: a hero, and a heading somebody
 * set to level one.
 *
 * ⚠️ It exists because every public page had **two** `h1` — the title of the row, drawn `sr-only` by
 * the route, and the block at the top of the body
 * (`decisions/2026-09-07-giro-visivo-m1.md`, finding 4). One of them had to go, and the one to keep
 * is the visible one: the tab and the search result read the row's title from the metadata, which
 * does not need an element in the document.
 *
 * The list lives here, beside the other closed sets of the envelope, and not in the route: which
 * block draws a title is a fact about blocks.
 */
export function startsWithPageTitle(body: Body): boolean {
  // The first section of the page, not of a band: a band is drawn beside the page, and not on a phone at all.
  const first = body.sections.find((section) => regionOf(section) === null)?.blocks[0];
  if (first === undefined) {
    return false;
  }

  return (
    first.type === 'hero' || (first.type === 'heading' && (first.props as { level?: unknown }).level === 1)
  );
}

/** Every block of a body, outer sections first, the way the server enumerates them. */
export function allBlocks(body: Body): BlockEnvelope[] {
  return allSections(body).flatMap((section) => section.blocks);
}

/** Every section of a body, nested ones included, in reading order. */
export function allSections(body: Body): SectionEnvelope[] {
  const flatten = (sections: SectionEnvelope[]): SectionEnvelope[] =>
    sections.flatMap((section) => [section, ...flatten(section.sections)]);

  return flatten(body.sections);
}

/**
 * A new identifier for a section or a block. Short and prefixed, like the ones the seeds carry and
 * the ones the server writes when it copies a template, so that a body is readable by a person
 * looking at the JSON.
 */
export function newId(prefix: 's' | 'b'): string {
  return `${prefix}_${crypto.randomUUID().replaceAll('-', '').slice(0, 8)}`;
}
