import { Button } from '@ivao/atmosphere-react';
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowDown, ArrowUp, Copy, GripVertical, Lock, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { registry } from '../../app/registry';
import {
  columnsOf,
  regionOf,
  type BlockEnvelope,
  type Body,
  type Region,
  type SectionEnvelope,
} from '../../blocks';
import { useLocalized } from '../../shared/i18n/useLocalized';

import { ruleFor, ruleInside, type SectionRule } from './templateRules';

/**
 * The left panel of the editor: what the page is made of, and what may be done to it (design M0
 * §7.7). It is a list and not a canvas — a drag and drop page builder was decided against
 * (CLAUDE.md §7) — so a section moves by being dragged within its list, or with two arrows, and a
 * block with the same two.
 *
 * ⚠️ The arrows are not a leftover of the version before dnd-kit and are not to be tidied away:
 * dragging is a pointer, and the arrows are the whole of this panel that works from a keyboard
 * (design M1 §9.3). Whoever removes them removes reordering for anybody who cannot use a mouse.
 *
 * What a locked section allows is decided here in one place: its blocks may have their properties
 * edited and nothing else — no arrows, no handle, no palette. That is the template still speaking,
 * through `templateRules`.
 */

export interface Selection {
  readonly kind: 'section' | 'block';
  readonly id: string;
}

/** The deepest section a row may still be added to: depth 3 holds the fourth level, the server's last. */
export const MAX_ROW_DEPTH = 3;

/** Which list a dragged row belongs to, carried by the row rather than read off its identifier. */
type RowKind = 'section' | 'block';

export function SectionTree({
  body,
  rules,
  selection,
  onSelect,
  onAddSection,
  onMoveSection,
  onMoveBlock,
  onReorderSections,
  onReorderBlocks,
  onDuplicateBlock,
  onDuplicateSection,
  onRemoveSection,
  onRemoveBlock,
}: {
  body: Body;
  rules: ReadonlyMap<string, SectionRule>;
  selection: Selection | null;
  /** `null` is the page itself, whose properties are the row's own: address, title, audience, SEO. */
  onSelect: (selection: Selection | null) => void;
  /** With no parent, a section at the top of the page; with one, a **row** inside that section. */
  onAddSection: (parentId?: string) => void;
  onMoveSection: (id: string, delta: -1 | 1) => void;
  onMoveBlock: (id: string, delta: -1 | 1) => void;
  /** A section dropped onto another one of the same list. */
  onReorderSections: (activeId: string, overId: string) => void;
  onReorderBlocks: (activeId: string, overId: string) => void;
  onDuplicateBlock: (id: string) => void;
  onDuplicateSection: (id: string) => void;
  onRemoveSection: (id: string) => void;
  onRemoveBlock: (id: string) => void;
}) {
  const { t } = useTranslation();

  // A drag has to start further than a click, or selecting a section by clicking its name becomes
  // a lottery between a selection and a one pixel drag.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (over === null || active.id === over.id) {
      return;
    }

    const kind = active.data.current?.['kind'] as RowKind | undefined;
    const move = kind === 'block' ? onReorderBlocks : onReorderSections;

    // Crossing from one list into another is refused by the body helpers rather than here: a drop
    // onto a row of another section simply moves nothing.
    move(String(active.id), String(over.id));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <div className="flex flex-col gap-4">
        {/* ⚠️ The page is the first thing in the tree, and picking it opens its own properties in
            the same panel a section and a block use. Before 9 September 2026 those lived in a form
            above the editor that measured 1182 pixels — taller than the window — so both the page
            and the buttons that save it were below the fold. One panel, three kinds of thing. */}
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`rounded-md border px-3 py-2 text-left text-sm font-medium ${
            selection === null ? 'border-primary bg-accent' : 'border-border'
          }`}
        >
          {t('content.editor.page')}
        </button>

        {body.sections.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t('content.editor.noSections')}</p>
        ) : (
          // With side bands, three groups in the order they stand on a wide screen: the band on the left, the page, the
          // band on the right (design of phase 7, §5.4). One sortable list each, because a section dragged from the page
          // onto a band's would move in the list and not on the page (`reorderSections` refuses it). Without bands, the
          // one list it always was.
          groupsOf(body.sections).map(({ region, sections }) => {
            const list = (
              <SortableContext
                key={region ?? 'page'}
                items={sections.map((section) => section.id)}
                strategy={verticalListSortingStrategy}
              >
                {sections.map((section) => (
                  <SectionNode
                    key={section.id}
                    section={section}
                    rule={ruleFor(rules, section.key)}
                    rules={rules}
                    selection={selection}
                    onSelect={onSelect}
                    onAddSection={onAddSection}
                    onMoveSection={onMoveSection}
                    onMoveBlock={onMoveBlock}
                    onDuplicateBlock={onDuplicateBlock}
                    onDuplicateSection={onDuplicateSection}
                    onRemoveSection={onRemoveSection}
                    onRemoveBlock={onRemoveBlock}
                  />
                ))}
              </SortableContext>
            );

            return body.sections.every((section) => regionOf(section) === null) ? (
              list
            ) : (
              <div
                key={region ?? 'page'}
                role="group"
                aria-label={region === null ? t('content.editor.page') : t(`content.editor.band.${region}`)}
                className="flex flex-col gap-2"
              >
                <span className="text-muted-foreground text-xs font-medium">
                  {region === null ? t('content.editor.page') : t(`blocks.bands.composing.${region}`)}
                </span>
                {sections.length === 0 ? (
                  <p className="text-muted-foreground text-sm">{t('content.editor.noSections')}</p>
                ) : (
                  list
                )}
              </div>
            );
          })
        )}

        <div>
          <Button type="button" variant="secondary" size="sm" onClick={() => onAddSection()}>
            <Plus aria-hidden className="mr-2 size-4" />
            {t('content.editor.addSection')}
          </Button>
        </div>
      </div>
    </DndContext>
  );
}

/**
 * The sections of the first level by where they stand: the band on the left, the page, the band on the right. A band with
 * no section is not a group; the page always is.
 */
function groupsOf(
  sections: readonly SectionEnvelope[],
): { region: Region | null; sections: SectionEnvelope[] }[] {
  const of = (region: Region | null) => sections.filter((section) => regionOf(section) === region);

  return [
    { region: 'start' as const, sections: of('start') },
    { region: null, sections: of(null) },
    { region: 'end' as const, sections: of('end') },
  ].filter((group) => group.region === null || group.sections.length > 0);
}

function SectionNode({
  section,
  rule,
  rules,
  selection,
  depth = 0,
  onSelect,
  onAddSection,
  onMoveSection,
  onMoveBlock,
  onDuplicateBlock,
  onDuplicateSection,
  onRemoveSection,
  onRemoveBlock,
}: {
  section: SectionEnvelope;
  rule: SectionRule;
  rules: ReadonlyMap<string, SectionRule>;
  selection: Selection | null;
  depth?: number;
  onSelect: (selection: Selection) => void;
  onAddSection: (parentId?: string) => void;
  onMoveSection: (id: string, delta: -1 | 1) => void;
  onMoveBlock: (id: string, delta: -1 | 1) => void;
  onDuplicateBlock: (id: string) => void;
  onDuplicateSection: (id: string) => void;
  onRemoveSection: (id: string) => void;
  onRemoveBlock: (id: string) => void;
}) {
  const { t } = useTranslation();
  const read = useLocalized();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, style } = useRow(section.id, 'section');

  // A nested one is a **row** to whoever is writing: same thing in the model, a word they can use.
  const name =
    read(section.title) ||
    section.key ||
    t(depth > 0 ? 'content.editor.untitledRow' : 'content.editor.untitledSection');
  const selected = selection?.kind === 'section' && selection.id === section.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border-border flex flex-col gap-2 rounded-md border p-3 ${depth > 0 ? 'ml-4' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {rule.locked ? null : (
          <DragHandle setRef={setActivatorNodeRef} attributes={attributes} listeners={listeners} />
        )}

        <button
          type="button"
          onClick={() => onSelect({ kind: 'section', id: section.id })}
          className={`flex-1 text-left font-medium ${selected ? 'text-primary' : ''}`}
        >
          {name}
        </button>

        {rule.locked ? <Lock aria-label={t('content.editor.locked')} className="size-4 opacity-60" /> : null}

        {rule.locked ? null : (
          <>
            <IconButton label={t('content.editor.moveUp')} onClick={() => onMoveSection(section.id, -1)}>
              <ArrowUp aria-hidden className="size-4" />
            </IconButton>
            <IconButton label={t('content.editor.moveDown')} onClick={() => onMoveSection(section.id, 1)}>
              <ArrowDown aria-hidden className="size-4" />
            </IconButton>
          </>
        )}

        {rule.locked ? null : (
          <IconButton
            label={t('content.editor.duplicateSection')}
            onClick={() => onDuplicateSection(section.id)}
          >
            <Copy aria-hidden className="size-4" />
          </IconButton>
        )}

        {rule.locked || rule.required ? null : (
          <IconButton label={t('content.editor.removeSection')} onClick={() => onRemoveSection(section.id)}>
            <Trash2 aria-hidden className="size-4" />
          </IconButton>
        )}
      </div>

      {/* A section in columns lists them one at a time, each under its name (Carmine, 11 September
          2026: "in the outline, when a section is split in two, where does what go?"). One sortable
          list per column, because a block dragged onto one of another column would move in the
          list and not on the page; an empty column is listed too, so it reads as a place. */}
      {columnsOf(section.layout) > 1 ? (
        Array.from({ length: columnsOf(section.layout) }, (_, column) => (
          <div key={column} className="flex flex-col gap-1">
            <span className="text-muted-foreground text-xs">
              {t('content.editor.columnNumber', { number: column + 1 })}
            </span>
            <BlockList
              blocks={section.blocks.filter((block) => (block.column ?? 0) === column)}
              locked={rule.locked}
              selection={selection}
              onSelect={onSelect}
              onMoveBlock={onMoveBlock}
              onDuplicateBlock={onDuplicateBlock}
              onRemoveBlock={onRemoveBlock}
            />
          </div>
        ))
      ) : (
        <BlockList
          blocks={section.blocks}
          locked={rule.locked}
          selection={selection}
          onSelect={onSelect}
          onMoveBlock={onMoveBlock}
          onDuplicateBlock={onDuplicateBlock}
          onRemoveBlock={onRemoveBlock}
        />
      )}

      {/* Down to the fourth level, which is where the server stops (`BlockDocumentWalker.MaxDepth`;
          Carmine, 11 September 2026: "a section in a section in a section in a section"). Until
          then a row was offered inside a section of the first level only. */}
      {/* Not in a side band, which is one column and takes no row (`errors.body.bandShape`). */}
      {rule.locked || depth >= MAX_ROW_DEPTH || regionOf(section) !== null ? null : (
        <div>
          <Button type="button" variant="ghost" size="sm" onClick={() => onAddSection(section.id)}>
            <Plus aria-hidden className="mr-2 size-4" />
            {t('content.editor.addRow')}
          </Button>
        </div>
      )}

      <SortableContext
        items={section.sections.map((nested) => nested.id)}
        strategy={verticalListSortingStrategy}
      >
        {section.sections.map((nested) => (
          <SectionNode
            key={nested.id}
            section={nested}
            // A row of a locked section is locked with it (issue #460): the same rule the bar on the page reads.
            rule={ruleInside(rule, ruleFor(rules, nested.key))}
            rules={rules}
            selection={selection}
            depth={depth + 1}
            onSelect={onSelect}
            onAddSection={onAddSection}
            onMoveSection={onMoveSection}
            onMoveBlock={onMoveBlock}
            onDuplicateBlock={onDuplicateBlock}
            onDuplicateSection={onDuplicateSection}
            onRemoveSection={onRemoveSection}
            onRemoveBlock={onRemoveBlock}
          />
        ))}
      </SortableContext>
    </div>
  );
}

/** The blocks of one column, or of a stacked section, as one sortable list. */
function BlockList({
  blocks,
  locked,
  selection,
  onSelect,
  onMoveBlock,
  onDuplicateBlock,
  onRemoveBlock,
}: {
  blocks: readonly BlockEnvelope[];
  locked: boolean;
  selection: Selection | null;
  onSelect: (selection: Selection) => void;
  onMoveBlock: (id: string, delta: -1 | 1) => void;
  onDuplicateBlock: (id: string) => void;
  onRemoveBlock: (id: string) => void;
}) {
  return (
    <SortableContext items={blocks.map((block) => block.id)} strategy={verticalListSortingStrategy}>
      <ul className="flex flex-col gap-1">
        {blocks.map((block) => (
          <BlockNode
            key={block.id}
            block={block}
            locked={locked}
            selected={selection?.kind === 'block' && selection.id === block.id}
            onSelect={onSelect}
            onMoveBlock={onMoveBlock}
            onDuplicateBlock={onDuplicateBlock}
            onRemoveBlock={onRemoveBlock}
          />
        ))}
      </ul>
    </SortableContext>
  );
}

function BlockNode({
  block,
  locked,
  selected,
  onSelect,
  onMoveBlock,
  onDuplicateBlock,
  onRemoveBlock,
}: {
  block: BlockEnvelope;
  locked: boolean;
  selected: boolean;
  onSelect: (selection: Selection) => void;
  onMoveBlock: (id: string, delta: -1 | 1) => void;
  onDuplicateBlock: (id: string) => void;
  onRemoveBlock: (id: string) => void;
}) {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, style } = useRow(block.id, 'block');

  const registration = registry.blocks.find((candidate) => candidate.type === block.type);
  const Icon = registration?.icon;

  return (
    <li ref={setNodeRef} style={style} className="flex flex-wrap items-center gap-2">
      {/* A locked section still lets its blocks be edited; what it forbids is changing which blocks
          are there, and in what order. */}
      {locked ? null : (
        <DragHandle setRef={setActivatorNodeRef} attributes={attributes} listeners={listeners} />
      )}

      <button
        type="button"
        onClick={() => onSelect({ kind: 'block', id: block.id })}
        className={`flex flex-1 items-center gap-2 text-left text-sm ${selected ? 'text-primary' : ''}`}
      >
        {Icon === undefined ? null : <Icon aria-hidden className="size-4" />}
        {registration === undefined
          ? t('blocks.unknownShort', { type: block.type })
          : t(registration.editorLabelKey)}
      </button>

      {locked ? null : (
        <>
          <IconButton label={t('content.editor.moveUp')} onClick={() => onMoveBlock(block.id, -1)}>
            <ArrowUp aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={t('content.editor.moveDown')} onClick={() => onMoveBlock(block.id, 1)}>
            <ArrowDown aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={t('content.editor.duplicate')} onClick={() => onDuplicateBlock(block.id)}>
            <Copy aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={t('content.editor.removeBlock')} onClick={() => onRemoveBlock(block.id)}>
            <Trash2 aria-hidden className="size-4" />
          </IconButton>
        </>
      )}
    </li>
  );
}

function useRow(id: string, kind: RowKind) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id, data: { kind } });

  return {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    isDragging,
    style: { transform: CSS.Translate.toString(transform), transition, opacity: isDragging ? 0.6 : 1 },
  };
}

/**
 * What is dragged. A handle rather than the whole row, because the row is made of buttons: making
 * it all draggable turns every click on "remove" into a race between a press and a drag.
 */
function DragHandle({
  setRef,
  attributes,
  listeners,
}: {
  setRef: (element: HTMLElement | null) => void;
  attributes: ReturnType<typeof useRow>['attributes'];
  listeners: ReturnType<typeof useRow>['listeners'];
}) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      ref={setRef}
      aria-label={t('content.editor.reorder')}
      title={t('content.editor.reorder')}
      className="text-muted-foreground cursor-grab touch-none"
      {...attributes}
      {...listeners}
    >
      <GripVertical aria-hidden className="size-4" />
    </button>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button type="button" variant="ghost" size="sm" aria-label={label} title={label} onClick={onClick}>
      {children}
    </Button>
  );
}
