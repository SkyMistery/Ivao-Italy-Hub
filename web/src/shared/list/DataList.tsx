import {
  DataTable,
  DataTableColumnHeader,
  Input,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationRoot,
  Select,
  Subtle,
  type DataTableProps,
} from '@ivao/atmosphere-react';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Ellipsis, Paperclip } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { mediaFileUrl } from '../api/mediaUrl';
import { resolveLocalized } from '../i18n/localized';
import { formatMoment } from '../i18n/useMoment';
import { DepartmentBadge, EmptyState, StatusBadge, personName, useNotice, type NamedPerson } from '../ui';
import { SearchBox } from './SearchBox';
import type { ColumnSpec } from './columns';
import type { ListSearch } from './search';

/**
 * The list engine. Paging, sorting and searching are the search parameters of the route and
 * nothing else, so a reload, a back button and a shared link all land on the same page (design M0
 * §7.3 and §7.5). The table itself is Atmosphere's `DataTable` in server side mode: nothing is
 * filtered or sorted in the browser, because the browser only ever holds one page.
 *
 * A screen hands it a list of column descriptions and the query for a page. It writes no cell.
 *
 * The pagination is drawn here rather than by `DataTable` for one reason: Atmosphere's own
 * pagination writes "Rows per page" and "Page 1 of 3" in English, and no screen of this hub carries
 * an untranslated sentence. Same for the column visibility menu, which is why it is off.
 *
 * ⚠️ And it is not Atmosphere's `Pagination` either, which this file drew until 9 October 2026 and
 * which writes "Previous" and "Next" with no way to give it other words (#224): it is that component's
 * own parts, put back together with the words of the language files (`Pages`, below).
 */

/** A page of rows, in the shape every list of the hub answers with (`PagedResult<T>`). */
export interface Page<TRow> {
  items: TRow[];
  page: number;
  pageSize: number;
  total: number;
}

/** The column type, reached through Atmosphere's own props rather than a second dependency. */
type Column<TRow> = DataTableProps<TRow>['columns'][number];

export function DataList<TRow, TKey extends readonly unknown[]>({
  columns,
  query,
  search,
  onSearchChange,
  labels,
  locale,
  defaultLocale,
  timezone,
  actions,
  toolbar,
  emptyAction,
  emptyDescription,
  onEdit,
  paged = true,
}: {
  columns: readonly ColumnSpec<TRow>[];
  /** The page, as query options: the route loader has already put it in the cache. */
  query: UseQueryOptions<Page<TRow>, Error, Page<TRow>, TKey>;
  /**
   * The search parameters of the route, and the way to change them. They are passed in rather than
   * read off a route object so that the typing recipe 2 exists for survives the trip: a generic
   * component that reached into the router would have to widen them to `unknown`
   * (`web/src/routes/README.md`).
   */
  search: ListSearch;
  onSearchChange: (patch: Partial<ListSearch>) => void;
  /** i18n prefix; a column header is `<labels>.fields.<field>`. */
  labels: string;
  locale: string;
  defaultLocale: string;
  timezone: string;
  /** Drawn at the end of every row. */
  actions?: (row: TRow) => ReactNode;
  /** Drawn next to the search box. */
  toolbar?: ReactNode;
  /** Offered when the list is empty and nothing is being searched for. */
  emptyAction?: ReactNode;
  /**
   * What an empty list says under its title, in the screen's own words, when nothing is being
   * searched for. Without it the list says the core's sentence, which speaks of what a department
   * creates — and not every list is a department's: the rows of a module are not (plan 0.72, #224).
   */
  emptyDescription?: string;
  /**
   * Saves one field of one row, for the columns that declare themselves editable. Without it a
   * column that says `editable` is drawn as it always was: the list can put a control in a cell,
   * but only the feature knows how to write a row (note `2026-09-08-modificare-da-una-lista.md`).
   *
   * ⚠️ It reads the row and writes it back — the list is handed a projection, and the engine writes
   * with the whole payload — so what it must reject is a stale write, which `rowVersion` already
   * does: a refusal comes back here as a rejected promise, the cell returns to what it showed, and
   * the reason is said out loud.
   */
  onEdit?: (row: TRow, field: string, value: unknown) => Promise<unknown>;
  /**
   * False for a list whose query answers **all** its rows in one page: the tree of the site, where a page cut away from
   * its parent by a pager would be a tree nobody can read (design `13-design-struttura-del-sito.md` §3.2). There is then
   * no search box and no pager — the browser holds everything there is — and the order is the query's. True, the
   * default, is every other list: one page of the server's at a time.
   */
  paged?: boolean;
}) {
  const { t } = useTranslation();
  const { data, isPending } = useQuery(query);

  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / search.pageSize));

  const table: Column<TRow>[] = columns.map((column) => ({
    id: column.field,
    accessorFn: (row: TRow) => (row as Record<string, unknown>)[column.field],
    enableSorting: column.sortable,
    enableHiding: false,
    header: ({ column: instance }) =>
      column.sortable ? (
        <DataTableColumnHeader column={instance} title={t(`${labels}.fields.${column.field}`)} />
      ) : (
        <span>{t(`${labels}.fields.${column.field}`)}</span>
      ),
    cell: ({ row }) => (
      <Cell
        column={column}
        row={row.original}
        locale={locale}
        defaultLocale={defaultLocale}
        timezone={timezone}
        labels={labels}
        {...(onEdit === undefined ? {} : { onEdit })}
      />
    ),
  }));

  if (actions !== undefined) {
    table.push({
      id: 'actions',
      enableSorting: false,
      enableHiding: false,
      header: () => <span className="sr-only">{t('list.actions')}</span>,
      cell: ({ row }) => <div className="flex justify-end gap-1">{actions(row.original)}</div>,
    });
  }

  const sorting = search.sort === undefined ? [] : [{ id: search.sort, desc: search.dir === 'desc' }];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {paged ? (
          <SearchBox
            initial={search.q ?? ''}
            placeholder={t('list.search')}
            onCommit={(q) => onSearchChange({ q: q === '' ? undefined : q, page: 1 })}
          />
        ) : null}
        {toolbar}
      </div>

      {!isPending && total === 0 ? (
        <EmptyState
          title={search.q === undefined ? t('list.empty.title') : t('list.empty.noMatch')}
          {...(search.q === undefined
            ? { description: emptyDescription ?? t('list.empty.description'), action: emptyAction }
            : {})}
        />
      ) : (
        <DataTable
          data={data?.items ?? []}
          columns={table}
          isLoading={isPending}
          displayPagination={false}
          displayViewOptions={false}
          manualPagination
          manualSorting
          manualFiltering
          rowCount={total}
          noResultsMessage={t('list.empty.noMatch')}
          state={{ sorting, pagination: { pageIndex: search.page - 1, pageSize: search.pageSize } }}
          onSortingChange={(updater) => {
            const next = typeof updater === 'function' ? updater(sorting) : updater;
            const first = next[0];
            onSearchChange(
              first === undefined
                ? { sort: undefined, dir: 'asc', page: 1 }
                : { sort: first.id, dir: first.desc ? 'desc' : 'asc', page: 1 },
            );
          }}
        />
      )}

      {total === 0 ? null : (
        // A container of its own: the pages measure the room the list has, not the window (`Pages`).
        <div className="@container">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Subtle>{t('list.total', { count: total })}</Subtle>
            {paged ? (
              <Pages count={pageCount} current={search.page} onChange={(page) => onSearchChange({ page })} />
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

/** How many page numbers are shown around the current one: what Atmosphere's `Pagination` shows. */
const SHOWN_PAGES = 3;

/**
 * The pages of a list, in the words of the language files (#224).
 *
 * The parts are Atmosphere's — the root, the content, the items and its `PaginationLink` — and so are
 * the look and the window: «Previous» and «Next» with their chevrons, three numbers with the current
 * one in the middle unless an end is closer, and a «…» that goes to the first or the last page when
 * that one is out of the window. What is ours is every word, and that is all `Pagination` would not
 * let us change: it writes "Previous", "Next" and "pagination" itself, and calls both of its «…» "Go to
 * next page" whichever way they go.
 *
 * ⚠️ One difference from it, on purpose: a «…» is drawn only when the page it leads to is not
 * already a number on the line. Atmosphere draws one on the first and the last of three pages too,
 * where it leads to a number right beside it.
 *
 * ⚠️ On a phone the row asked for 403 pixels where the list has 327, and the whole document scrolled sideways. So where
 * the **list** is narrower than 28 rem — measured on the list, which stands beside a panel or not — «Previous» and «Next»
 * keep their chevrons and give their words to the screen reader alone, and the numbers lose some of their padding; under
 * 20 rem the two «…» go as well. The current page, the one before and the one after are never what gives way. And a row
 * still too long (page 1234, a language with longer words) wraps rather than pushing the page.
 *
 * ⚠️ `px-2!`, because the padding it shrinks is Atmosphere's: its stylesheet is read after ours, in the same layer, and a
 * class inside a container query loses to its plain `.px-4`.
 */
function Pages({
  count,
  current,
  onChange,
}: {
  count: number;
  current: number;
  onChange: (page: number) => void;
}) {
  const { t } = useTranslation();

  const first = Math.max(Math.min(current - Math.floor(SHOWN_PAGES / 2), count - SHOWN_PAGES + 1), 1);
  const numbers = Array.from({ length: Math.min(SHOWN_PAGES, count) }, (_, index) => first + index);
  const last = numbers[numbers.length - 1] ?? first;

  return (
    <PaginationRoot aria-label={t('list.pages.label')}>
      <PaginationContent className="flex-wrap justify-center">
        <PaginationItem>
          <PaginationLink
            size="md"
            className="gap-1 pl-2.5"
            disabled={current <= 1}
            onClick={() => onChange(current - 1)}
          >
            <ChevronLeft aria-hidden className="size-4" />
            <span className="@max-md:sr-only">{t('list.pages.previous')}</span>
          </PaginationLink>
        </PaginationItem>

        {first > 1 ? (
          <PaginationItem className="@max-xs:hidden">
            <PaginationLink size="icon" aria-label={t('list.pages.first')} onClick={() => onChange(1)}>
              <Ellipsis aria-hidden className="size-4" />
            </PaginationLink>
          </PaginationItem>
        ) : null}

        {numbers.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              isActive={page === current}
              className="@max-md:min-w-9 @max-md:px-2!"
              onClick={() => onChange(page)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {last < count ? (
          <PaginationItem className="@max-xs:hidden">
            <PaginationLink size="icon" aria-label={t('list.pages.last')} onClick={() => onChange(count)}>
              <Ellipsis aria-hidden className="size-4" />
            </PaginationLink>
          </PaginationItem>
        ) : null}

        <PaginationItem>
          <PaginationLink
            size="md"
            className="gap-1 pr-2.5"
            disabled={current >= count}
            onClick={() => onChange(current + 1)}
          >
            <span className="@max-md:sr-only">{t('list.pages.next')}</span>
            <ChevronRight aria-hidden className="size-4" />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  );
}

/** The steps of a row of a tree to the right, by level: classes Tailwind can see, not a width computed at run time. */
const INDENTS = ['', 'pl-6', 'pl-12'] as const;

function Cell<TRow>({
  column,
  row,
  locale,
  defaultLocale,
  timezone,
  labels,
  onEdit,
}: {
  column: ColumnSpec<TRow>;
  row: TRow;
  locale: string;
  defaultLocale: string;
  timezone: string;
  labels: string;
  onEdit?: (row: TRow, field: string, value: unknown) => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const value = (row as Record<string, unknown>)[column.field];

  // A cell writes only when the column asked for it *and* the screen said how. Two conditions and
  // not one: a column may be editable on a screen that offers no way to save, and drawing a field
  // there would be a control that does nothing.
  if (onEdit !== undefined) {
    if (column.kind === 'number' && column.editable) {
      return (
        <EditableNumber
          value={typeof value === 'number' ? value : 0}
          label={t(`${labels}.fields.${column.field}`)}
          save={(next) => onEdit(row, column.field, next)}
        />
      );
    }

    if (column.kind === 'badge' && column.editable.length > 0) {
      const options = column.editable;
      return (
        <EditableChoice
          value={typeof value === 'string' ? value : ''}
          label={t(`${labels}.fields.${column.field}`)}
          items={options.map((option) => ({
            value: option,
            label: t(`${column.labels}.options.${column.field}.${option}`),
          }))}
          save={(next) => onEdit(row, column.field, next)}
        />
      );
    }
  }

  switch (column.kind) {
    case 'localized': {
      const text = resolveLocalized(value as Record<string, string> | null, locale, defaultLocale);
      if (column.indentBy === undefined) {
        return <>{text}</>;
      }

      // The level of a row of a tree, as a step to the right: one of three, as deep as an address goes.
      const level = (row as Record<string, unknown>)[column.indentBy];
      const step = typeof level === 'number' ? Math.min(Math.max(level - 1, 0), INDENTS.length - 1) : 0;
      return <span className={INDENTS[step]}>{text}</span>;
    }

    case 'boolean':
      return <StatusBadge active={value === true} />;

    case 'department':
      return typeof value === 'string' ? <DepartmentBadge department={value} /> : null;

    case 'badge':
      return typeof value === 'string' ? (
        <span className="text-sm">{t(`${column.labels}.options.${column.field}.${value}`)}</span>
      ) : null;

    case 'date':
      return typeof value === 'string' ? (
        <DateCell value={value} locale={locale} timezone={timezone} />
      ) : null;

    case 'number':
      return <span className="tabular-nums">{typeof value === 'number' ? value : ''}</span>;

    case 'media':
      // Decorative on purpose: the row's own title is in the cell next to it, so a screen reader
      // that announced the picture too would read the same thing twice (design M1 §1.2).
      return typeof value === 'number' ? (
        <img
          src={mediaFileUrl(value)}
          alt=""
          loading="lazy"
          className="bg-body size-10 rounded object-cover"
        />
      ) : null;

    case 'file':
      // A link and not a picture: what this column points at is as often a PDF as an image, and the
      // row does not carry its type. An empty cell is a document that is read in the browser rather
      // than downloaded, which is a real state and not a missing one.
      return typeof value === 'number' ? (
        <a
          href={mediaFileUrl(value)}
          className="text-muted-foreground inline-flex items-center gap-1 text-sm underline underline-offset-2"
        >
          <Paperclip aria-hidden className="size-4" />
          {t('list.file')}
        </a>
      ) : null;

    case 'person':
      // The person as the server sent it, written here where the language is: a pseudonym reads as "Deleted person".
      return <>{value === null || value === undefined ? '' : personName(value as NamedPerson, t)}</>;

    case 'text':
      return <>{typeof value === 'string' ? value : ''}</>;
    case 'list':
      return <>{Array.isArray(value) ? value.join(', ') : ''}</>;
  }
}

/**
 * UTC and the time zone of the division, both, because a hub is read by people flying in one and
 * organising in the other (docs/UI-GUIDELINES.md).
 */
function DateCell({ value, locale, timezone }: { value: string; locale: string; timezone: string }) {
  const format = (zone: string) => formatMoment(locale, value, { dateStyle: 'short', timeZone: zone });
  if (format('UTC') === '') {
    return null;
  }

  return (
    <span className="flex flex-col leading-tight">
      <span className="tabular-nums">{format('UTC')} UTC</span>
      <Subtle className="tabular-nums">{format(timezone)}</Subtle>
    </span>
  );
}

/**
 * A number somebody may change without opening the row: the order of a menu entry is the case it
 * was asked for, and it is the one where opening a form to type `3` is plainly too much.
 *
 * It saves when the field is left and not while it is being typed — twenty rows would be twenty
 * requests otherwise — and it puts back what it showed when the server refuses, because a cell that
 * kept a value the row does not have is a screen quietly lying about what is stored.
 */
function EditableNumber({
  value,
  label,
  save,
}: {
  value: number;
  label: string;
  save: (next: number) => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const notice = useNotice();
  const id = useId();

  const [draft, setDraft] = useState(String(value));
  const [saving, setSaving] = useState(false);

  // The row has moved on — somebody else saved, or the list refetched — so the field follows it.
  // Adjusted while rendering rather than in an effect: React's own advice, and the rule that says
  // so is on in this repository. An effect here would render twice for every refetch.
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setDraft(String(value));
  }

  const commit = async () => {
    const next = Number(draft);

    if (draft.trim() === '' || Number.isNaN(next) || next === value) {
      setDraft(String(value));
      return;
    }

    setSaving(true);
    try {
      await save(next);
    } catch {
      setDraft(String(value));
      notice({ tone: 'error', title: t('list.edit.refused') });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* ⚠️ A real label and not only an `aria-label`: Atmosphere's `Select` drops the attribute, so
          the control next to this one had no accessible name at all — measured in the DOM, after a
          test could not find it by its name. One way of labelling a cell, for both of them. */}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Input
        id={id}
        type="number"
        className="w-20 tabular-nums"
        value={draft}
        disabled={saving}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => void commit()}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.currentTarget.blur();
          }
        }}
      />
    </>
  );
}

/** One word out of a closed set, changed from the row. Saves on the choice: there is nothing to type. */
function EditableChoice({
  value,
  label,
  items,
  save,
}: {
  value: string;
  label: string;
  items: { value: string; label: string }[];
  save: (next: string) => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const notice = useNotice();
  const id = useId();

  const [chosen, setChosen] = useState(value);
  const [saving, setSaving] = useState(false);

  // The same as above: the row moved on, so the control follows it, adjusted during the render.
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setChosen(value);
  }

  const commit = async (next: string) => {
    if (next === value) {
      return;
    }

    setChosen(next);
    setSaving(true);
    try {
      await save(next);
    } catch {
      setChosen(value);
      notice({ tone: 'error', title: t('list.edit.refused') });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Select
        id={id}
        value={chosen}
        disabled={saving}
        items={items}
        onValueChange={(next) => void commit(next)}
      />
    </>
  );
}
