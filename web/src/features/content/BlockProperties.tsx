import {
  Button,
  Label,
  Select,
  SliderRange,
  SliderRoot,
  SliderThumb,
  SliderTrack,
} from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { TextAlignCenter, TextAlignEnd, TextAlignStart } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { registry } from '../../app/registry';
import {
  ALIGNS,
  EMBED_GUIDELINES_PATH,
  SPANS,
  alignOf,
  carriesOldAlign,
  columnsOf,
  newGesture,
  placedAt,
  regionOf,
  sizeOf,
  sizedAt,
  spanOf,
  type Align,
  type Background,
  type BlockEnvelope,
  type Layout,
  type SectionEnvelope,
} from '../../blocks';
import {
  SchemaForm,
  atcPositionListOf,
  chooseCalendarKinds,
  collectionKindOf,
  namesAddresses,
  namesCalendarKinds,
  suggestAddresses,
  suggestAtcPositions,
  suggestCollections,
  withoutDrawing,
  writtenValues,
} from '../../shared/forms';
import { useLocalized } from '../../shared/i18n/useLocalized';
import { collectionsOfKindQuery } from '../categories/queries';
import { holdsPermissionAnywhere } from '../../shared/api/bootstrap';
import { bootstrapQuery } from '../me/queries';
import { emptyLocalized } from '../../shared/i18n/localized';
import { aboutKeyOf, type Resizable } from '../../shared/modules';
import type { MediaLibraryQuery } from '../../shared/ui';

import { defaultProps } from './body';
/**
 * What the server refuses, said here first (`BlockDocumentWalker.MaxBlockSourceBytes`). The two
 * agree by hand, like the layouts and the grounds do, and the integration test that posts a source
 * one byte too long is what keeps them agreeing.
 */
const MAX_SOURCE_BYTES = 64 * 1024;

/** Who may read the ATC positions of the division (`GET /api/atc/positions`), as who may read the site's addresses. */
const CONTENT_EDIT = 'Content.Edit';

import { AtcPositionNotices } from './AtcPositionNotices';
import { driftOf, frequenciesPending, positionSuggestions, realigned } from './atcPositions';
import { divisionAtcPositionsQuery } from './queries';
import { SectionFrame } from './SectionFrame';
import { TableTools } from './TableTools';
import { sectionSettingsSchema, type SectionFormValues } from './schema';
import { asSuggestions, useAddressesToLinkTo } from './siteAddresses';
import type { SectionRule } from './templateRules';

/**
 * The right panel of the editor: whatever is selected, as a form. There is no field written by
 * hand in this file — a block's properties are drawn by `SchemaForm` from the schema the block
 * registered, which is the same generator the entity screens use (design M0 §7.5).
 *
 * Since G15 (11 September 2026) the form **applies as it is written**: the block on the page
 * changes a moment after the last keystroke, and there is no "apply" button any more. What used to
 * be write, press, look, correct, press is now write and look — which is what an editor is for.
 *
 * What is *not* a property sits outside the form, because it is not part of `props`: whether a data
 * block shows a capture or asks the provider, and which column it stands in. Both are the envelope.
 */

export function SectionProperties({
  section,
  rule,
  isTemplate,
  locales,
  division,
  mediaLibrary,
  uploadMedia,
  onApply,
  onFrame,
}: {
  section: SectionEnvelope;
  rule: SectionRule;
  /**
   * Whether the row being edited is a template. Four more fields if it is — what this section
   * imposes on the pages made from it — and none of them on a page, where the server refuses three
   * of them outright (design M1 §9.1).
   */
  isTemplate: boolean;
  locales: readonly string[];
  division: { defaultLocale: string; timezone: string };
  /** The library the picture behind a section is chosen from — this department's. */
  mediaLibrary: MediaLibraryQuery;
  /** Uploads into that library and answers the identifier; the picker offers it beside "choose". */
  uploadMedia?: ((file: File, category?: string) => Promise<number>) | undefined;
  /**
   * The settings, applied as they are written — with one exception, the `key` of a template's
   * section, which comes through here only when the button under the form is pressed. A key is
   * written once and then fixed (decision `2026-09-07-scrivere-un-template.md`), so it must not be
   * fixed at the first pause in typing it: "in" would be the key of a section meant to be "intro".
   */
  onApply: (values: SectionFormValues) => void;
  /**
   * The two the strip changes, chosen while looking at the page rather than written and read back
   * (`SectionFrame`).
   */
  onFrame: (patch: { background?: Background; layout?: Layout }) => void;
}) {
  const { t } = useTranslation();

  if (rule.locked) {
    // A locked section shows its fields and not its structure (docs/UI-GUIDELINES.md): what is
    // missing here is the *settings* of a section the template fixed, and the line above says
    // which template fixed it.
    return <p className="text-muted-foreground text-sm">{t('content.editor.lockedSection')}</p>;
  }

  const named = typeof section.key === 'string' && section.key.length > 0;
  // A section of a side band (design of phase 7, §5.3): one column, as wide as its band, and only data blocks.
  const band = regionOf(section);

  // The block types this section may allow, labelled the way the palette labels them: the generator
  // draws the labels it is handed and never translates a value of its own. A retired block is not
  // offered to a template either, unless the section already allows it: dropping the entry would
  // drop the value from the field the next time it is saved. In a band only a data block, which is all the server
  // takes there (`errors.body.bandOnlyData`).
  const blocks = registry.blocks
    .filter((block) => block.retired !== true || section.allowedBlocks?.includes(block.type) === true)
    .filter((block) => band === null || block.kind === 'Data')
    .map((block) => ({
      value: block.type,
      label: t(block.editorLabelKey),
    }));

  const defaults: SectionFormValues = {
    title: { ...emptyLocalized(locales), ...(section.title ?? {}) },
    ...(typeof section.mediaId === 'number' ? { mediaId: section.mediaId } : {}),
    padding: section.padding,
    width: section.width,
    ...(isTemplate
      ? {
          ...(named ? {} : { key: '' }),
          required: section.required === true,
          locked: section.locked === true,
          allowedBlocks: [...(section.allowedBlocks ?? [])],
        }
      : {}),
  };

  return (
    <div className="flex flex-col gap-4">
      <SectionFrame
        background={section.background}
        layout={section.layout}
        onBackground={(background) => onFrame({ background })}
        onLayout={band === null ? (layout) => onFrame({ layout }) : undefined}
      />

      <p className="text-muted-foreground text-sm">
        {band === null ? t('content.section.howToDivide') : t(`content.section.inBand.${band}`)}
      </p>

      {isTemplate && named ? (
        // Written once, then shown. Changing it would break the match with every page already made
        // from this template, silently (decision `2026-09-07-scrivere-un-template.md`).
        <p className="text-muted-foreground text-sm">{t('content.section.keyIs', { key: section.key })}</p>
      ) : null}

      <SchemaForm
        // Remounted when the section changes shape under it — a key written for the first time
        // takes the field away — so the form is never one field out of date with its own schema.
        key={`${section.id}:${String(named)}`}
        // A band's width is the band's: the field stays in the values, and is not drawn (design of phase 7, §5.3).
        schema={
          band === null
            ? sectionSettingsSchema(isTemplate ? { blocks, unnamed: !named } : null)
            : withoutDrawing(sectionSettingsSchema(isTemplate ? { blocks, unnamed: !named } : null), 'width')
        }
        defaults={defaults}
        locales={locales}
        labels="content.section"
        division={division}
        mediaLibrary={mediaLibrary}
        uploadMedia={uploadMedia}
        // Everything but the key, as it is written. The key is emptied rather than dropped so the
        // values keep their shape, and an empty key is what `onApply` reads as "none".
        onChange={(values) => onApply({ ...values, key: '' })}
        // The key, and only while there is one to write: the button goes with the field.
        {...(isTemplate && !named
          ? {
              onSubmit: (values: SectionFormValues) => {
                onApply(values);
                return Promise.resolve();
              },
              submitLabel: t('content.editor.setKey'),
            }
          : {})}
      />
    </div>
  );
}

/**
 * The code of an interactive block: the one field of this panel the form generator does not draw,
 * and a declared exception rather than a second editor (12 September 2026,
 * `decisions/2026-09-12-il-blocco-interattivo.md`).
 *
 * It is not a property. The server reads this string to serve the frame, and the server never reads
 * inside `props` — so it lives on the envelope, beside `renderMode` and `column`, and is written
 * through the same `onEnvelope` those two use.
 *
 * ⚠️ Applied on **blur** and not as it is typed, which is the opposite of everything else in this
 * panel since G15. Two reasons, and both are about what this field holds: a keystroke in the middle
 * of a script is almost always a document that does not run, and every change reloads a frame — so
 * "write and look" would mean a frame reloading on every character.
 */
function SourceField({
  block,
  onEnvelope,
}: {
  block: BlockEnvelope;
  onEnvelope: (patch: Partial<BlockEnvelope>) => void;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(block.source ?? '');
  const [refused, setRefused] = useState<string | null>(null);

  // The source changed from outside — an undo, a redo — follows into the box when the box is at rest, holding what the
  // block held. It used to keep the draft of its mount, and the next blur put the old source back over the undo (issue
  // #332, item 12). A box with typing in it keeps it, as `SearchBox` does.
  const source = block.source ?? '';
  const [seen, setSeen] = useState(source);
  if (seen !== source) {
    setSeen(source);
    if (draft === seen) {
      setDraft(source);
    }
  }

  // The page counts what the server counts: bytes of UTF-8, not characters. A line of Italian prose
  // in a comment is longer than it looks, and the refusal on save would be the first anybody heard.
  const bytes = new TextEncoder().encode(draft).length;
  const tooLong = bytes > MAX_SOURCE_BYTES;

  /**
   * A file from the machine of whoever is composing, read **in the browser** and put in the box.
   *
   * ⚠️ Nothing is uploaded, and that is the point: the fragment is a field of the row, so a file that
   * travelled to the server and lived somewhere would be a second place for the same text — and a
   * file in the media library was option (B) of the note, which Carmine ruled out first. What the
   * page keeps is what is in the box, the same as if it had been pasted there.
   */
  /**
   * A whole page instead of a fragment. The hub wraps what it is given in a document of its own, so
   * a second document inside it draws nothing and says nothing about why — a blank frame and no
   * clue. One sentence here instead.
   *
   * ⚠️ Asked of **both** roads in, and it was not at first: the file had this check and the box did
   * not, so the very same content was refused when chosen and accepted when pasted. Found reading a
   * fragment an assistant had written (12 September 2026).
   */
  const isAWholePage = (text: string) => /<!doctype\s+html|<html[\s>]/i.test(text);

  const apply = (text: string) => {
    if (isAWholePage(text)) {
      setRefused(t('blocks.interactive.fileIsAPage'));
      return;
    }

    setRefused(null);
    onEnvelope({ source: text });
  };

  const readFile = async (file: File) => {
    if (file.size > MAX_SOURCE_BYTES) {
      setRefused(t('blocks.interactive.fileTooLarge', { max: MAX_SOURCE_BYTES }));
      return;
    }

    const text = await file.text();
    setDraft(text);

    // Applied at once, unlike typing: choosing a file is a finished act, not a keystroke in the
    // middle of a script.
    apply(text);
  };

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="source">{t('blocks.interactive.source')}</Label>
      <textarea
        id="source"
        value={draft}
        spellCheck={false}
        rows={10}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          if (!tooLong && draft !== (block.source ?? '')) {
            apply(draft);
          }
        }}
        className="border-input bg-background scroll-thin w-full rounded-md border p-2 font-mono text-xs"
      />
      <p className={`text-sm ${tooLong ? 'text-destructive' : 'text-muted-foreground'}`}>
        {t('blocks.interactive.sourceCount', { bytes, max: MAX_SOURCE_BYTES })}
      </p>
      {refused === null ? null : <p className="text-destructive text-sm">{refused}</p>}

      {/* A file input and not a button that opens one: the browser's own control is the one a
          keyboard and a screen reader already know, and this panel is not the place to reinvent it.
          The label is what is read out; `sr-only` only hides the word, never the control. */}
      <label className="text-primary w-fit cursor-pointer text-sm underline underline-offset-2">
        {t('blocks.interactive.fromFile')}
        <input
          type="file"
          accept=".html,.htm,.svg,.txt,text/html,image/svg+xml,text/plain"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            // The same file chosen twice in a row fires no change unless the value is cleared, and
            // "I fixed it and chose it again" is exactly what somebody does here.
            event.target.value = '';
            if (file !== undefined) {
              void readFile(file);
            }
          }}
        />
      </label>

      <p className="text-muted-foreground text-sm">{t('blocks.interactive.sourceHint')}</p>
      <a
        href={EMBED_GUIDELINES_PATH}
        download="interactive-blocks.md"
        className="text-primary text-sm underline underline-offset-2"
      >
        {t('blocks.interactive.guidelines')}
      </a>
      {/* The preview for somebody writing on their own computer: the shell of the hub with the
          fragment inside a sandboxed frame, opened from a disk with a double click. Inside the hub a
          draft already is the preview — only editors see it — and the guidelines say both. */}
      <a
        href="/embed/preview"
        download="interactive-preview.html"
        className="text-primary text-sm underline underline-offset-2"
      >
        {t('blocks.interactive.preview')}
      </a>
    </div>
  );
}

const ALIGN_ICON = { left: TextAlignStart, center: TextAlignCenter, right: TextAlignEnd } as const;

/**
 * Where the block stands in its column: three icons, applied at once, like the grounds of a section (`SectionFrame`),
 * because an alignment is chosen while looking at the page. Not in the generated form: it is the envelope, like the
 * column beside it (design of the editor's phase 3, §5.6).
 */
function AlignField({ align, onAlign }: { align: Align; onAlign: (align: Align) => void }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium">{t('content.editor.align.label')}</span>
      <div role="group" aria-label={t('content.editor.align.label')} className="flex items-center gap-1">
        {ALIGNS.map((value) => {
          const Icon = ALIGN_ICON[value];
          const label = t(`content.editor.align.options.${value}`);

          return (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={value === align ? 'secondary' : 'ghost'}
              aria-label={label}
              aria-pressed={value === align}
              title={label}
              onClick={() => onAlign(value)}
            >
              <Icon aria-hidden className="size-4" />
            </Button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * How much of its column a resizable block takes (design of the editor's phase 3, §5.3): the keyboard's road to what the
 * handle on its edge does with the pointer, with the same limits and steps (`BlockRegistration.resizable`). A slider of
 * Atmosphere's, built from its parts so that its thumb has a name, with the number written beside it.
 *
 * Outside the generated form, like the width of a tile: the handle writes the same property while the panel is open,
 * and a live form keeps the values it was born with — the form would write the old width back with the next word typed
 * into the caption. So the form carries the property without drawing it (`withoutDrawing`), and never writes it.
 *
 * One step of the history per gesture: a drag of the thumb, or a key (`onValueCommit` ends it, and so does the next
 * press).
 */
function WidthField({
  label,
  resizable,
  width,
  onResize,
}: {
  label: string;
  resizable: Resizable;
  width: number;
  onResize: (width: number, gesture: number) => void;
}) {
  const { t } = useTranslation();
  const gesture = useRef<number | null>(null);
  const value = t('content.editor.resize.value', { value: width });

  return (
    <div className="flex flex-col gap-1">
      <span id="resizable-width" className="text-sm font-medium">
        {label}
      </span>
      <div className="flex items-center gap-3">
        <SliderRoot
          min={resizable.min}
          max={resizable.max}
          step={resizable.step}
          value={[width]}
          onValueChange={([next]) => {
            if (next === undefined || next === width) {
              return;
            }
            gesture.current ??= newGesture();
            onResize(next, gesture.current);
          }}
          onValueCommit={() => {
            gesture.current = null;
          }}
          // A new press is a new gesture too: Radix does not commit a drag that ended where it started, even one that
          // went somewhere on the way.
          onPointerDown={() => {
            gesture.current = null;
          }}
        >
          <SliderTrack>
            <SliderRange />
          </SliderTrack>
          <SliderThumb aria-labelledby="resizable-width" aria-valuetext={value} />
        </SliderRoot>
        <span className="text-muted-foreground w-12 shrink-0 text-right text-sm tabular-nums">{value}</span>
      </div>
      <p className="text-muted-foreground text-sm">{t('content.editor.resize.hint')}</p>
    </div>
  );
}

export function BlockProperties({
  block,
  section,
  sections,
  locales,
  division,
  mediaLibrary,
  uploadMedia,
  onApplyProps,
  onEnvelope,
  onMoveTo,
  onResize,
  dashboard = false,
  captures = true,
  outsideWrites = 0,
}: {
  block: BlockEnvelope;
  section: SectionEnvelope;
  /**
   * Every section of the page a block may be moved into, named as the outline names them. The
   * keyboard's road between sections (Carmine, 11 September 2026): dragging on the page is the
   * pointer's, and a select here is the same move without one.
   */
  sections: readonly { value: string; label: string }[];
  locales: readonly string[];
  /** What an instant needs to say where the division is, and a media field to name its language. */
  division: { defaultLocale: string; timezone: string };
  /**
   * The library a `.meta({ media: true })` property chooses from. Eight of the blocks name a file,
   * so from G3 on this is not an occasional prop: without it those forms throw, and say why.
   */
  mediaLibrary: MediaLibraryQuery;
  uploadMedia?: ((file: File, category?: string) => Promise<number>) | undefined;
  /**
   * The block's new props. As the form writes them, a moment after each pause in typing, and the editor remembers a run
   * of them as one step to undo. `step` says this write is a step of its own, which closes the run: a table pasted,
   * imported, made or written in its grid (`TableTools`) is one act, and an undo takes back that act and not what was
   * typed before it too.
   */
  onApplyProps: (props: Record<string, unknown>, options?: { step?: boolean }) => void;
  onEnvelope: (patch: Partial<BlockEnvelope>) => void;
  /** Moves the block to the end of the first column of that section. */
  onMoveTo: (sectionId: string) => void;
  /** The width of a resizable block, from the slider: the editor's, the same as the handle's (`Picking.onResize`). */
  onResize?: (width: number, gesture: number) => void;
  /** A tile of a dashboard: its width instead of a column (D2). */
  dashboard?: boolean;
  /** Whether a data block of this body can be captured at all: without it, no live/frozen choice (`BodyEditor`). */
  captures?: boolean;
  /**
   * How many writes have reached the body from outside the form — a text written in the page (design of phase 7, §3.7), an
   * undo, a redo: one more draws the form again.
   */
  outsideWrites?: number;
}) {
  const { t, i18n } = useTranslation();
  const read = useLocalized();
  const registration = registry.blocks.find((candidate) => candidate.type === block.type);
  // A table's tools write its columns and rows from outside the form, and so does an undo; the form — which carries the
  // rows without drawing them, and writes all it holds with every keystroke — would write back the table it was drawn
  // with. So it is drawn again whenever the block's table is not the one the form itself last wrote (`table`, its mark),
  // and only then: what is typed into the form is that table, and nothing is drawn again under somebody typing, a heading
  // included.
  //
  // ⚠️ And for the same reason after every write from the page (design of phase 7, §3.7), and after an undo or a redo: the
  // text written in the block, where the page draws it, or the one the undo brought back, is not the one the form holds, and
  // the next keystroke here would take it back.
  const tableNow = registration?.editedAsGrid === true ? tableMarkOf(block.props) : 0;
  const [formTable, setFormTable] = useState({ table: tableNow, page: outsideWrites, drawing: 0 });
  if (formTable.table !== tableNow || formTable.page !== outsideWrites) {
    setFormTable({ table: tableNow, page: outsideWrites, drawing: formTable.drawing + 1 });
  }

  // The collections a list block may name, of every department, grouped by the department that
  // wrote them (G20). Asked only by a block that has such a property.
  const collectionKind = collectionKindOf(registration?.schema);
  const collections = useQuery({
    ...collectionsOfKindQuery(collectionKind ?? 'News'),
    enabled: collectionKind !== null,
  });
  // Where a button, a card or a logo may lead (design §4.5): a way of not typing, and the field stays open. From the
  // first drawing, the screens at least, so the field never changes kind under somebody typing.
  const leadsSomewhere = registration !== undefined && namesAddresses(registration.schema);
  const addresses = useAddressesToLinkTo(leadsSomewhere);
  // The kinds of the calendar a block chooses from (issue #360): the ones in use, from `/api/me`, and
  // any this block already holds that is no longer among them, said as retired rather than drawn
  // as an empty select — the block keeps it, and the calendar answers it with nothing.
  const { data: bootstrap } = useQuery(bootstrapQuery);
  // The ATC positions of the division, for a block that names them (design §5.8): offered by the callsign, which copies
  // them into the row, and compared with the rows already written. Asked only by whoever may read them (`Content.Edit`,
  // as the addresses above): a writer of a tour's briefing without it writes the rows by hand, without a refusal each
  // time the panel opens. And a suggested field from the first drawing, like the addresses, so the callsign never changes
  // kind under somebody typing while the list is on its way.
  const positionList = useMemo(() => atcPositionListOf(registration?.schema), [registration?.schema]);
  const readsPositions =
    positionList !== null && bootstrap !== undefined && holdsPermissionAnywhere(bootstrap, CONTENT_EDIT);
  const positions = useQuery({ ...divisionAtcPositionsQuery(), enabled: readsPositions });
  const heldKinds = kindsHeld(block.props).join('\n');
  const schema = useMemo(() => {
    if (registration === undefined) {
      return undefined;
    }

    let shaped = registration.schema;

    if (collections.data !== undefined) {
      shaped = suggestCollections(
        shaped,
        collections.data.items.map((collection) => ({
          value: collection.key,
          label: read(collection.label) || collection.key,
          group: t(`departments.${collection.ownerDepartment}`),
        })),
      );
    }

    if (leadsSomewhere) {
      shaped = suggestAddresses(shaped, asSuggestions(addresses));
    }

    if (positionList !== null && readsPositions) {
      shaped = suggestAtcPositions(shaped, positionSuggestions(positions.data ?? [], positionList.entry));
    }

    if (bootstrap !== undefined && namesCalendarKinds(shaped)) {
      const inUse = bootstrap.calendarKinds.map((kind) => ({
        value: kind.key,
        label: read(kind.label) || kind.key,
      }));
      const retired = heldKinds
        .split('\n')
        .filter((key) => key !== '' && !inUse.some((kind) => kind.value === key))
        .map((key) => ({ value: key, label: t('blocks.calendar.retiredKind', { key }) }));
      shaped = chooseCalendarKinds(shaped, [...inUse, ...retired]);
    }

    // The width of a resizable block has a field of its own beside the form (`WidthField`).
    if (registration.resizable !== undefined) {
      shaped = withoutDrawing(shaped, registration.resizable.prop);
    }

    // The rows of a table are written in its grid (`TableTools`), not field by field.
    if (registration.editedAsGrid === true) {
      shaped = withoutDrawing(shaped, 'rows');
    }

    return shaped;
  }, [
    registration,
    collections.data,
    leadsSomewhere,
    addresses,
    positionList,
    readsPositions,
    positions.data,
    bootstrap,
    heldKinds,
    read,
    t,
  ]);

  if (registration === undefined || schema === undefined) {
    return <p className="text-muted-foreground text-sm">{t('blocks.unknown', { type: block.type })}</p>;
  }

  const columns = columnsOf(section.layout);
  const labels = registration.propertyLabels ?? `blocks.${block.type}`;
  const alignable = registration.alignable === true;
  // A block written before PR 3.9 with the alignment in its props (a group of buttons): the panel shows it as the
  // envelope's, and its first write — any write — moves it there, so that opening a block never changes a page by
  // itself (design §2, principle 4).
  const oldAlign = alignable && carriesOldAlign(block);
  // The width of a resizable block is never the form's to write: whatever the form was born with, the block's own goes
  // with every write, and a picture of an older body moves its `width` there with the first one — the same rule as the
  // alignment of a group of buttons, by the decision of PR 3.9: opening a block changes nothing.
  const resizable = registration.resizable;
  const width = resizable === undefined ? null : sizeOf(resizable, block.props);
  const withWidth = (props: Record<string, unknown>) =>
    resizable === undefined || width === null ? props : sizedAt(resizable, props, width);
  const applyProps = (written: Record<string, unknown>, options?: { step?: boolean }) => {
    const props = withWidth(written);
    return oldAlign ? onEnvelope(placedAt(block, alignOf(block), props)) : onApplyProps(props, options);
  };
  // Beside the block's name, so a module's block has its line in its own language files too. Every
  // block has one since PR 3.0a (`app/blockAbout.test.ts`); the guard stays for a build whose
  // language files are late.
  const aboutKey = aboutKeyOf(registration);
  const about = i18n.exists(aboutKey) ? t(aboutKey, registration.about?.values ?? {}) : null;

  return (
    <div className="flex flex-col gap-6">
      {about === null ? null : (
        // What the properties below do not say: where the block's content comes from (`about`).
        <p className="text-muted-foreground text-sm">
          {about}
          {registration.about?.href === undefined ? null : (
            <>
              {' '}
              {/* A tab of its own: leaving the editor for the other screen would leave the page too. */}
              <a href={registration.about.href} target="_blank" rel="noopener" className="underline">
                {t(`${aboutKey}Link`)}
              </a>
            </>
          )}
        </p>
      )}

      {sections.length > 1 ? (
        <div className="flex flex-col gap-1">
          <Label htmlFor="section">{t('content.editor.section')}</Label>
          <Select
            value={section.id}
            onValueChange={(sectionId) => {
              if (sectionId !== section.id) {
                onMoveTo(sectionId);
              }
            }}
            items={[...sections]}
          />
        </div>
      ) : null}

      {alignable ? (
        <AlignField align={alignOf(block)} onAlign={(align) => onEnvelope(placedAt(block, align))} />
      ) : null}

      {resizable !== undefined && width !== null && onResize !== undefined ? (
        <WidthField
          label={t(`${labels}.fields.${resizable.prop}`)}
          resizable={resizable}
          width={width}
          onResize={onResize}
        />
      ) : null}

      {registration.kind === 'Data' && registration.alwaysLive !== true && captures ? (
        <div className="flex flex-col gap-1">
          <Label htmlFor="renderMode">{t('content.editor.renderMode')}</Label>
          <Select
            value={block.renderMode ?? 'live'}
            onValueChange={(mode) => onEnvelope({ renderMode: mode as 'live' | 'frozen' })}
            items={[
              { value: 'live', label: t('content.editor.renderModes.live') },
              { value: 'frozen', label: t('content.editor.renderModes.frozen') },
            ]}
          />
          <p className="text-muted-foreground text-sm">{t('content.editor.renderModeHint')}</p>
        </div>
      ) : null}

      {registration.carriesSource === true ? <SourceField block={block} onEnvelope={onEnvelope} /> : null}

      {registration.editedAsGrid === true ? (
        <TableTools
          props={block.props}
          locales={locales}
          onApply={(props) => applyProps(props, { step: true })}
        />
      ) : null}

      {dashboard ? (
        // The width of the tile: the same six the handle on its edge snaps to (D2).
        <div className="flex flex-col gap-1">
          <Label htmlFor="span">{t('content.editor.tileWidth.label')}</Label>
          <Select
            id="span"
            value={String(spanOf(block, section.layout))}
            onValueChange={(span) => onEnvelope({ span: Number(span) })}
            items={SPANS.map((span) => ({
              value: String(span),
              label: t(`content.editor.tileWidth.options.${span}`),
            }))}
          />
        </div>
      ) : columns > 1 ? (
        <div className="flex flex-col gap-1">
          <Label htmlFor="column">{t('content.editor.column')}</Label>
          <Select
            value={String(block.column ?? 0)}
            onValueChange={(column) => onEnvelope({ column: Number(column) })}
            items={Array.from({ length: columns }, (_, index) => ({
              value: String(index),
              label: t('content.editor.columnNumber', { number: index + 1 }),
            }))}
          />
        </div>
      ) : null}

      {positionList !== null && positions.data !== undefined ? (
        <AtcPositionNotices
          drifts={driftOf(block.props, positionList, positions.data)}
          pending={frequenciesPending(positions.data)}
          labels={labels}
          list={positionList.list}
          onRealign={(index) => {
            applyProps(realigned(block.props, positionList, positions.data, index), { step: true });
            // The form holds the row it was drawn with, and writes all it holds: drawn again, with the row copied.
            setFormTable((drawn) => ({ ...drawn, drawing: drawn.drawing + 1 }));
          }}
        />
      ) : null}

      <SchemaForm
        key={formTable.drawing}
        schema={schema}
        defaults={withWidth(withDefaults(registration.schema, block.props, locales))}
        locales={locales}
        // A module's block names its own prefix: its labels are in its own language files, not the
        // core's, which know nothing of tours (`BlockRegistration.propertyLabels`).
        labels={labels}
        division={division}
        mediaLibrary={mediaLibrary}
        uploadMedia={uploadMedia}
        // What is stored is what was written. An optional translated property left empty in every
        // language would otherwise travel as `{ en: "", it: "" }`, and publication — which reads
        // the body without knowing what a block means — would read that as a translation hole and
        // refuse the page (`writtenValues`).
        onChange={(values) => {
          const written = writtenValues(registration.schema, values);
          if (registration.editedAsGrid === true) {
            // The table the form writes is the one it holds: the block coming back with it is not a reason to draw it.
            setFormTable((drawn) => ({ ...drawn, table: tableMarkOf(written) }));
          }
          applyProps(written);
        }}
      />
    </div>
  );
}

/**
 * A short mark of a table's columns and rows: the same table gives the same mark. Not a hash to trust with anything but
 * telling two tables apart (djb2 over the JSON).
 */
function tableMarkOf(props: Record<string, unknown>): number {
  const json = JSON.stringify([props.columns, props.rows]) ?? '';
  let hash = 5381;
  for (let index = 0; index < json.length; index++) {
    hash = ((hash << 5) + hash + json.charCodeAt(index)) | 0;
  }

  return hash;
}

/** The calendar kinds a block's properties already name, out of its `kinds[] { kind }`. */
function kindsHeld(props: Record<string, unknown>): string[] {
  return Array.isArray(props.kinds)
    ? props.kinds.flatMap((entry: unknown) =>
        typeof entry === 'object' && entry !== null && typeof (entry as { kind?: unknown }).kind === 'string'
          ? [(entry as { kind: string }).kind]
          : [],
      )
    : [];
}

/**
 * A block written before its schema grew a property has no value for it, and a form field with no
 * value is an uncontrolled input that React complains about and a coordinator cannot use. So the
 * stored properties are laid over what the schema says a fresh block holds.
 */
function withDefaults(
  schema: (typeof registry.blocks)[number]['schema'],
  props: Record<string, unknown>,
  locales: readonly string[],
): Record<string, unknown> {
  // "What does a fresh block hold" is read off the schema, in `body.ts`, and nowhere else.
  return { ...defaultProps(schema, locales), ...props };
}
