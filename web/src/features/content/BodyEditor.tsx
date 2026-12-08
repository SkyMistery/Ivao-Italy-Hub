import {
  DndContext,
  DragOverlay,
  MeasuringStrategy,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
} from '@dnd-kit/core';
import { Button, useSidebar } from '@ivao/atmosphere-react';
import { ChevronLeft, Eye, List, PanelLeft, PanelRight, Redo2, Undo2 } from 'lucide-react';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';

import { registry } from '../../app/registry';
import {
  allSections,
  columnsOf,
  EmbeddingContext,
  PickingContext,
  REGIONS,
  regionOf,
  sizedAt,
  type BlockEnvelope,
  type Body,
  type PickAction,
  type Region,
  type SectionEnvelope,
  type Span,
  type WriterProps,
} from '../../blocks';
import type { Department, LocalizedString } from '../../shared/api/bootstrap';
import { isBlank, writtenValues } from '../../shared/forms';
import { PreviewLocaleContext } from '../../shared/i18n/previewLocale';
import { useLocalized } from '../../shared/i18n/useLocalized';
import type { MediaLibraryQuery } from '../../shared/ui';
import { SectionHeader } from '../../shared/ui';

import { BlockPalette } from './BlockPalette';
import { loadOnce } from './loadOnce';
import { BlockProperties, SectionProperties } from './BlockProperties';
import { BlockDraggable } from './BlockDraggable';
import { DropZone, type BlockDrag, type PaletteDrag, type SlotDrop } from './DropZone';
import { SectionSortable, SectionSortableGroup, type SectionDrag } from './SectionSortable';
import {
  addBlock,
  asTiles,
  addSection,
  clampColumns,
  defaultProps,
  depthOf,
  duplicateBlock,
  duplicateSection,
  findBlock,
  findSection,
  placeOf,
  moveBlock,
  moveBlockTo,
  moveSection,
  removeBlock,
  removeSection,
  setSpan,
  startingMode,
  reorderBlocks,
  reorderSections,
  updateBlock,
  updateSection,
  writtenAt,
} from './body';
import { textAt, type RowText } from './missingTexts';
import type { PageVisibility } from './palette';
import { PanelColumns } from './PanelSplitter';
import { PreviewFrame, type PublishedView } from './PreviewFrame';
import { MAX_ROW_DEPTH, SectionTree, type Selection } from './SectionTree';
import { TranslateMissing, type Translated } from './TranslateMissing';
import { useBodyHistory, useHistoryShortcuts, useSelectionShortcuts } from './useBodyHistory';
import { applyDifference, templateDiff } from './templateDiff';
import { LockedByTemplate, TemplateDifferences } from './TemplatePanel';
import { NO_RULES, ruleOfSection, templateRules } from './templateRules';

/**
 * The editor of one `BlockDocument` (design M0 §7.7), and nothing else: a body goes in, every change to it comes out
 * through `onChange`. The components on the left, the page in the middle — drawn by the very renderer a visitor gets,
 * or as an outline — and the properties of whatever is picked on the right, with the way back from the last change.
 *
 * ⚠️ Taken out of `ContentEditor` in T6b (M2, plan 0.84) so that a tour's briefing is written with **this** editor and
 * not a second one (`CLAUDE.md` §2: rich text inside a module is the same `BlockDocument`, same editor, same renderer).
 * What a row of `cms_contents` adds around it — its metadata, its address, its template, saving, publishing, the review
 * — stays in `ContentEditor` and reaches here only as slots and answers.
 */

/** The panel on the right, by id: where a double click on the page sends the cursor. */
const PROPERTIES_PANEL = 'content-properties';

/**
 * The block types a side band takes: the data blocks (design of phase 7, §5.3), as the server reads them from `kind`. Asked
 * when needed and not when this file loads: the registry is filled by the modules, which import this editor.
 */
const dataTypes = (): string[] =>
  registry.blocks.filter((block) => block.kind === 'Data').map((block) => block.type);

/** Whether a block of this type may stand in this section: anywhere, but in a side band only a data block. */
const standsIn = (type: string, section: SectionEnvelope | undefined) =>
  section === undefined || regionOf(section) === null || dataTypes().includes(type);

/**
 * The writer in the page (design of phase 7, §3.2), in a piece of the bundle of its own. ⚠️ Measured, not assumed: this
 * editor is in the entry piece, because the modules' screens that write a body (an event's description, a tour's briefing)
 * reach it from their manifests, and ProseMirror imported here went into the piece **every visitor downloads**. Loaded
 * apart when an editor opens, and handed to the page only once it is there (`Picking.Writer`): until then a click on a text
 * picks, as on a locked body. ⚠️ Not `lazy`: a lazy component suspends at its first drawing even when its piece is already
 * loaded, so the text vanished for a moment under the second click and the first keys typed went nowhere.
 *
 * Asked once, and asked again only if it did not arrive (`loadOnce`).
 */
const loadPageWriter = loadOnce(() => import('./prose/PageWriter').then((module) => module.PageWriter));

/**
 * The translated fields of the row a body belongs to (a page's title and summary), which «Translate what is missing» fills
 * along with the body (design of phase 7, §4.6). The editor's history holds the body and nothing else, so the owner writes
 * what came back and takes it away again when the undo goes back over `step.before` — the way an import does.
 */
export interface TranslatableRow {
  readonly fields: readonly RowText[];
  readonly write: (
    written: readonly { readonly field: string; readonly text: string }[],
    locale: string,
    step: { readonly before: Body; readonly after: Body },
  ) => void;
}

/** What the template a row was made from still says about it: its body, and whose it is. */
export interface BodyTemplate {
  readonly body: Body;
  readonly title: LocalizedString;
  readonly department: Department;
  /** Whether this member may change that template, for the note on a locked section. */
  readonly canManage: boolean;
}

/**
 * The staff sidebar shut while somebody writes, and put back as it was when they leave (design of phase 3, §4.2). Only on
 * the way in: whoever opens it by hand while writing keeps it open, because nothing closes it again.
 *
 * ⚠️ Read through the updater, and not from what `useSidebar` says at render. Going from one editor straight to another
 * (a new row saved, opening on its own address), the second is drawn while the bar is still shut by the first: read at
 * render it would remember "shut", and the bar would stay shut after leaving both. The updater runs after the first
 * editor's restoring, and sees the truth.
 *
 * ⚠️ Before the first paint, or the bar draws open for a frame and the whole page jumps sideways as it shuts.
 *
 * ⚠️ It answers whether that has happened, and **the page is not drawn until it has** (`preview.spec.ts`). The sections
 * measure a container, and that container narrowing under them while the page is being born brought back the fault of
 * `decisions/2026-10-06-l-anteprima-vuota-dell-editor.md`: on a slow machine every section in the document, with no box,
 * for good. Measured with the processor slowed: main 0 empty out of 16, the bar shut after the page was there 11 out of
 * 28, the bar shut before it 0 (the counts are in the pull request). Both happen before a paint, so nobody sees the wait.
 *
 * Outside the staff layout (a test, a future host) there is no provider and Atmosphere's default setter throws: there is
 * no bar to shut, so nothing happens and there is nothing to put back.
 */
function useSidebarShutWhileWriting(): boolean {
  const { setIsSidebarOpen } = useSidebar();
  const [settled, setSettled] = useState(false);

  useLayoutEffect(() => {
    let before: boolean | undefined;

    try {
      setIsSidebarOpen((open) => {
        before = open;
        return false;
      });
    } catch {
      // No bar here.
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- a second draw before the paint is the point: the page is born after the bar has shut, which nothing at render can say
    setSettled(true);

    return () => {
      if (before !== undefined) {
        setIsSidebarOpen(before);
      }
    };
  }, [setIsSidebarOpen]);

  return settled;
}

export function BodyEditor({
  initial,
  onChange,
  toolbar,
  header,
  pageProperties,
  locales,
  division,
  mediaLibrary,
  uploadMedia,
  holds,
  visibility,
  dashboard = false,
  isTemplate = false,
  template = null,
  frameUrl,
  published,
  comparing = false,
  onCompare,
  locked = false,
  captures = true,
  bands = false,
  row,
}: {
  /** The body the editor opens on. Read once: from then on the editor owns it and says so through `onChange`. */
  initial: Body;
  /** Every change, undo and redo included. The owner keeps the latest to save it. */
  onChange: (body: Body) => void;
  /**
   * Where the editor's own buttons go — outline, undo, redo — among the owner's (save, publish…). Handed the way to
   * replace the whole body as one thing that happened to it, which undo takes back: an import (PR 3.0b). And the language
   * the page is drawn in, which the preview in a tab of its own opens in (design of phase 3, §4.7).
   */
  toolbar: (tools: ReactNode, editor: { replace: (next: Body) => void; locale: string }) => ReactNode;
  /** What the owner says between its toolbar and the page: problems, the state of the draft, a review. */
  header?: ReactNode;
  /** What the panel on the right shows while nothing is picked: the row's own fields, or nothing. */
  pageProperties?: ReactNode;
  locales: readonly string[];
  division: { defaultLocale: string; timezone: string };
  mediaLibrary: MediaLibraryQuery;
  uploadMedia?: ((file: File, category?: string) => Promise<number>) | undefined;
  /** Whether this member holds a permission where a block would be added: the palette leaves out what they may not. */
  holds: (permission: string) => boolean;
  /**
   * Who reads the row, for the palette to grey out a block for fewer readers (issue #362); absent for a body with no
   * readers of its own — a template, a module's briefing.
   */
  visibility?: PageVisibility | undefined;
  /** A dashboard is composed as a grid of tiles (D2). */
  dashboard?: boolean;
  /** A template's sections carry `key`, `required`, `locked` and `allowedBlocks`; nothing else's do. */
  isTemplate?: boolean;
  /** The template this body was made from, once loaded; null for a body with none, or while it is asked for. */
  template?: BodyTemplate | null;
  /**
   * Where the frame of an interactive block of this body is served, in a language; null while there is none — a row
   * never saved, or an owner the server builds no frame for. The block says so rather than drawing an empty box.
   */
  frameUrl?: ((blockId: string, locale: string) => string | null) | undefined;
  /** The version visitors read now, when there is one to compare with. */
  published?: PublishedView | undefined;
  comparing?: boolean;
  onCompare?: ((comparing: boolean) => void) | undefined;
  /** Read, not written: every field and every button of the frame is switched off. */
  locked?: boolean;
  /**
   * Whether anything captures a data block's answer for this body. The content's publication does; a body saved by a
   * module's own `PUT` (a tour's briefing) never meets it, so there a data block is live and the editor does not offer
   * "frozen" — it would promise a capture that never comes.
   */
  captures?: boolean;
  /**
   * Whether this body may have side bands (design of phase 7, §5.4, answer 9): only a page's, its template's included. The
   * server holds the same answer (`errors.body.bandNotHere`); here it says whether the page's panel offers to add one.
   */
  bands?: boolean;
  /** The row's own translated fields, for «Translate what is missing»; absent where the row has none to offer. */
  row?: TranslatableRow | undefined;
}) {
  const { t, i18n } = useTranslation();
  const read = useLocalized();

  const roomSettled = useSidebarShutWhileWriting();

  // The body, and the way back from the last thing that happened to it. A section moved by mistake
  // was one of the frictions the hand copy of `/about` recorded (HANDOFF §27).
  const history = useBodyHistory(initial);
  const body = history.body;

  // The language the page is drawn in, and the tab every translated field opens on: the site's to
  // begin with, changed from the frame (`PreviewLocaleContext`). Before this the form opened on
  // the division's first language while the page showed the site's, and what was typed in one did
  // not show in the other.
  const [previewLocale, setPreviewLocale] = useState<string>(
    () => (locales.includes(i18n.language) ? i18n.language : locales[0]) ?? i18n.language,
  );

  const [selection, setSelection] = useState<Selection | null>(null);
  // The column an empty "add here" on the page chose. Only meaningful while its section is the one
  // selected: select anything else and it is simply not read (see `targetColumn`), which is why no
  // effect has to clear it.
  const [chosenColumn, setChosenColumn] = useState<{ section: string; column: number } | null>(null);
  // ⚠️ The page, not the outline, is what the middle column shows to begin with (Carmine, 10
  // September 2026: "the visual editor in the middle"). Composing by clicking the page itself was
  // decided on 9 September and then reached only by pressing a button, which made the road that was
  // chosen the one nobody took. The outline is one press away and is still the keyboard road.
  const [preview, setPreview] = useState(true);

  // What the template still says about this page: which sections are fixed, which are locked, and
  // which blocks may go in them. The page itself does not carry any of it (see `templateRules`).
  const templateBody = template?.body ?? null;
  const rules = templateBody === null ? NO_RULES : templateRules(templateBody);

  // And what it says that this page does not. Nothing here changes anything by itself: the list is
  // read out, and one line at a time is acted on (design M1 §9.1).
  const differences = templateDiff(body, templateBody);

  // ⚠️ Locked is locked by every road, and this is the one every road goes through. The fieldset
  // below switches off the buttons inside it and nothing else: Delete and ⌘D on what is picked, ⌘Z,
  // undo and redo in the toolbar and the template's "align" sit outside it, and a page waiting for
  // approval was changed by them — then saved by itself once approved (issue #332, item 7).
  const change = (next: Body, options?: { coalesce?: string }) => {
    if (locked) {
      return;
    }

    history.change(next, options);
    onChange(next);
  };

  // The way back, and forth. What was selected may not exist in the body that comes back — a block
  // added and then undone — and then the page's own properties are what is left to show. When it
  // does exist it stays selected, so undoing a word typed into a block does not also close it.
  const restore = (restored: Body | null): boolean => {
    if (restored === null) {
      return false;
    }

    onChange(restored);
    // The panel holds what it was drawn with: an undo, like a write from the page, comes from outside it (`outsideWrites`).
    setOutsideWrites((count) => count + 1);

    if (
      selection !== null &&
      (selection.kind === 'block'
        ? findBlock(restored, selection.id)
        : findSection(restored, selection.id)) === undefined
    ) {
      setSelection(null);
    }

    return true;
  };

  // The width of a resizable block, from the handle on its edge or the slider of its panel (design of the editor's
  // phase 3, §5.3): one step of the history per gesture, however many widths it went through, and any `width` of an
  // older body taken out as the new one is written (`sizedAt`).
  const resize = (id: string, width: number, gesture: number) => {
    const found = findBlock(body, id);
    const resizable = registry.blocks.find((known) => known.type === found?.block.type)?.resizable;
    if (found === undefined || resizable === undefined) {
      return;
    }

    change(updateBlock(body, id, { props: sizedAt(resizable, found.block.props, width) }), {
      coalesce: `resize:${id}:${gesture}`,
    });
  };

  // A text of a block written where the page draws it (design of phase 7, §3.5–§3.7): one language of one field, the one on
  // screen, and all that one stay in the field wrote is one step of the history. What the schema says an optional field
  // left empty is goes as the panel's writes go (`writtenValues`). ⚠️ The panel holds the values it was drawn with and
  // writes all it holds: it is drawn again after a write from the page, and after an undo or a redo (`outsideWrites`), or
  // its next keystroke would take back what was written here, or what the undo took away — the trap of #530.
  const [outsideWrites, setOutsideWrites] = useState(0);
  const [Writer, setWriter] = useState<ComponentType<WriterProps> | null>(null);
  useEffect(() => {
    if (locked) {
      return;
    }

    let drawn = true;
    loadPageWriter().then(
      (loaded) => {
        if (drawn) {
          setWriter(() => loaded);
        }
      },
      // ⚠️ A piece that did not arrive is not an error of the page: without the writer a click on a text picks, as on a
      // locked body, and the next editor to open asks again. Left unhandled, it was a rejection nobody took — in the test
      // runner, a test that ended before the piece came failed the whole run.
      () => undefined,
    );
    return () => {
      drawn = false;
    };
  }, [locked]);
  const writeOnPage = (id: string, field: string, locale: string, text: string, gesture: number) => {
    const found = findBlock(body, id);
    const registration = registry.blocks.find((known) => known.type === found?.block.type);
    if (found === undefined || registration === undefined) {
      return;
    }

    const props = writtenAt(found.block.props, field, locale, text);
    change(updateBlock(body, id, { props: writtenValues(registration.schema, props) }), {
      coalesce: `write:${id}:${field}:${gesture}`,
    });
    setOutsideWrites((count) => count + 1);
  };

  // «Translate what is missing» (design of phase 7, §4.6): what came back, written as one step of the history over the body
  // as it is when it comes — and only where the text is still empty: what was written meanwhile wins, and is counted as left
  // out. The row's fields go to the owner with the same step, so that the undo takes them back too.
  const translateInto = (translated: readonly Translated[], locale: string): number => {
    if (locked) {
      return translated.length;
    }

    let next = body;
    let leftOut = 0;
    const rowWritten: { field: string; text: string }[] = [];

    for (const { missing, text } of translated) {
      if (missing.block === null) {
        const value = row?.fields.find((field) => field.field === missing.field)?.value;
        if (row === undefined || (value?.[locale] ?? '').trim() !== '') {
          leftOut++;
        } else {
          rowWritten.push({ field: missing.field, text });
        }
        continue;
      }

      const found = findBlock(next, missing.block);
      const registration = registry.blocks.find((known) => known.type === found?.block.type);
      if (
        found === undefined ||
        registration === undefined ||
        textAt(found.block.props, missing.field, locale).trim() !== ''
      ) {
        leftOut++;
        continue;
      }

      const props = writtenAt(found.block.props, missing.field, locale, text);
      next = updateBlock(next, missing.block, { props: writtenValues(registration.schema, props) });
    }

    if (next === body && rowWritten.length === 0) {
      return leftOut;
    }

    // A step of its own even when only the row's fields were missing: it is the step the undo takes them back with.
    const after = next === body ? { ...body } : next;
    row?.write(rowWritten, locale, { before: body, after });
    change(after);
    setOutsideWrites((count) => count + 1);
    return leftOut;
  };

  const undo = () => !locked && restore(history.undo());
  const redo = () => !locked && restore(history.redo());
  useHistoryShortcuts(undo, redo);

  // A double click on the page: picked, and the cursor in the first field of the panel — the
  // first one that is *shown*, since the page's own form is always there and merely hidden. When
  // the pick changes, the panel is drawn first and the cursor follows (the ref, read after the
  // render); when it does not, the panel is already there and the cursor goes at once.
  const focusWanted = useRef(false);
  const focusFirstField = () => {
    const fields = document
      .getElementById(PROPERTIES_PANEL)
      ?.querySelectorAll<HTMLElement>('input:not([type="hidden"]), textarea, [role="combobox"]');
    [...(fields ?? [])].find((field) => field.offsetParent !== null)?.focus();
  };
  useEffect(() => {
    if (focusWanted.current) {
      focusWanted.current = false;
      focusFirstField();
    }
  }, [selection]);

  // What is picked, brought into view on the page: a pick made in the outline, or a block just
  // added at the bottom of a long section, would otherwise be picked off screen. `nearest` moves
  // nothing when it is already in view.
  useEffect(() => {
    if (!preview) {
      return;
    }

    const picked = document.querySelector('[data-picked]');
    if (picked !== null && typeof picked.scrollIntoView === 'function') {
      picked.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [selection, preview]);

  // Where the frame of an interactive block lives while a page is being written, in the language it
  // is drawn in. ⚠️ It is the draft as **saved** — the frame is a document the server builds, so what
  // it shows is the last save and not the keystroke before last.
  const embedding = useMemo(
    () => ({ frameUrl: (blockId: string) => frameUrl?.(blockId, previewLocale) ?? null }),
    [frameUrl, previewLocale],
  );

  const section = selection?.kind === 'section' ? findSection(body, selection.id) : undefined;
  const block = selection?.kind === 'block' ? findBlock(body, selection.id) : undefined;

  // Adding a block, written once: the palette on the left and the one inside the outline do the
  // very same thing, and a block added from either has to start out identical -- same blank
  // properties, same render mode. Two copies of this would be two ways of being born.
  const addBlockTo = (sectionId: string, type: string, column = 0, at?: number) => {
    const registration = registry.blocks.find((candidate) => candidate.type === type);
    if (registration === undefined) {
      return;
    }

    // On a dashboard the section is first written as its tiles, so that where the component lands is
    // a place in the grid (D2).
    const added = addBlock(
      dashboard ? asTiles(body, sectionId) : body,
      sectionId,
      type,
      // The blank properties, minus the optional ones nobody has written into: a block
      // added and never opened must not carry an empty translated value, which
      // publication would read as a page translated into one language only.
      writtenValues(registration.schema, defaultProps(registration.schema, locales)),
      startingMode(registration.kind),
      dashboard ? 0 : column,
      at,
      registration.version,
    );

    change(added.body);
    setSelection({ kind: 'block', id: added.id });
  };

  // Dragging a component from the palette onto the page (G15, session 3). One context around the
  // palette and the page; the outline, when it is in the middle, has a context of its own for its
  // rows, and the palette entries are not draggable then — so the two never handle one gesture.
  // A drag has to start further than a click, or a click on the palette would be a lottery.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));
  const [dragging, setDragging] = useState<PaletteDrag | BlockDrag | null>(null);

  // Three things are dragged in this one context, and each only ever lands on its own kind: a
  // component from the palette and a block of the page on a slot, a section on a section. Told
  // apart here, so that a block carried over a section is not "over" it, and a section carried
  // over a slot neither.
  const collisions: CollisionDetection = (args) => {
    const wanted =
      (args.active.data.current as PaletteDrag | BlockDrag | SectionDrag | undefined)?.kind === 'section'
        ? 'section'
        : 'slot';

    return closestCenter({
      ...args,
      droppableContainers: args.droppableContainers.filter(
        (container) => (container.data.current as { kind?: string } | undefined)?.kind === wanted,
      ),
    });
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setDragging(null);

    const dragged = active.data.current as PaletteDrag | BlockDrag | SectionDrag | undefined;
    const target = over?.data.current as SlotDrop | SectionDrag | undefined;

    // Not a block that is not a data block into a side band: the save would refuse it (`errors.body.bandOnlyData`).
    if (
      (dragged?.kind === 'palette' || dragged?.kind === 'block') &&
      target?.kind === 'slot' &&
      !standsIn(dragged.type, findSection(body, target.section))
    ) {
      return;
    }

    if (dragged?.kind === 'palette' && target?.kind === 'slot') {
      addBlockTo(target.section, dragged.type, target.column, target.index);
      return;
    }

    // A block of the page, dropped on a slot anywhere on it: its own column, another, another
    // section's. It stays picked, so the panel keeps showing it wherever it landed.
    if (dragged?.kind === 'block' && target?.kind === 'slot') {
      change(
        dashboard
          ? moveBlockTo(asTiles(body, target.section), dragged.id, target.section, 0, target.index)
          : moveBlockTo(body, dragged.id, target.section, target.column, target.index),
      );
      return;
    }

    // A section dropped onto another of its siblings. Crossing into another parent is refused by
    // the body helper, as it is in the outline: a drop that moved nothing is a drop that moved nothing.
    // Not a section a template locks, nor a row of one: the page offers it no grip, and a drop is not a way round that.
    if (
      dragged?.kind === 'section' &&
      target?.kind === 'section' &&
      over !== null &&
      active.id !== over.id &&
      !ruleOfSection(rules, body, String(active.id)).locked
    ) {
      change(reorderSections(body, String(active.id), String(over.id)));
    }
  };

  const draggedRegistration =
    dragging === null ? undefined : registry.blocks.find((candidate) => candidate.type === dragging.type);

  // Which section the palette on the left adds to. A block selected means the section it is in:
  // clicking a paragraph and then `Image` should put the image where you are looking, not ask you
  // to go and select the section first.
  const targetSection = section ?? block?.section;

  // And which column of it (11 September 2026). A block selected means its own column — the image
  // goes next to the paragraph you clicked, not to the top of the first column. An empty column
  // clicked on the page means that column. Anything else means the first, which is where a stacked
  // section keeps its blocks anyway.
  const targetColumn =
    block !== undefined
      ? (block.block.column ?? 0)
      : chosenColumn !== null && chosenColumn.section === targetSection?.id
        ? chosenColumn.column
        : 0;

  const targetRule = ruleOfSection(rules, body, targetSection?.id);

  // A side band takes data blocks only (design of phase 7, §5.3; `errors.body.bandOnlyData`): of what the template allows
  // there, the data blocks.
  const targetBand = targetSection === undefined ? null : regionOf(targetSection);

  const paletteRule =
    // A locked section is one whose blocks a page may edit and whose shape it may not, so nothing
    // can be added to it. Said with the same words as a block the template forbids, because to
    // whoever is writing it is the same sentence: not here.
    targetRule.locked
      ? { ...targetRule, allowedBlocks: [] }
      : targetBand !== null
        ? {
            ...targetRule,
            allowedBlocks: dataTypes().filter(
              (type) => targetRule.allowedBlocks === null || targetRule.allowedBlocks.includes(type),
            ),
          }
        : targetRule;

  const paletteTarget =
    targetSection === undefined
      ? null
      : {
          id: targetSection.id,
          name: [
            // Which band, said first: "Band on the right · Events".
            ...(targetBand === null ? [] : [t(`content.editor.band.${targetBand}`)]),
            read(targetSection.title) || targetSection.key || t('content.editor.untitledSection'),
            // Which column, said only where there is a choice: "column 1" of a stacked section
            // tells nobody anything.
            ...(columnsOf(targetSection.layout) > 1
              ? [t('content.editor.columnNumber', { number: targetColumn + 1 })]
              : []),
          ].join(' · '),
        };

  // ⚠️ Written once and drawn in both ways of composing: beside the outline, and beside the page
  // itself. Two copies of this would be two panels that can disagree about what a block offers,
  // which is the same argument that keeps one renderer for the public and for the preview.
  //
  // ⚠️ Sticky, from `lg` up. Whatever is on the left is as long as the page is, and this used to
  // scroll away with it: to change the block you were looking at you had to scroll back up, which
  // is the friction of an editor rather than a defect of one. `self-start` is what makes a sticky
  // child of a grid work at all — a stretched cell has nothing to stick inside — and it scrolls on
  // its own when it is taller than the window.
  const properties = (
    <div
      id={PROPERTIES_PANEL}
      className="scroll-thin flex flex-col gap-4 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto"
    >
      <SectionHeader
        title={t('content.editor.properties')}
        {...(selection === null
          ? {}
          : {
              // The way back to the page, and the only one needed: the outline has a row for it too,
              // but in the preview there is no outline — and the panel is where you already are.
              actions: (
                <Button type="button" variant="ghost" size="sm" onClick={() => setSelection(null)}>
                  <ChevronLeft aria-hidden className="mr-1 size-4" />
                  {t('content.editor.page')}
                </Button>
              ),
            })}
      />

      {/* ⚠️ Always mounted and merely hidden, never unmounted: the owner's fields may be **one** form that owns
          its values, its validation and the mapping of what the server refuses back onto the fields, and whose
          submit button lives in the toolbar — a button cannot submit a form that is not in the document. */}
      <div {...(selection === null ? {} : { hidden: true })} className="flex flex-col gap-4">
        {/* The side bands of a page, added from the page's own panel (design of phase 7, §5.4): a section in that band,
            at the end of it. Only on a page, and not on a body nothing may be added to. */}
        {bands && !locked ? (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((region) => (
                <Button
                  key={region}
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => addSectionAt(undefined, undefined, false, region)}
                >
                  {region === 'start' ? (
                    <PanelLeft aria-hidden className="mr-2 size-4" />
                  ) : (
                    <PanelRight aria-hidden className="mr-2 size-4" />
                  )}
                  {t(`content.editor.addBand.${region}`)}
                </Button>
              ))}
            </div>
            <p className="text-muted-foreground text-xs">{t('content.editor.bandsHint')}</p>
          </div>
        ) : null}

        {pageProperties ?? <p className="text-muted-foreground text-sm">{t('content.editor.pickHint')}</p>}
      </div>

      {section !== undefined ? (
        <>
          {ruleOfSection(rules, body, section.id).locked ? (
            <LockedByTemplate
              template={template === null ? null : { title: template.title, department: template.department }}
              canManage={template?.canManage ?? false}
            />
          ) : null}

          <SectionProperties
            key={section.id}
            section={section}
            rule={ruleOfSection(rules, body, section.id)}
            isTemplate={isTemplate}
            locales={locales}
            division={division}
            mediaLibrary={mediaLibrary}
            uploadMedia={uploadMedia}
            // The two the strip owns, applied the moment they are clicked. Narrowing the layout has
            // to pull the blocks back into a column that still exists, or the server refuses the
            // save and the editor cannot say why.
            onFrame={(patch) => {
              const withFrame = updateSection(body, section.id, patch);

              change(
                patch.layout === undefined
                  ? withFrame
                  : clampColumns(withFrame, section.id, patch.layout, columnsOf(patch.layout)),
              );
            }}
            onApply={(values) => {
              const withSettings = updateSection(body, section.id, {
                title: values.title,
                mediaId: values.mediaId ?? null,
                padding: values.padding,
                width: values.width,
                // What a template imposes, and only on a template: on a page the form does
                // not draw these, and writing them would be a 400 from the envelope
                // validator — a page carrying them could lift its own restrictions.
                ...(isTemplate
                  ? {
                      ...(typeof values.key === 'string' && values.key.trim() !== ''
                        ? { key: values.key.trim() }
                        : {}),
                      required: values.required === true,
                      locked: values.locked === true,
                      // Nothing ticked means "any block", which is the absence of the key
                      // and not an empty list: an empty one would allow nothing at all.
                      allowedBlocks:
                        values.allowedBlocks === undefined || values.allowedBlocks.length === 0
                          ? null
                          : [...values.allowedBlocks],
                    }
                  : {}),
              });

              // A run of typing into one section's settings is one step to undo.
              change(withSettings, { coalesce: `section:${section.id}` });
            }}
          />
        </>
      ) : block !== undefined ? (
        <BlockProperties
          key={block.block.id}
          dashboard={dashboard}
          captures={captures}
          block={block.block}
          section={block.section}
          // Where it may be moved to from the keyboard: every section the template does not lock,
          // named as the outline names them — and nowhere at all from a locked section, whose
          // blocks stay where the template put them (a select that listed everywhere but here
          // drew itself empty).
          sections={
            ruleOfSection(rules, body, block.section.id).locked
              ? []
              : allSections(body)
                  .filter(
                    (candidate) =>
                      !ruleOfSection(rules, body, candidate.id).locked &&
                      standsIn(block.block.type, candidate),
                  )
                  .map((candidate) => ({
                    value: candidate.id,
                    label: read(candidate.title) || candidate.key || t('content.editor.untitledSection'),
                  }))
          }
          onMoveTo={(sectionId) =>
            change(moveBlockTo(body, block.block.id, sectionId, 0, Number.MAX_SAFE_INTEGER))
          }
          locales={locales}
          division={division}
          mediaLibrary={mediaLibrary}
          uploadMedia={uploadMedia}
          // Applied at every pause in typing, and remembered as one step: a sentence written into
          // a block is one thing to undo, not one per pause (`useBodyHistory`). A write that is an act
          // of its own — a table pasted or written in its grid — is a step of its own (PR 3.12).
          onApplyProps={(props, options) =>
            change(
              updateBlock(body, block.block.id, { props }),
              options?.step === true ? undefined : { coalesce: `props:${block.block.id}` },
            )
          }
          onEnvelope={(patch) => change(updateBlock(body, block.block.id, patch))}
          onResize={(width, gesture) => resize(block.block.id, width, gesture)}
          outsideWrites={outsideWrites}
        />
      ) : null}
    </div>
  );

  // What may be done to a section or a block, written once and reached from two places: the rows
  // of the outline, and the bar on the picked thing itself on the page (Carmine, 11 September
  // 2026). The rules of the template are read here, so the page and the outline offer the same.
  const addSectionAt = (parentId?: string, at?: number, byKeyboard = false, region?: Region | null) => {
    const added = addSection(body, locales, parentId, at, region);
    // Reached with the keyboard, the cursor goes on to the new section's name, the way a double click does.
    focusWanted.current = byKeyboard;
    change(added.body);
    setSelection({ kind: 'section', id: added.id });
  };
  const duplicateBlockById = (id: string) => {
    const copy = duplicateBlock(body, id);
    change(copy.body);
    setSelection({ kind: 'block', id: copy.id });
  };
  const removeSectionById = (id: string) => {
    change(removeSection(body, id));
    setSelection(null);
  };
  const duplicateSectionById = (id: string) => {
    const copy = duplicateSection(body, id);
    change(copy.body);
    setSelection({ kind: 'section', id: copy.id });
  };
  const removeBlockById = (id: string) => {
    change(removeBlock(body, id));
    setSelection(null);
  };

  // What the page needs to be composed in: what is selected, and what to do about a click. The
  // renderer reads it from a context that is `null` everywhere else, so a visitor's page has no
  // handler to remove (`blocks/picking.ts`).
  // Not memoized by hand: the compiler does it, and refused to keep a manual memo whose inputs it
  // could not prove untouched once the drop handler read the body.
  // The bar on the picked thing: what the outline's row offers, with the template's rules. A row
  // is offered down to the level the server still accepts, as in the outline. Written once, and
  // read by the page, by the keys below, and by nothing else.
  const bandOf = (sectionId: string): Region | null => {
    const found = findSection(body, sectionId);
    return found === undefined ? null : regionOf(found);
  };

  const actionsFor = ({ kind, id }: { kind: 'section' | 'block'; id: string }) => {
    // Nothing on a locked body: neither the bar on the picked thing nor the keys that run its commands.
    if (locked) {
      return [];
    }

    if (kind === 'block') {
      const found = findBlock(body, id);
      if (found === undefined || ruleOfSection(rules, body, found.section.id).locked) {
        return [];
      }

      return [
        { key: 'moveUp' as const, run: () => change(moveBlock(body, id, -1)) },
        { key: 'moveDown' as const, run: () => change(moveBlock(body, id, 1)) },
        { key: 'duplicate' as const, run: () => duplicateBlockById(id) },
        { key: 'remove' as const, run: () => removeBlockById(id) },
      ];
    }

    // A section moves among its siblings — the page's sections, or the rows of one section
    // (Carmine, 11 September 2026: "the sections already placed, I want to move them by hand on
    // the page"). The same arrows the outline has, on the thing itself.
    const rule = ruleOfSection(rules, body, id);
    // A section of a side band takes no row: a band is one column (`errors.body.bandShape`).
    const takesRow = (sectionId: string) =>
      !ruleOfSection(rules, body, sectionId).locked &&
      (depthOf(body, sectionId) ?? MAX_ROW_DEPTH) < MAX_ROW_DEPTH &&
      bandOf(sectionId) === null;
    // A section next to one of a band is born in that band.
    const region = bandOf(id);

    // One above and one below, on every section and every row (Carmine, 5 November 2026, "dalla barra
    // della sezione"): the way to insert, which needs no air and no pointer. A section may stand next to
    // a locked one, since the lock is on what it holds; a row asks what is asked of its parent.
    const place = placeOf(body, id);
    const neighbours: PickAction[] =
      place === undefined || (place.parent !== null && !takesRow(place.parent))
        ? []
        : [
            {
              key: place.parent === null ? 'sectionAbove' : 'rowAbove',
              run: (byKeyboard) => addSectionAt(place.parent ?? undefined, place.index, byKeyboard, region),
            },
            {
              key: place.parent === null ? 'sectionBelow' : 'rowBelow',
              run: (byKeyboard) =>
                addSectionAt(place.parent ?? undefined, place.index + 1, byKeyboard, region),
            },
          ];

    return [
      ...(rule.locked
        ? []
        : [
            { key: 'moveUp' as const, run: () => change(moveSection(body, id, -1)) },
            { key: 'moveDown' as const, run: () => change(moveSection(body, id, 1)) },
          ]),
      ...neighbours,
      ...(takesRow(id) ? [{ key: 'addRow' as const, run: () => addSectionAt(id) }] : []),
      ...(rule.locked ? [] : [{ key: 'duplicate' as const, run: () => duplicateSectionById(id) }]),
      ...(rule.locked || rule.required ? [] : [{ key: 'remove' as const, run: () => removeSectionById(id) }]),
    ];
  };

  // Delete, ⌘D and Escape on what is picked: the same commands the bar offers, so a key can never
  // do what the bar would refuse.
  const runOnPicked = (key: 'remove' | 'duplicate'): boolean => {
    if (selection === null) {
      return false;
    }

    const action = actionsFor(selection).find((candidate) => candidate.key === key);
    if (action === undefined) {
      return false;
    }

    action.run();
    return true;
  };

  useSelectionShortcuts({
    remove: () => runOnPicked('remove'),
    duplicate: () => runOnPicked('duplicate'),
    release: () => {
      if (selection === null) {
        return false;
      }

      setSelection(null);
      return true;
    },
  });

  const picking = {
    actions: actionsFor,
    onOpen: (kind: 'section' | 'block', id: string) => {
      if (selection?.kind === kind && selection.id === id) {
        focusFirstField();
        return;
      }

      focusWanted.current = true;
      setSelection({ kind, id });
    },
    // Nowhere on a locked body: the page offers what the bar on the picked thing would.
    ...(locked ? {} : { onAddSection: addSectionAt }),
    // What to draw a block by while nothing is written in it. A data block is never blank: it
    // draws an answer, or its own empty state.
    blank: (candidate: BlockEnvelope) => {
      const registration = registry.blocks.find((known) => known.type === candidate.type);
      if (registration === undefined || registration.kind === 'Data') {
        return null;
      }

      return isBlank(registration.schema, candidate.props) ? t(registration.editorLabelKey) : null;
    },
    // What lets a section be dragged among its siblings on the page, and a block onto any slot of
    // it; the grip is on the bar of the picked one.
    SortableGroup: SectionSortableGroup,
    Sortable: SectionSortable,
    BlockDraggable,
    selected: selection?.id ?? null,
    onPick: (kind: 'section' | 'block', id: string) => setSelection({ kind, id }),
    // The column the palette will fill, drawn as chosen on the page. Only a selected section has
    // one to show: with a block selected, the destination is that block's column, and the block's
    // own ring already says where that is.
    target: selection?.kind === 'section' ? { section: selection.id, column: targetColumn } : null,
    onPickColumn: (sectionId: string, column: number) => {
      setSelection({ kind: 'section', id: sectionId });
      setChosenColumn({ section: sectionId, column });
    },
    // A section a template locks takes no new block, so its empty columns must not offer one; nor does a section of a
    // side band light up for a block that is not a data block while it is dragged, which the drop would refuse.
    accepts: (sectionId: string) =>
      !ruleOfSection(rules, body, sectionId).locked &&
      (dragging === null || standsIn(dragging.type, findSection(body, sectionId))),
    // Where a dragged component may land, drawn by the renderer, known to dnd-kit only here.
    DropZone,
    // The width of a tile of a dashboard, from its handle; one step of the history per gesture.
    ...(dashboard
      ? { onSpan: (id: string, span: Span) => change(setSpan(body, id, span), { coalesce: `span:${id}` }) }
      : {}),
    // The width of a block in its column, from the handle on its edge. Nowhere on a locked body; a locked section
    // still takes it, because it is one of its blocks' properties, and those stay open.
    ...(locked ? {} : { onResize: resize }),
    // Writing a block's text where the page draws it (design of phase 7, §3.3): the writer handed over, as the drop slot
    // is, so the renderer never imports ProseMirror. Nowhere on a locked body; a locked section is written in, for the
    // same reason it takes a width.
    ...(locked || Writer === null ? {} : { Writer, onWrite: writeOnPage }),
  };

  // The editor's own buttons, handed to the owner to place among its own.
  const tools = (
    <>
      <Button type="button" variant="ghost" onClick={() => setPreview((shown) => !shown)}>
        {preview ? <List aria-hidden className="mr-2 size-4" /> : <Eye aria-hidden className="mr-2 size-4" />}
        {preview ? t('content.editor.outline') : t('content.editor.onThePage')}
      </Button>

      {/* Also ⌘Z and ⌘⇧Z, outside a field (`useHistoryShortcuts`); the buttons are what says
          the two exist, and the road for anybody who does not know the keys. */}
      <Button type="button" variant="ghost" disabled={locked || !history.canUndo} onClick={undo}>
        <Undo2 aria-hidden className="mr-2 size-4" />
        {t('content.editor.undo')}
      </Button>

      <Button type="button" variant="ghost" disabled={locked || !history.canRedo} onClick={redo}>
        <Redo2 aria-hidden className="mr-2 size-4" />
        {t('content.editor.redo')}
      </Button>

      {/* Only where the installation translates and the member may ask (`useTranslationOffer`). */}
      <TranslateMissing
        body={body}
        locale={previewLocale}
        locales={locales}
        rowTexts={row?.fields}
        disabled={locked}
        apply={translateInto}
      />
    </>
  );

  return (
    // The language the page is drawn in, for every translated value read inside the editor and for
    // the tab every translated field opens on — the owner's fields in the panel too.
    <PreviewLocaleContext.Provider value={previewLocale}>
      <EmbeddingContext.Provider value={embedding}>
        <div className="flex flex-col gap-8">
          {toolbar(tools, {
            replace: (next) => {
              change(next);
              setSelection(null);
            },
            locale: previewLocale,
          })}

          {header}

          <TemplateDifferences
            body={body}
            differences={differences}
            locked={locked}
            onAlign={(difference) => change(applyDifference(body, templateBody, difference))}
          />

          {/* ⚠️ Three columns, asked for by Carmine on 10 September 2026: the components on the left,
          the page in the middle, the properties of whatever is selected on the right. What used to
          be a two-column screen that swapped its left half between an outline and a preview is now
          a fixed frame whose **middle** swaps — so the palette and the properties stay exactly
          where they were while you go from composing on the page to composing in the outline.

          The outline is not a mode you leave behind: it is the keyboard road (`blocks/picking.ts`),
          and clicking the page is the pointer one. Both put the same thing in the panel on the
          right, which is the property that made road (A) work in the first place. */}
          {/* Read, not written: every field and every button of the frame is switched off at once,
              which is what a disabled fieldset is for. */}
          <fieldset disabled={locked} className="m-0 min-w-0 border-0 p-0">
            <DndContext
              sensors={sensors}
              // The slots are hidden until a drag begins, so they have to be measured once it has.
              measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
              collisionDetection={collisions}
              onDragStart={({ active }) => {
                const started = active.data.current as PaletteDrag | BlockDrag | SectionDrag | undefined;
                setDragging(started?.kind === 'palette' || started?.kind === 'block' ? started : null);
              }}
              onDragCancel={() => setDragging(null)}
              onDragEnd={onDragEnd}
            >
              <PanelColumns
                palette={
                  <BlockPalette
                    target={paletteTarget}
                    rule={paletteRule}
                    band={targetBand !== null}
                    draggable={preview}
                    holds={holds}
                    visibility={visibility}
                    onAdd={(type) => {
                      if (paletteTarget !== null) {
                        addBlockTo(paletteTarget.id, type, targetColumn);
                      }
                    }}
                  />
                }
                page={
                  !roomSettled ? null : preview ? (
                    // ⚠️ The preview is not a place you go to and come back from any more. It is one of the two
                    // ways of composing — the page itself — and it keeps the same panel beside it, so a block
                    // clicked here and the same block clicked in the outline lead to exactly the same fields
                    // (decided 9 Sep 2026, `decisions/2026-09-09-comporre-una-pagina-guardandola.md`).
                    <PickingContext.Provider value={picking}>
                      <PreviewFrame
                        dashboard={dashboard}
                        body={body}
                        locales={locales}
                        locale={previewLocale}
                        onLocale={setPreviewLocale}
                        published={published}
                        comparing={comparing}
                        onCompare={onCompare}
                      />
                    </PickingContext.Provider>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <SectionHeader title={t('content.editor.structure')} />
                      <SectionTree
                        body={body}
                        rules={rules}
                        selection={selection}
                        onSelect={setSelection}
                        onAddSection={addSectionAt}
                        onMoveSection={(id, delta) => change(moveSection(body, id, delta))}
                        onMoveBlock={(id, delta) => change(moveBlock(body, id, delta))}
                        onReorderSections={(activeId, overId) =>
                          change(reorderSections(body, activeId, overId))
                        }
                        onReorderBlocks={(activeId, overId) => change(reorderBlocks(body, activeId, overId))}
                        onDuplicateBlock={duplicateBlockById}
                        onDuplicateSection={duplicateSectionById}
                        onRemoveSection={removeSectionById}
                        onRemoveBlock={removeBlockById}
                      />
                    </div>
                  )
                }
                properties={properties}
              />

              {/* What travels under the pointer: a copy of the entry, not the entry itself, which sits in a
          panel that scrolls and would clip it. */}
              <DragOverlay dropAnimation={null}>
                {draggedRegistration === undefined ? null : (
                  <div className="bg-body text-foreground border-border flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm shadow-md">
                    <draggedRegistration.icon aria-hidden className="size-4 shrink-0" />
                    {t(draggedRegistration.editorLabelKey)}
                  </div>
                )}
              </DragOverlay>
            </DndContext>
          </fieldset>
        </div>
      </EmbeddingContext.Provider>
    </PreviewLocaleContext.Provider>
  );
}
