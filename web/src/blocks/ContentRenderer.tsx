import { Badge } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { ArrowDown, ArrowUp, Copy, GripVertical, Plus, Trash2 } from 'lucide-react';
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { useTranslation } from 'react-i18next';

import { registry } from '../app/registry';
import { MediaFingerprints, useMediaFileUrl } from '../shared/api/mediaUrl';
import { useLocalized } from '../shared/i18n/useLocalized';
import type { BlockRegistration, Resizable } from '../shared/modules';

import { blockDataQuery, questionOf } from './data';
import {
  SPANS,
  alignOf,
  columnsOf,
  regionOf,
  spanOf,
  type Align,
  type BlockEnvelope,
  type Body,
  type Region,
  type SectionEnvelope,
  type Span,
} from './envelope';
import {
  newGesture,
  stopClick,
  usePicking,
  type PickAction,
  type Picking,
  type SortableBinding,
} from './picking';
import { usePrinting } from './print';
import { sizeOf, snapped } from './size';
import { BlockWritingContext, type WritingState } from './writing';

/**
 * Drawing a page. The same component renders the published version for a visitor and the draft in
 * the editor's preview, because "what will this look like" and "what does this look like" must not
 * be two pieces of code that can disagree (design M0 §5.4 and §7.7).
 *
 * A section decides its own frame — how wide, how much air, what sits behind it — and its layout
 * decides whether its blocks follow one another or stand in columns. A block decides nothing about
 * the page: it is handed its properties and draws them.
 *
 * A section's `title` is not drawn for a visitor. It is the name the editor puts in the tree and on
 * the section's label while composing, which is why the seeded templates spell it "Hero" and "Body":
 * what a visitor reads is a `heading` block, which is a block an editor can move, translate and delete.
 *
 * Since 9 September 2026 the same component is also **what the editor composes in** — see
 * `picking.ts`. That is one context read in two places; with no provider, which is the public path,
 * every line below behaves exactly as it did.
 */

/**
 * What sits behind a section. `image` brings no colour of its own: the picture is set as the
 * background of the frame, and the text over it keeps reading against the page's own foreground —
 * which is why the editor is told, in `docs/UI-GUIDELINES.md`, that a picture behind a section is
 * for a quiet one and not for a wall of prose.
 */
const BACKGROUND = {
  none: '',
  muted: 'bg-muted',
  // ⚠️ `ocean-50` and not the theme's `--accent` (12 September 2026): that token is fuselage-250, so
  // this ground was a fourth grey — and in the dark theme it is fuselage-700, the very same value as
  // `muted` above, which made two swatches of the strip draw one colour. The brand's own pale blue
  // instead, one of the ten families the palette ships and the hub had never used. Measured by
  // `e2e/contrast.spec.ts` like the dark grounds: secondary text on it is 4.8 : 1, so it needs no
  // grey of its own the way the brand blue did.
  accent: 'bg-ocean-50 dark:bg-ocean-900',
  // ⚠️ The three dark grounds (Carmine, 11 September 2026: the palette of va.ivao.aero's page
  // builder, less its free colour picker). Each carries the class `dark` as well as its colour, and
  // that is what makes them safe: Atmosphere defines the dark theme's tokens on `.dark` and Tailwind's
  // `dark:` variant matches `.dark *`, so a dark section is a piece of the page in the dark theme —
  // every block inside it reads light on dark **by construction**, whatever colours it asks for.
  // A free colour could promise none of that, which is why there is none.
  //
  // Atmosphere's own tokens, not colours written here: `atmos-700` is exactly va.ivao.aero's #0D2C99.
  // `on-brand-ground` lightens the secondary grey on this one ground, where the dark theme's own
  // measured 3.50 : 1 (`styles/index.css`).
  brand: 'dark on-brand-ground bg-atmos-700 text-foreground',
  deep: 'dark bg-atmos-800 text-foreground',
  dark: 'dark bg-fuselage-900 text-foreground',
  // The fourth dark ground, and the first that is not blue or grey (12 September 2026): the **dark**
  // stop of the brand's `aurora`, and not the mid one that would read greener — on `aurora-mid`
  // secondary text measures 2.3 : 1, and no grey light enough to fix that still reads as secondary.
  aurora: 'dark bg-product-aurora-dark text-foreground',
  image: 'bg-muted bg-cover bg-center',
} as const;

const PADDING = {
  none: '',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-14',
} as const;

const WIDTH = {
  narrow: 'mx-auto w-full max-w-3xl px-4',
  default: 'mx-auto w-full max-w-5xl px-4',
  wide: 'mx-auto w-full max-w-7xl px-4',
  full: 'w-full px-4',
} as const;

/**
 * The share of the grid each column takes, per layout. Literal classes: Tailwind reads the source.
 *
 * ⚠️ `@view-md:` and not `md:` — a **container** query on the page, not a media query on the window
 * (G15, 11 September 2026). Measured before the change: the editor's "Phone" preview was 390 pixels
 * wide and a two column section still drew two columns of 167 pixels in it, because `md:` asked the
 * window, which was 1912. The preview looked like a phone and laid out like a desktop — exactly the
 * fault va.ivao.aero's builder has. The thresholds are the window's own (`styles/index.css`), so a
 * visitor sees what they saw; what changed is what is measured. Every variant under `blocks/` is a
 * container one for this reason, and `containerQueries.test.ts` keeps it so.
 */
const COLUMN_SPAN: Record<string, readonly string[]> = {
  '1/2+1/2': ['@view-md:col-span-1', '@view-md:col-span-1'],
  '1/3+2/3': ['@view-md:col-span-1', '@view-md:col-span-2'],
  '2/3+1/3': ['@view-md:col-span-2', '@view-md:col-span-1'],
  '3x1/3': ['@view-md:col-span-1', '@view-md:col-span-1', '@view-md:col-span-1'],
};

/**
 * The width of a tile, per span of twelve. Literal classes, for the reason the ones above are; and a
 * container query, so that under the width of a tablet every tile takes the whole row (note
 * 2026-09-13-le-dashboard-a-tutto-schermo §3.5).
 */
const TILE_SPAN: Record<Span, string> = {
  3: '@view-md:col-span-3',
  4: '@view-md:col-span-4',
  6: '@view-md:col-span-6',
  8: '@view-md:col-span-8',
  9: '@view-md:col-span-9',
  12: '@view-md:col-span-12',
};

/**
 * Whether what is being drawn is a dashboard: sections across the whole width, blocks as tiles of a
 * grid (note 2026-09-13-le-dashboard-a-tutto-schermo). A context and not a prop threaded through
 * every section, because it is a fact of the page and every section of it asks the same question.
 */
const DashboardContext = createContext(false);

const GRID: Record<string, string> = {
  '1/2+1/2': '@view-md:grid-cols-2',
  '1/3+2/3': '@view-md:grid-cols-3',
  '2/3+1/3': '@view-md:grid-cols-3',
  '3x1/3': '@view-md:grid-cols-3',
};

export function ContentRenderer({
  body,
  /**
   * Draws what only the staff should be told: a block whose type nobody registered, and a badge on
   * a block that is showing a capture rather than the live answer. A visitor sees neither.
   */
  staff = false,
  /**
   * The fingerprints of the files the page shows, when the answer carries them (G20): a published
   * page read by a visitor. They make every picture's address one a cache may keep for a year.
   */
  media,
  /**
   * Draws it as a dashboard: every section across the whole width it is given, every block a tile of
   * a grid of twelve (note 2026-09-13-le-dashboard-a-tutto-schermo).
   */
  dashboard = false,
}: {
  body: Body;
  staff?: boolean;
  media?: Readonly<Record<string, string>> | undefined;
  dashboard?: boolean;
}) {
  const picking = usePicking();
  const printing = usePrinting();

  // The sections of the first level by where they stand (design of phase 7, §5.4): the page's, and each side band's. A
  // dashboard has no bands (the server refuses one on anything but a page), and paper has none either.
  const regions = dashboard ? { page: placedIn(body.sections), start: [], end: [] } : byRegion(body.sections);
  const bands = !printing && (regions.start.length > 0 || regions.end.length > 0);

  // The container the sections measure themselves against: as wide as the page is given, which on the public site is
  // the window and in the editor's preview is the width that was chosen. With side bands, the middle column.
  const middle = (
    <div className="@container flex flex-col">
      <Siblings placed={regions.page} staff={staff} parent={null} />
    </div>
  );

  // ⚠️ After the container and not inside it (6 October 2026). Inside, the editor's preview could stay empty for good:
  // when the typefaces finished loading a moment after the first draw, Chromium left every section of the container
  // without a box — in the document, and 0 pixels tall — until something else redrew them. Measured on Chromium 151 and
  // on Edge 154 with the processor slowed four times: 8 loads out of 8 empty with the invitation inside, none out of 38
  // with it here; a visitor's page, which has no invitation, was never empty. The invitation measures nothing, so it
  // loses nothing by standing outside (`decisions/2026-10-06-l-anteprima-vuota-dell-editor.md`; `e2e/full/preview.spec.ts`).
  const invitation = <AddSectionInvitation />;

  const page = (
    <DashboardContext.Provider value={dashboard}>
      {!bands ? (
        <>
          {middle}
          {invitation}
        </>
      ) : picking !== null ? (
        // While composing, the page in the middle is narrower than 1600 pixels, so the bands are drawn after it, each
        // under its own label and at its own width (design of phase 7, §5.4).
        <>
          {middle}
          {invitation}
          <BandWhileComposing region="start" placed={regions.start} staff={staff} />
          <BandWhileComposing region="end" placed={regions.end} staff={staff} />
        </>
      ) : (
        <WithBands middle={middle} start={regions.start} end={regions.end} staff={staff} />
      )}
    </DashboardContext.Provider>
  );

  return media === undefined ? (
    page
  ) : (
    <MediaFingerprints.Provider value={media}>{page}</MediaFingerprints.Provider>
  );
}

/** A section with its place among the sections of its parent, which is where an insertion before it goes. */
interface Placed {
  readonly section: SectionEnvelope;
  readonly index: number;
}

const placedIn = (sections: readonly SectionEnvelope[]): Placed[] =>
  sections.map((section, index) => ({ section, index }));

/** The sections of the first level by where they stand, each with its place in the body: the page's, and each band's. */
function byRegion(sections: readonly SectionEnvelope[]): Record<'page' | Region, Placed[]> {
  const placed = placedIn(sections);

  return {
    page: placed.filter(({ section }) => regionOf(section) === null),
    start: placed.filter(({ section }) => regionOf(section) === 'start'),
    end: placed.filter(({ section }) => regionOf(section) === 'end'),
  };
}

/**
 * The columns of a page with side bands, by which bands it has: a band that is not there takes no room. Literal classes,
 * Tailwind reads the source. ⚠️ `@view-bands:`, a container query on the renderer and not the window (design of phase 7,
 * §5.4): under 1600 pixels of page there are no columns and no bands, and the page is the one it was.
 */
const BAND_COLUMNS = {
  both: '@view-bands:grid-cols-[20rem_minmax(0,1fr)_20rem]',
  start: '@view-bands:grid-cols-[20rem_minmax(0,1fr)]',
  end: '@view-bands:grid-cols-[minmax(0,1fr)_20rem]',
} as const;

/**
 * A page with its side bands (design of phase 7, §5.4), for a visitor: from 1600 pixels of page three columns, each band
 * 20 rem wide, the page in the middle with its widths measured there — a `full` section from edge to edge of the middle
 * column (answer 10) —, and each band kept in view while the page scrolls, scrolling by itself when it is longer than the
 * window. Under 1600 pixels the bands are not drawn at all (answer 3), and on paper neither.
 *
 * ⚠️ The page comes first in the document and the bands after it, placed in their columns by the grid: a screen reader
 * reads the page, and then what stands beside it, each band an `<aside>` with its name.
 */
function WithBands({
  middle,
  start,
  end,
  staff,
}: {
  middle: ReactNode;
  start: readonly Placed[];
  end: readonly Placed[];
  staff: boolean;
}) {
  const { t } = useTranslation();
  const hasStart = start.length > 0;
  const hasEnd = end.length > 0;

  const band = (region: Region, placed: readonly Placed[], column: string) => (
    <aside
      aria-label={t(`blocks.bands.${region}`)}
      data-band={region}
      // ⚠️ `@max-view-bands:hidden`, not `hidden @view-bands:block`: Atmosphere's own utilities come after ours in the
      // stylesheet, and its `.hidden` would win over any variant of ours that shows the band again (measured at 1700 px).
      className={`scroll-thin sticky top-0 row-start-1 max-h-svh self-start overflow-y-auto @max-view-bands:hidden print:hidden ${column}`}
    >
      <Siblings placed={placed} staff={staff} parent={null} />
    </aside>
  );

  return (
    // The container the threshold is read on: the page as wide as it is given. `data-bands` is what lets the layout's column
    // grow past the reading width to make room for the bands (`Shell`, `app/layouts/Chrome.tsx`); under the threshold the
    // middle keeps the reading width it had (70 rem, the column of `max-w-6xl` less its padding), so the page is the one
    // it was.
    <div data-bands className="@container">
      <div
        className={`@view-bands:grid @view-bands:items-start ${BAND_COLUMNS[hasStart && hasEnd ? 'both' : hasStart ? 'start' : 'end']}`}
      >
        <div
          className={`mx-auto w-full max-w-[70rem] min-w-0 @view-bands:row-start-1 @view-bands:max-w-none ${hasStart ? '@view-bands:col-start-2' : '@view-bands:col-start-1'}`}
        >
          {middle}
        </div>
        {hasStart ? band('start', start, 'col-start-1') : null}
        {hasEnd ? band('end', end, hasStart ? 'col-start-3' : 'col-start-2') : null}
      </div>
    </div>
  );
}

/**
 * A band while a page is composed (design of phase 7, §5.4): after the page, under a label that says which band it is and
 * from what width a visitor sees it, and as wide as a visitor will see it, so that what does not fit 20 rem shows here.
 */
function BandWhileComposing({
  region,
  placed,
  staff,
}: {
  region: Region;
  placed: readonly Placed[];
  staff: boolean;
}) {
  const { t } = useTranslation();

  if (placed.length === 0) {
    return null;
  }

  return (
    <div data-band={region} className="border-border border-t border-dashed px-4 pt-3 pb-4">
      <p className="text-muted-foreground mb-2 text-xs font-medium">
        {t(`blocks.bands.composing.${region}`)}
      </p>
      <div className="@container mx-auto flex w-full max-w-80 flex-col">
        <Siblings placed={placed} staff={staff} parent={null} />
      </div>
    </div>
  );
}

/**
 * The sections of one parent — the page's, a band's, or the rows of a section — drawn in order, and while
 * composing wrapped in what lets them be dragged among themselves (`Picking.SortableGroup`).
 */
function Siblings({
  sections,
  placed: given,
  staff,
  parent,
}: {
  /** The rows of a section. */
  sections?: readonly SectionEnvelope[];
  /** The sections of the first level that stand in one place — the page, or a band — with their places in the body. */
  placed?: readonly Placed[];
  staff: boolean;
  /** The section these are the rows of, and the number it goes by; `null` for the first level. */
  parent: { id: string; number: string } | null;
}) {
  const picking = usePicking();
  const placed = given ?? placedIn(sections ?? []);
  const views = placed.map(({ section, index }, position) => (
    <SectionView
      key={section.id}
      section={section}
      staff={staff}
      place={{
        parent: parent?.id ?? null,
        index,
        position,
        number: parent === null ? `${position + 1}` : `${parent.number}.${position + 1}`,
        region: parent === null ? regionOf(section) : null,
      }}
    />
  ));
  const Group = picking?.SortableGroup;

  return Group === undefined ? views : <Group ids={placed.map(({ section }) => section.id)}>{views}</Group>;
}

/** Where a section stands among its siblings: what its label says, and what an insertion there asks for. */
interface SectionPlace {
  readonly parent: string | null;
  /** Its place among the sections of its parent: where a section inserted before it goes. */
  readonly index: number;
  /** Its place among the ones drawn with it: on the first level, the page's or its band's. */
  readonly position: number;
  readonly number: string;
  /** The band a section of the first level stands in, and so the one a section inserted next to it is born in. */
  readonly region: Region | null;
}

/**
 * A section at the end of the page, while composing — the same invitation an empty column makes
 * for a block (Carmine, 11 September 2026: adding a section should not need the outline).
 */
function AddSectionInvitation() {
  const picking = usePicking();
  const { t } = useTranslation();
  const add = picking?.onAddSection;

  if (add === undefined) {
    return null;
  }

  return (
    <div className="px-4 py-4">
      <button
        type="button"
        onClick={() => add()}
        className="border-border text-muted-foreground hover:border-primary hover:text-foreground flex min-h-12 w-full items-center justify-center rounded-md border border-dashed text-sm transition-colors"
      >
        {t('content.editor.addSection')}
      </button>
    </div>
  );
}

/** Whether the editor offers a row inside this section: it answers `addRow` where the template and the depth allow one. */
function takesRows(picking: Picking | null, id: string): boolean {
  return picking?.actions?.({ kind: 'section', id }).some((action) => action.key === 'addRow') === true;
}

/**
 * What a section is, on the section, while composing (design of phase 3, §4.1): its number among its
 * siblings, its name, and its background when it has one — "2 · Rules · pale blue background", and
 * "Row 2.1" for a row. A row with no name says no more than that: "Row 2.1 · Untitled row" would say it
 * twice. Out of the flow, so that nothing on the page moves: the label of a section sits in its
 * corner, and the label of a row stands in the air above it, which the section's own gap gives it.
 *
 * Left to the click: on it the section is picked, by the section's own handler, which is also the
 * way to a row whose blocks leave no air around them.
 */
function SectionLabel({ section, place }: { section: SectionEnvelope; place: SectionPlace }) {
  const { t } = useTranslation();
  const read = useLocalized();
  const isRow = place.parent !== null;
  const name = read(section.title) || section.key || (isRow ? null : t('content.editor.untitledSection'));

  const label = [
    isRow ? t('content.editor.sectionLabel.row', { number: place.number }) : place.number,
    name,
    section.background === 'none'
      ? null
      : t('content.editor.sectionLabel.background', {
          name: t(`content.section.options.background.${section.background}`).toLocaleLowerCase(),
        }),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      data-section-label=""
      title={label}
      className={`bg-body text-muted-foreground absolute left-0 z-30 max-w-[45%] cursor-pointer truncate rounded-sm px-1.5 text-xs/5 ${
        isRow ? '-top-5' : 'top-0'
      }`}
    >
      {label}
    </div>
  );
}

/**
 * "+ section" or "+ row" where one would land, while composing (design of phase 3, §4.1): shown when
 * the pointer reaches the strip or the keyboard reaches the button, and out of the flow, so that
 * nothing on the page moves to make room for it. The strip is what the pointer has to reach, the line
 * says where the new one would go.
 *
 * ⚠️ Under what the section holds, not over it (`z-0`, with the section's content on `z-[1]` while
 * composing): the strip takes the pointer only in the air, and a block is picked up to its edge, however
 * little air its section leaves. Over the content a click on a heading in a row inserted a row. This is a
 * shortcut for the pointer: the way to insert, everywhere and with a finger too, is the section's bar
 * (Carmine, 5 November 2026), which is what serves where two sections with no padding touch and there is no
 * air. The keyboard raises it. A click beside the button lands on the section around it, like any click on
 * its air.
 */
function InsertGap({
  label,
  hint,
  placement,
  onInsert,
}: {
  label: string;
  hint: string;
  placement: string;
  onInsert: (byKeyboard: boolean) => void;
}) {
  return (
    <div
      data-chrome=""
      data-insert-gap=""
      className={`group/gap absolute inset-x-0 z-0 flex h-4 items-center justify-center focus-within:z-40 ${placement}`}
    >
      <span
        aria-hidden
        className="bg-primary absolute inset-x-0 top-1/2 h-px opacity-0 transition-opacity group-focus-within/gap:opacity-100 group-hover/gap:opacity-100"
      />
      <button
        type="button"
        title={hint}
        onClick={(event) => {
          event.stopPropagation();
          // A click the keyboard made has no pointer behind it, and so no count of presses.
          onInsert(event.detail === 0);
        }}
        className="bg-body text-primary border-primary relative rounded-full border px-2 text-xs/4 opacity-0 shadow-sm transition-opacity group-hover/gap:opacity-100 focus-visible:opacity-100"
      >
        {label}
      </button>
    </div>
  );
}

/** Whether the typefaces of the page have finished loading. A browser with no `document.fonts` has nothing to wait for. */
function useTypefacesLoaded(): boolean {
  const [loaded, setLoaded] = useState(() => !('fonts' in document));

  useEffect(() => {
    const settle = () => setLoaded(true);

    if ('fonts' in document) {
      void document.fonts.ready.then(settle, settle);
    }
  }, []);

  return loaded;
}

/**
 * What inserts a section, once there is somewhere to draw it.
 *
 * ⚠️ Nothing until the typefaces have loaded (`decisions/2026-11-05-le-fessure-e-l-anteprima-vuota.md`).
 * With a place to insert inside the sections from the first draw, the trap of the empty preview is back:
 * on a slow machine the typefaces finish a moment after that draw, and every section of the preview is
 * left in the document with no box, for good. Nothing is lost by waiting: a place to insert is out of sight
 * until the pointer or the keyboard reaches it. Asked by components of their own, so that a visitor has no
 * state for it at all.
 */
function useInsert(): Picking['onAddSection'] {
  const picking = usePicking();
  const typefacesLoaded = useTypefacesLoaded();

  return typefacesLoaded ? picking?.onAddSection : undefined;
}

/**
 * The place before a section, among its siblings: where its edge meets the one above for a section of the
 * page, which has no gap, and in the gap above it for a row. The end of the page has its own invitation.
 */
function InsertBefore({ place }: { place: SectionPlace }) {
  const picking = usePicking();
  const { t } = useTranslation();
  const insert = useInsert();
  const isRow = place.parent !== null;

  if (insert === undefined || (isRow && !takesRows(picking, place.parent))) {
    return null;
  }

  return (
    <InsertGap
      label={t(isRow ? 'content.editor.insertRow' : 'content.editor.insertSection')}
      hint={t(isRow ? 'content.editor.insertRowHint' : 'content.editor.insertSectionHint', {
        number: place.number,
      })}
      // The first section of the page keeps inside its own edge, which the frame would cut. A row's stands
      // in the middle of the gap above it, clear of the row: a row is born with no air of its own.
      placement={isRow ? '-top-5' : place.position === 0 ? 'top-0' : '-top-2'}
      // In the band of the section it stands before, the way the bar's "section above" is; in the page, as it always was.
      onInsert={(byKeyboard) =>
        place.region === null
          ? insert(place.parent ?? undefined, place.index, byKeyboard)
          : insert(undefined, place.index, byKeyboard, place.region)
      }
    />
  );
}

/**
 * The place after the last row of a section of the page, drawn after what the section holds so that the
 * keyboard meets it where the eye does. Not on a row: it has no air to stand in, and its strip would stand
 * on its last child's. A row inside a row comes from the row's own bar, or from the outline.
 */
function InsertRowAtEnd({ section, place }: { section: SectionEnvelope; place: SectionPlace }) {
  const picking = usePicking();
  const { t } = useTranslation();
  const insert = useInsert();

  if (insert === undefined || place.parent !== null || !takesRows(picking, section.id)) {
    return null;
  }

  return (
    <InsertGap
      label={t('content.editor.insertRow')}
      hint={t('content.editor.insertRowHint', {
        number: `${place.number}.${section.sections.length + 1}`,
      })}
      // Clear of the strip on the edge below, which belongs to the next section.
      placement="bottom-2"
      onInsert={(byKeyboard) => insert(section.id, undefined, byKeyboard)}
    />
  );
}

function SectionView({
  section,
  staff,
  place,
}: {
  section: SectionEnvelope;
  staff: boolean;
  place: SectionPlace;
}) {
  const dashboard = useContext(DashboardContext);
  const mediaFileUrl = useMediaFileUrl();
  const picking = usePicking();
  const { t } = useTranslation();
  const read = useLocalized();
  const frame = [
    BACKGROUND[section.background],
    PADDING[section.padding],
    // A section is picked by its own space — the air around its blocks — because clicking a block
    // picks the block. `outline` and not `border`: a border would move everything by two pixels and
    // the point of composing here is that what you see is what a reader gets.
    picking === null ? '' : `relative ${sectionRing(picking, section.id)}`,
  ]
    .filter(Boolean)
    .join(' ');

  // The one place a style is written rather than a class: which picture it is only exists at
  // runtime, and Tailwind reads the source rather than the page.
  const picture: CSSProperties =
    section.background === 'image' && typeof section.mediaId === 'number'
      ? { backgroundImage: `url(${mediaFileUrl(section.mediaId)})` }
      : {};

  // What the bar of the picked section offers; asked only of the one picked.
  const sectionActions =
    picking !== null && picking.selected === section.id
      ? (picking.actions?.({ kind: 'section', id: section.id }) ?? [])
      : [];

  // The section, given what makes it draggable while composing — nothing, for a visitor.
  const draw = (sortable: SortableBinding | null) => (
    <section
      className={frame}
      {...(sortable === null ? {} : { ref: sortable.setNodeRef })}
      style={{ ...picture, ...sortable?.style }}
      {...(picking === null
        ? {}
        : {
            'data-pickable': 'section',
            // What the editor scrolls to when the pick came from the outline (`data-picked`).
            ...(picking.selected === section.id ? { 'data-picked': '' } : {}),
            // The bubble phase, while a block takes the capture phase and stops there: outer
            // handlers capture first, so a section that captured would always win and a block could
            // never be picked. Stopped here, or the section around a row would take it next and a
            // row could never be picked by its own air.
            onClick: (event: SyntheticEvent) => {
              event.stopPropagation();
              picking.onPick('section', section.id);
            },
            onDoubleClick: (event: SyntheticEvent) => {
              event.stopPropagation();
              picking.onOpen?.('section', section.id);
            },
          })}
    >
      {picking !== null ? <SectionLabel section={section} place={place} /> : null}
      {picking !== null ? <InsertBefore place={place} /> : null}

      {picking !== null && picking.selected === section.id ? (
        <PickedBar
          name={read(section.title) || section.key || t('content.editor.untitledSection')}
          actions={sectionActions}
          // The grip is the arrows by a pointer: a section the editor offers no arrows for — one a template locks, or a
          // row of one — is not dragged either, as in the outline (review of #513).
          handle={sectionActions.some((action) => action.key === 'moveUp') ? sortable?.handle : undefined}
          // Inside the section's own air, not astride its edge: the first section of a page sits
          // against the preview's frame, which clips, and a bar astride that edge was cut in half
          // (Carmine, 11 September 2026, with a screenshot).
          placement="inside"
        />
      ) : null}

      {/* Above the places to insert while composing, so that what is in the section takes the pointer first
          (`InsertGap`). For a visitor there is nothing to be above. */}
      {/* A section of a band is as wide as its band: the design decides it, and its own `width` means nothing there
          (design of phase 7, §5.3). */}
      <div
        className={`${dashboard || place.region !== null ? WIDTH.full : WIDTH[section.width]} flex flex-col gap-6 ${
          picking === null ? '' : 'relative z-[1]'
        }`}
      >
        <SectionBlocks section={section} staff={staff} />

        <Siblings
          sections={section.sections}
          staff={staff}
          parent={{ id: section.id, number: place.number }}
        />
      </div>

      {picking !== null ? <InsertRowAtEnd section={section} place={place} /> : null}
    </section>
  );

  const Sortable = picking?.Sortable;
  return Sortable === undefined ? draw(null) : <Sortable id={section.id}>{draw}</Sortable>;
}

function SectionBlocks({ section, staff }: { section: SectionEnvelope; staff: boolean }) {
  if (useContext(DashboardContext)) {
    return <Tiles section={section} staff={staff} />;
  }

  if (section.layout === 'stacked') {
    return (
      <Column section={section} column={0}>
        {section.blocks.map((block) => (
          <BlockView key={block.id} block={block} staff={staff} />
        ))}
      </Column>
    );
  }

  const columns = columnsOf(section.layout);
  const spans = COLUMN_SPAN[section.layout] ?? [];

  return (
    <div className={`grid grid-cols-1 gap-6 ${GRID[section.layout] ?? ''}`}>
      {Array.from({ length: columns }, (_, column) => (
        <Column key={column} section={section} column={column} className={spans[column] ?? ''}>
          {section.blocks
            // A block with no column belongs to the first one: a section whose layout changed
            // must not lose the blocks that were written before it did.
            .filter((block) => (block.column ?? 0) === column)
            .map((block) => (
              <BlockView key={block.id} block={block} staff={staff} />
            ))}
        </Column>
      ))}
    </div>
  );
}

/**
 * The blocks of a section of a dashboard, as tiles of a grid of twelve (note
 * 2026-09-13-le-dashboard-a-tutto-schermo §3.3–3.4). Each takes its `span`, and they wrap on their
 * own; the ones of a visual row stretch to the same height, and the content of a tile that would be
 * taller than two fifths of the window scrolls inside it.
 *
 * In the order of the columns they were written in, and in their order inside a column: a dashboard
 * seeded in two columns reads left to right as it did.
 */
function Tiles({ section, staff }: { section: SectionEnvelope; staff: boolean }) {
  const picking = usePicking();
  const ordered = section.blocks
    .map((block, index) => ({ block, index }))
    .sort((one, other) => (one.block.column ?? 0) - (other.block.column ?? 0) || one.index - other.index)
    .map(({ block }) => block);

  // While a dashboard is composed (D2): a slot before every tile and after the last, where a tile
  // or a component from the palette lands. The indexes are those of the grid, which is the order
  // `asTiles` writes the section in before anything lands.
  const DropZone = picking !== null && picking.accepts(section.id) ? picking.DropZone : undefined;
  const slot = (index: number) =>
    DropZone === undefined ? null : (
      <DropZone key={`slot-${index}`} section={section.id} column={0} index={index} />
    );

  return (
    // A slot, when one is drawn at all, takes a whole row of the grid.
    <div
      className="grid grid-cols-1 gap-4 @view-md:grid-cols-12 [&>[data-drop-index]]:col-span-full"
      data-tiles=""
    >
      {ordered.flatMap((block, index) => {
        const span = spanOf(block, section.layout);

        return [
          slot(index),
          <div
            key={block.id}
            data-tile={block.id}
            data-span={span}
            className={`${TILE_SPAN[span]} border-border bg-body relative flex min-h-0 flex-col rounded-lg border`}
          >
            <div className="max-h-[40vh] min-h-0 overflow-auto p-4">
              <BlockView block={block} staff={staff} />
            </div>
            {picking?.onSpan !== undefined && picking.selected === block.id ? (
              <SpanHandle span={span} onSpan={(next) => picking.onSpan?.(block.id, next)} />
            ) : null}
          </div>,
        ];
      })}
      {slot(ordered.length)}
    </div>
  );
}

/**
 * The handle on the right edge of the picked tile (D2, note 2026-09-13-le-dashboard-a-tutto-schermo
 * §3.5): dragged, the tile snaps to the nearest of the six widths as the pointer moves; focused, the
 * arrows make it one width narrower or wider. The panel on the right offers the same six from a select.
 *
 * Plain pointer events and not the drag and drop library, which the renderer does not import: this
 * moves nothing, it measures how far the pointer is from the tile's left edge in columns of the grid.
 */
function SpanHandle({ span, onSpan }: { span: Span; onSpan: (span: Span) => void }) {
  const { t } = useTranslation();

  const nearest = (columns: number): Span =>
    SPANS.reduce((best, candidate) =>
      Math.abs(candidate - columns) < Math.abs(best - columns) ? candidate : best,
    );

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    const tile = event.currentTarget.closest('[data-tile]');
    const grid = tile?.parentElement;
    if (!(tile instanceof HTMLElement) || !(grid instanceof HTMLElement)) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const left = tile.getBoundingClientRect().left;
    const column = grid.getBoundingClientRect().width / 12;
    let current = span;

    const move = (moving: globalThis.PointerEvent) => {
      const next = nearest((moving.clientX - left) / column);
      if (next !== current) {
        current = next;
        onSpan(next);
      }
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);

      // ⚠️ The click that ends the gesture lands on whatever is under the pointer — the section
      // around the tile — and picked the section, taking the handle and the width off the panel
      // (found by the full round). The one click the gesture makes is swallowed, and only that one.
      const swallow = (click: MouseEvent) => {
        click.stopPropagation();
        click.preventDefault();
      };
      window.addEventListener('click', swallow, { capture: true, once: true });
      window.setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = SPANS.indexOf(span);
    const next =
      event.key === 'ArrowRight'
        ? SPANS[index + 1]
        : event.key === 'ArrowLeft'
          ? SPANS[index - 1]
          : undefined;

    if (next !== undefined) {
      event.preventDefault();
      onSpan(next);
    }
  };

  return (
    <button
      type="button"
      data-chrome=""
      data-span-handle=""
      aria-label={t('content.editor.tileWidth.handle', {
        width: t(`content.editor.tileWidth.options.${span}`),
      })}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onClick={(event) => event.stopPropagation()}
      className="bg-primary absolute top-1/2 -right-1.5 h-10 w-3 -translate-y-1/2 cursor-ew-resize touch-none rounded-sm"
    />
  );
}

/**
 * One column of a section. For a visitor it is a plain column and nothing else.
 *
 * ⚠️ While a page is being composed it is **drawn**, and that is the whole of the request of
 * 11 September 2026 (Carmine, with va.ivao.aero's page builder in front of him: "when a section is
 * added you see clearly how it is divided — the drop here in the empty areas"). Every column gets a
 * dashed outline, so a section in two columns reads as two columns before anything is in them; an
 * empty one says where a component would go and takes the click that chooses it. Before this an
 * empty section drew nothing at all, and a component always landed in the first column.
 *
 * `outline` and not `border`, for the reason the selection ring gives: a border would move
 * everything by a pixel, and what is composed here has to be what a reader gets.
 */
function Column({
  section,
  column,
  className = '',
  children,
}: {
  section: SectionEnvelope;
  column: number;
  className?: string;
  children: ReactNode[];
}) {
  const picking = usePicking();
  const { t } = useTranslation();

  // A column is a container too, so a grid of cards inside a third of the page measures the third
  // and not the page: three cards in a narrow column were three slivers before.
  if (picking === null) {
    return <div className={`@container flex flex-col gap-6 ${className}`}>{children}</div>;
  }

  const chosen = picking.target?.section === section.id && picking.target.column === column;
  const open = picking.accepts(section.id);

  // A place to drop a dragged component before each block and after the last — the editor's own
  // component, drawn here only so that the places exist where the blocks are (`Picking.DropZone`).
  const DropZone = open ? picking.DropZone : undefined;
  const slotted =
    DropZone === undefined
      ? children
      : [
          ...children.flatMap((child, index) => [
            <DropZone key={`drop-${index}`} section={section.id} column={column} index={index} />,
            child,
          ]),
          <DropZone key="drop-end" section={section.id} column={column} index={children.length} />,
        ];

  return (
    <div
      data-pickable="column"
      // The bubble phase, like the section's: a block takes the capture phase and stops there, so a
      // click on a block picks the block, and a click on the air of a column picks the column.
      // Stopped here, or the section would take it next and forget which column it was.
      onClick={(event) => {
        if (!open) {
          return;
        }
        event.stopPropagation();
        picking.onPickColumn(section.id, column);
      }}
      className={`@container flex min-h-16 flex-col gap-6 rounded-md outline-1 outline-offset-4 ${
        chosen ? 'outline-primary outline-solid' : 'outline-border outline-dashed'
      } ${className}`}
    >
      {slotted}

      {children.length === 0 && open ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            picking.onPickColumn(section.id, column);
          }}
          className={`text-muted-foreground flex min-h-16 flex-1 items-center justify-center rounded-md border border-dashed text-sm transition-colors ${
            chosen
              ? 'border-primary text-foreground'
              : 'border-border hover:border-primary hover:text-foreground'
          }`}
        >
          {t('content.editor.addHere')}
        </button>
      ) : null}
    </div>
  );
}

/**
 * Where an alignable block stands in its column (design of the editor's phase 3, §5.6), drawn here once for every block
 * rather than by each of them: the alignment of its text; a piece narrower than the column — a picture a third wide — on
 * that side, by its margins; and a row laid out by `flex`, which follows neither, marked `data-align-row` by the block
 * and justified from here. The marker of a list item goes beside its words (`list-inside`): outside, it stayed on the
 * left while the words went to the middle or to the right, a column of dots away from what they mark. Literal classes,
 * because Tailwind reads the source. The left is no wrapper at all, so a page that chose nothing is drawn exactly as
 * before.
 */
const ALIGN: Record<Exclude<Align, 'left'>, string> = {
  center: 'text-center *:mx-auto [&_[data-align-row]]:justify-center [&_li]:list-inside',
  right: 'text-right *:ml-auto [&_[data-align-row]]:justify-end [&_li]:list-inside',
};

/**
 * The share of its column a resizable block takes (design of the editor's phase 3, §5.3), drawn here once like the
 * alignment: the percentage from its props, through a variable so that the query below can still win; never narrower
 * than 10 rem, unless the column itself is; and the whole column when the column is narrower than 24 rem — a phone, a
 * third of a page —, whatever the percentage says. The column is the container it measures (`Column`).
 */
const SIZED = 'relative w-(--block-width) min-w-[min(100%,10rem)] @max-sm:w-full';

/** Where on the screen a drag of the handle is, as a share of the room the block stands in. */
function widthAt(pointer: number, room: DOMRect, align: Align): number {
  const share =
    align === 'center'
      ? // Both edges move: the pointer is half the width away from the middle.
        (2 * (pointer - (room.left + room.width / 2))) / room.width
      : align === 'right'
        ? (room.right - pointer) / room.width
        : (pointer - room.left) / room.width;

  return share * 100;
}

/**
 * The handle on the edge of a picked resizable block (design of the editor's phase 3, §5.3), the tiles' handle
 * (`SpanHandle`) for a percentage: dragged, the block takes the share of its room that the pointer says, on the nearest
 * step; while it is dragged, it says the number. On the right edge, or on the left for a block on the right of its
 * column, whose left edge is the one that moves.
 *
 * ⚠️ **The pointer's only.** The keyboard's road is the slider of the panel (§5.3: «la tastiera ha il campo del
 * pannello»), with the same limits and steps, so the handle is hidden from a screen reader and takes no focus: a second
 * control for the same value would be read twice. Not drawn in a column narrower than 24 rem, where the block takes the
 * whole column anyway and a drag would change nothing that can be seen.
 */
function ResizeHandle({
  resizable,
  width,
  align,
  onResize,
}: {
  resizable: Resizable;
  width: number;
  align: Align;
  onResize: (width: number, gesture: number) => void;
}) {
  const { t } = useTranslation();
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event: PointerEvent<HTMLSpanElement>) => {
    const room = event.currentTarget.closest('[data-resizable]')?.parentElement;
    if (!(room instanceof HTMLElement)) {
      return;
    }

    event.preventDefault();
    // Before the block's own draggable, which would take the gesture for a move of the block.
    event.stopPropagation();

    const box = room.getBoundingClientRect();
    const gesture = newGesture();
    let current = width;
    setDragging(true);

    const move = (moving: globalThis.PointerEvent) => {
      const next = snapped(resizable, widthAt(moving.clientX, box, align));
      if (next !== current) {
        current = next;
        onResize(next, gesture);
      }
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      setDragging(false);

      // The click that ends the gesture lands on whatever is under the pointer, and would pick it: swallowed, that one
      // only, as the tiles' handle does.
      const swallow = (click: MouseEvent) => {
        click.stopPropagation();
        click.preventDefault();
      };
      window.addEventListener('click', swallow, { capture: true, once: true });
      window.setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const left = align === 'right';

  return (
    <span
      aria-hidden
      data-chrome=""
      data-resize-handle=""
      onPointerDown={onPointerDown}
      onClick={(event) => event.stopPropagation()}
      className={`bg-primary absolute top-1/2 z-40 h-10 w-3 -translate-y-1/2 cursor-ew-resize touch-none rounded-sm @max-sm:hidden ${
        left ? '-left-1.5' : '-right-1.5'
      }`}
    >
      {dragging ? (
        <span
          className={`bg-body text-foreground border-primary absolute top-1/2 -translate-y-1/2 rounded-md border px-1.5 py-0.5 text-xs whitespace-nowrap shadow-sm ${
            left ? 'left-4' : 'right-4'
          }`}
        >
          {t('content.editor.resize.value', { value: width })}
        </span>
      ) : null}
    </span>
  );
}

export function BlockView({ block, staff }: { block: BlockEnvelope; staff: boolean }) {
  const picking = usePicking();
  const { t } = useTranslation();
  const registration = registry.blocks.find((candidate) => candidate.type === block.type);

  // Which of its texts is being written where the page draws it (design of phase 7, §3.3), and where the writer's bar goes.
  // Only while the block is picked, and only where the editor hands a writer: let go of it, or a locked body, and nothing is.
  const picked = picking?.selected === block.id;
  const writes = picking?.Writer !== undefined && picking.onWrite !== undefined;
  const [writing, setWriting] = useState<WritingState | null>(null);
  const [writersBar, setWritersBar] = useState<HTMLElement | null>(null);
  if (writing !== null && (!picked || !writes)) {
    setWriting(null);
  }

  // The door of a block with nothing written in it (§3.5): its first text drawn takes the cursor. A block whose component
  // has no text written in the page (a button, a picture) has none to take it, and goes back to its placeholder before the
  // page is painted — its children's effects run before this one.
  const claimed = useRef(false);
  useLayoutEffect(() => {
    if (writing !== null && writing.field === null && !claimed.current) {
      setWriting(null);
    }
  }, [writing]);

  const content =
    registration === undefined ? (
      staff ? (
        <UnknownBlock type={block.type} />
      ) : null
    ) : registration.kind === 'Data' ? (
      <DataBlockView block={block} registration={registration} staff={staff} />
    ) : (
      <registration.component id={block.id} staff={staff} props={block.props} />
    );

  // Only a block that declares it: on any other, an `align` on the envelope means nothing and draws nothing.
  const align = registration?.alignable === true ? alignOf(block) : 'left';
  const resizable = registration?.resizable;
  // Its share of the column, inside the alignment: the share is what the alignment pushes to one side. The handle is
  // drawn on it while the block is picked and composed, and never for a visitor.
  const sized =
    content === null || resizable === undefined ? (
      content
    ) : (
      <div
        data-resizable=""
        style={{ '--block-width': `${sizeOf(resizable, block.props)}%` } as CSSProperties}
        className={SIZED}
      >
        {content}
        {picking?.onResize !== undefined && picking.selected === block.id ? (
          <ResizeHandle
            resizable={resizable}
            width={sizeOf(resizable, block.props)}
            align={align}
            onResize={(width, gesture) => picking.onResize?.(block.id, width, gesture)}
          />
        ) : null}
      </div>
    );
  const drawn =
    sized === null || align === 'left' ? (
      sized
    ) : (
      <div data-align={align} className={ALIGN[align]}>
        {sized}
      </div>
    );

  if (picking === null || drawn === null) {
    return drawn;
  }

  const actions =
    picking.selected === block.id ? (picking.actions?.({ kind: 'block', id: block.id }) ?? []) : [];

  // Nothing written in it yet: a placeholder in its place, so a block just added is seen to be
  // there. Gone the moment something is written (`Picking.blank`), and while somebody writes in it.
  const blank = picking.blank?.(block) ?? null;
  const shown =
    blank === null || writing !== null ? (
      drawn
    ) : (
      <div
        data-blank=""
        className="border-border text-muted-foreground flex items-center gap-2 rounded-md border border-dashed px-4 py-3 text-sm"
      >
        {registration === undefined ? null : <registration.icon aria-hidden className="size-4 shrink-0" />}
        <span>{t('content.editor.blankBlock', { block: blank })}</span>
      </div>
    );

  // What the `Written` texts of this block are told: which one is written, where its bar goes, and how to stop.
  const blockWriting = {
    block,
    writing,
    bar: writersBar,
    claim: (field: string) => {
      claimed.current = true;
      setWriting((now) => (now !== null && now.field === null ? { field, at: null } : now));
    },
    stop: () => setWriting(null),
  };

  // The text a click landed on, when it is one the page writes (`Written`), of this block picked.
  const textOf = (target: EventTarget): Element | null =>
    writes && picked && target instanceof Element ? target.closest('[data-written]') : null;

  const draw = (draggable: SortableBinding | null) => (
    <div
      data-pickable="block"
      {...(picking.selected === block.id ? { 'data-picked': '' } : {})}
      {...(draggable === null ? {} : { ref: draggable.setNodeRef, style: draggable.style })}
      className={`relative rounded-sm ${ring(picking, block.id)}`}
      // A double click opens the block: picked, and the cursor in its first field. On a text the page writes, the two
      // clicks of it have already picked the block and put the cursor in the text (§3.3): it stays there.
      onDoubleClick={(event) => {
        event.stopPropagation();
        if (textOf(event.target) !== null) {
          return;
        }
        picking.onOpen?.('block', block.id);
      }}
      // ⚠️ The **capture** phase, and both `preventDefault` and `stopPropagation`. A block is not
      // an inert rectangle: it holds links, buttons, a contact form. Capturing means a click lands
      // on the block rather than on what is inside it — so a call to action selects itself instead
      // of carrying whoever is composing out of the editor with unsaved changes — and stopping it
      // there is what leaves the section pickable by its own space. The bar of commands drawn on a
      // picked block is the one thing inside it that is meant to be clicked, and is let through.
      //
      // And a second road through (design of phase 7, §3.3): on a block already picked, a click on one of its texts the
      // page writes starts writing there, at the point clicked, and a click on the placeholder of a block with nothing
      // written in it starts in its first text; a click inside the writer is the writer's own, and goes on to it. The
      // first click on a block still only picks it.
      onClickCapture={(event) => {
        if (event.target instanceof Element && event.target.closest('[data-chrome]') !== null) {
          return;
        }

        const text = textOf(event.target);
        if (text?.hasAttribute('data-writing') === true) {
          event.stopPropagation();
          return;
        }

        stopClick(event);

        const field = text?.getAttribute('data-written') ?? null;
        if (field !== null) {
          setWriting({ field, at: { x: event.clientX, y: event.clientY } });
          return;
        }

        if (
          writes &&
          picked &&
          blank !== null &&
          event.target instanceof Element &&
          event.target.closest('[data-blank]') !== null
        ) {
          claimed.current = false;
          setWriting({ field: null, at: null });
          return;
        }

        picking.onPick('block', block.id);
      }}
    >
      {/* ⚠️ The drawing first, the commands after it: both bars are out of the flow, so the order changes nothing on screen,
          but a heading of Atmosphere drops its top margin only as the first child (`first:mt-0`), and a bar before it made
          the heading jump down when the block was picked — and the second click of a double click land on nothing (§3.3). */}
      <BlockWritingContext.Provider value={blockWriting}>{shown}</BlockWritingContext.Provider>
      {picking.selected === block.id ? (
        writing === null ? (
          <PickedBar
            name={registration === undefined ? block.type : t(registration.editorLabelKey)}
            actions={actions}
            // A block nothing may be done to — one of a locked section — is not dragged either.
            handle={actions.length === 0 ? undefined : draggable?.handle}
          />
        ) : (
          // While somebody writes, the writer's bar takes the place of the block's commands (§3.6): a block being written
          // is not dragged.
          <WritersBarSlot onSlot={setWritersBar} />
        )
      ) : null}
    </div>
  );

  const Draggable = picking.BlockDraggable;
  return Draggable === undefined ? (
    draw(null)
  ) : (
    <Draggable id={block.id} type={block.type}>
      {draw}
    </Draggable>
  );
}

/**
 * Where the writer's bar goes (design of phase 7, §3.6): above the corner of the block and out of the flow, so nothing on the
 * page moves when it appears, and the text being written is not under it.
 *
 * ⚠️ Unless there is no room above: the first block of the first section sits against the preview's frame, which clips, and
 * the air above it is lower than the bar. Then the bar goes under the block. Measured on the block and on the nearest
 * ancestor that clips, never on the bar's own place, which would move it back and forth.
 */
function WritersBarSlot({ onSlot }: { onSlot: (element: HTMLElement | null) => void }) {
  const own = useRef<HTMLDivElement | null>(null);
  const [below, setBelow] = useState(false);

  useEffect(() => {
    const slot = own.current;
    const block = slot?.parentElement;
    if (slot === null || block === null || block === undefined) {
      return;
    }

    const observer = new ResizeObserver(() => {
      const frame = clippingAncestor(block);
      const room = block.getBoundingClientRect().top - Math.max(frame?.getBoundingClientRect().top ?? 0, 0);
      setBelow(room < slot.offsetHeight + BAR_GAP);
    });
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={(element) => {
        own.current = element;
        onSlot(element);
      }}
      data-chrome=""
      className={`absolute right-2 z-40 max-w-[calc(100%-1rem)] ${
        below ? 'top-[calc(100%+0.25rem)]' : 'bottom-[calc(100%+0.25rem)]'
      }`}
      onClick={(event) => event.stopPropagation()}
    />
  );
}

/** The gap between a block and the writer's bar, in pixels: the `0.25rem` of its classes. */
const BAR_GAP = 4;

/** The nearest ancestor that cuts what goes past its edge, if any. */
function clippingAncestor(element: HTMLElement): HTMLElement | null {
  for (let current = element.parentElement; current !== null; current = current.parentElement) {
    const style = getComputedStyle(current);
    if (/hidden|clip|auto|scroll/.test(`${style.overflowX} ${style.overflowY}`)) {
      return current;
    }
  }
  return null;
}

/** What says "this one". Two pixels away from the thing, so nothing on the page moves. */
function ring(picking: Picking, id: string): string {
  return picking.selected === id
    ? 'outline-primary outline-2 outline-offset-2'
    : 'hover:outline-border hover:outline-2 hover:outline-offset-2';
}

/**
 * A section's outline is there the whole time while composing, so that the page reads as the sections
 * it is made of (design of phase 3, §4.1): thin and dashed, solid when it is the one picked. Drawn
 * inside its edge, because the first section of a page sits against the preview's frame, which clips,
 * and in the colour of the ground it is on: a dark section is a piece of the dark theme.
 */
function sectionRing(picking: Picking, id: string): string {
  return picking.selected === id
    ? 'outline-primary outline-2 -outline-offset-2'
    : 'outline-muted-foreground/50 hover:outline-muted-foreground outline-1 -outline-offset-1 outline-dashed';
}

const ICON = 'size-3.5';

/**
 * "Add, above" and "add, below": the set has no one icon that says it, and two made of its own say it
 * better than one that has to be learned, next to the arrows that move the same thing up and down.
 */
const ADD_ABOVE = (
  <span aria-hidden className="inline-flex items-center">
    <Plus className="size-3" />
    <ArrowUp className="-ml-0.5 size-3" />
  </span>
);
const ADD_BELOW = (
  <span aria-hidden className="inline-flex items-center">
    <Plus className="size-3" />
    <ArrowDown className="-ml-0.5 size-3" />
  </span>
);

const ACTION_LABEL: Record<PickAction['key'], { label: string; icon: ReactNode }> = {
  moveUp: { label: 'content.editor.moveUp', icon: <ArrowUp aria-hidden className={ICON} /> },
  moveDown: { label: 'content.editor.moveDown', icon: <ArrowDown aria-hidden className={ICON} /> },
  remove: { label: 'content.editor.remove', icon: <Trash2 aria-hidden className={ICON} /> },
  duplicate: { label: 'content.editor.duplicate', icon: <Copy aria-hidden className={ICON} /> },
  addRow: { label: 'content.editor.addRow', icon: <Plus aria-hidden className={ICON} /> },
  sectionAbove: { label: 'content.editor.sectionAbove', icon: ADD_ABOVE },
  sectionBelow: { label: 'content.editor.sectionBelow', icon: ADD_BELOW },
  rowAbove: { label: 'content.editor.rowAbove', icon: ADD_ABOVE },
  rowBelow: { label: 'content.editor.rowBelow', icon: ADD_BELOW },
};

/**
 * The name of what is picked and what may be done to it, on the thing itself (Carmine, 11 September
 * 2026). Over the top right corner, out of the flow: nothing on the page moves when it appears.
 * The buttons stop their clicks where they are, so pressing "remove" does not also re-pick the
 * section the block was in. Where the name and the commands do not fit on one line, the name takes a line
 * of its own above them, and gives way only past that: a name cut to nothing beside them says nothing.
 */
function PickedBar({
  name,
  actions,
  handle,
  placement = 'astride',
}: {
  name: string;
  actions: readonly PickAction[];
  /** Where to grab a section to drag it; a block has none, it is dragged from the outline. */
  handle?: SortableBinding['handle'] | undefined;
  /** Astride the top edge, over the air around a block; or inside, for a section that may have no air above it. */
  placement?: 'astride' | 'inside';
}) {
  const { t } = useTranslation();

  return (
    <div
      data-chrome
      className={`bg-body text-foreground border-primary absolute right-2 z-40 flex max-w-[calc(100%-1rem)] flex-wrap items-center justify-end gap-x-1 rounded-md border px-2 py-0.5 text-xs shadow-sm ${
        placement === 'inside' ? 'top-2' : '-top-3'
      }`}
      onClick={(event) => event.stopPropagation()}
    >
      <span className="flex max-w-full min-w-0 items-center gap-1">
        {handle === undefined ? null : (
          <button
            type="button"
            // Attached from a callback and not handed over as the ref itself: handed over, the lint
            // takes the whole handle for a ref and refuses to read its listeners while drawing.
            ref={(element) => handle.attach(element)}
            aria-label={t('content.editor.reorder')}
            title={t('content.editor.reorder')}
            className="text-muted-foreground shrink-0 cursor-grab touch-none"
            {...handle.listeners}
          >
            <GripVertical aria-hidden className={ICON} />
          </button>
        )}
        <span title={name} className="text-primary min-w-0 truncate font-medium">
          {name}
        </span>
      </span>
      <span className="flex items-center gap-1">
        {actions.map(({ key, run }) => {
          const { label, icon } = ACTION_LABEL[key];

          return (
            <button
              key={key}
              type="button"
              aria-label={t(label)}
              title={t(label)}
              onClick={(event) => {
                event.stopPropagation();
                run(event.detail === 0);
              }}
              className="hover:text-primary rounded-sm p-0.5"
            >
              {icon}
            </button>
          );
        })}
      </span>
    </div>
  );
}

/**
 * A data block shows the capture the version carries, and asks the provider only when there is
 * none. That is the whole of live and frozen on this side: publication decided which it is, and
 * the renderer does not get a second opinion.
 *
 * A draft never carries a capture — publication writes it into the version, not back into the
 * draft — so the editor's preview shows live data for a block that will be frozen. That is right,
 * and it would be misleading unsaid: the badge says which of the two a member is looking at
 * (design M0 §7.7).
 */
function DataBlockView({
  block,
  registration,
  staff,
}: {
  block: BlockEnvelope;
  registration: BlockRegistration;
  staff: boolean;
}) {
  const { t } = useTranslation();
  const captured = block.frozen ?? null;
  const live = captured === null;

  // The question without the block's words (`questionOf`): a label typed under a figure is not a new question.
  const query = useQuery({
    ...blockDataQuery(block.type, questionOf(registration.schema, block.props)),
    enabled: live,
  });
  const Component = registration.component;

  const data = live ? (query.isPending ? undefined : (query.data ?? null)) : captured;

  // Three states, two of which only the staff is told about: this is a capture; this is live but
  // will be captured the next time somebody publishes; this is live and stays live.
  const badge = !live
    ? t('blocks.captured')
    : block.renderMode === 'frozen'
      ? t('blocks.willBeCaptured')
      : null;

  return (
    <div className="flex flex-col gap-2">
      {staff && badge !== null ? (
        <div>
          <Badge variant="flat" color="gray" text={badge} />
        </div>
      ) : null}
      <Component id={block.id} props={block.props} data={data} />
    </div>
  );
}

/**
 * A block the server knows and this browser cannot draw. It is only ever shown to the staff: a
 * visitor would be told nothing useful by it, and a gap is better than a stack trace — but a
 * coordinator staring at a page with a hole in it deserves to know why (design M0 §5.4).
 */
function UnknownBlock({ type }: { type: string }) {
  const { t } = useTranslation();

  return (
    <div className="border-border text-muted-foreground rounded-md border border-dashed p-4 text-sm">
      {t('blocks.unknown', { type })}
    </div>
  );
}
