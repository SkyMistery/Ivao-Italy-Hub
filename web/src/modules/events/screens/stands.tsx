import { Button, Tabs } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams, useRouteContext, useSearch } from '@tanstack/react-router';
import { Plus, RefreshCw, Table } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { SchemaForm, describeProblem } from '../../../shared/forms';
import { DataList, ListFilter, col, type ColumnSpec } from '../../../shared/list';
import { ConfirmDialog, Notice, PageShell } from '../../../shared/ui';
import {
  standAirportQuery,
  standQuery,
  standToFormValues,
  standsOverviewQuery,
  standsQuery,
  useDeleteStand,
  useSaveStand,
  type StandRow,
  type StandsOverviewDto,
} from '../api';
import {
  NO_SIZE,
  STAND_SIZES,
  emptyStand,
  standSchema,
  standsSearchSchema,
  type StandsSearch,
} from '../schemas';

import { AircraftSizesTab } from './aircraftSizes';
import { StandAirportHead } from './standAirport';
import { STANDS, about, useAirportField, useAskedAirport } from './standPaths';

/**
 * The stands of the airports in the staff's back office (design of phase 8, §6, 8.3): a generated list narrowed to an airport and to a
 * size, each stand in a generated form, and in a second tab the sizes of the aircraft, for whoever reads them. The update from the source
 * and the table are pages of their own, about one airport. Which stands a reader sees and writes is the server's to say: the staff of a
 * FIR, those of their FIR's airports.
 */

const columns: readonly ColumnSpec<StandRow>[] = [
  col.text('name'),
  col.text('size', { sortable: true }),
  col.badge('use', 'events:stands'),
  col.list('airlines'),
  col.list('excludes'),
  col.badge('state', 'events:stands'),
  col.badge('origin', 'events:stands'),
  col.text('note'),
];

/** Of every airport together, a stand says which it is of, and in which FIR; of one alone, the filter above says it. */
const columnsOfEveryAirport: readonly ColumnSpec<StandRow>[] = [
  col.text('airportIcao'),
  ...columns,
  col.text('fir'),
];

export function StandsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const search = standsSearchSchema.parse(useSearch({ strict: false }));
  const overview = useQuery(standsOverviewQuery()).data;

  if (overview === undefined) {
    return null;
  }

  const list = <StandsTab overview={overview} search={search} />;

  return (
    <PageShell
      title={t('events:stands.title')}
      description={t('events:stands.description')}
      breadcrumb={[{ label: t('events:nav.section') }, { label: t('events:stands.title') }]}
    >
      {/* The sizes of the aircraft have no FIR: whoever holds the stands on their FIR alone has no second tab. */}
      {overview.canViewSizes ? (
        <Tabs
          // ⚠️ `w-full` is not decoration: Atmosphere pins `Tabs` to `w-[400px]`.
          className="w-full"
          value={search.tab ?? 'stands'}
          onValueChange={(tab) => void navigate({ search: { tab } as never, to: '.' })}
          tabs={{
            stands: { trigger: t('events:stands.tabs.stands'), content: <div className="pt-4">{list}</div> },
            aircraft: {
              trigger: t('events:stands.tabs.aircraft'),
              content: (
                <div className="pt-4">
                  <AircraftSizesTab search={search} editable={overview.canEditSizes} />
                </div>
              ),
            },
          }}
        />
      ) : (
        list
      )}
    </PageShell>
  );
}

function StandsTab({ overview, search }: { overview: StandsOverviewDto; search: StandsSearch }) {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();

  const onSearchChange = (patch: Partial<StandsSearch>) =>
    void navigate({
      search: ((previous: StandsSearch) => ({ ...previous, ...patch })) as never,
      to: '.',
    });

  // Nothing chosen from the filter is lost on the way: the pages about one airport open on it.
  const tools = overview.canEdit ? (
    <div className="flex flex-wrap items-center gap-2">
      {overview.hasSource ? (
        <Button asChild>
          <RouterAnchor href={about(`${STANDS}/source`, search.airport)}>
            <RefreshCw aria-hidden className="mr-2 size-4" />
            {t('events:stands.source.open')}
          </RouterAnchor>
        </Button>
      ) : null}
      <Button asChild variant="outline">
        <RouterAnchor href={about(`${STANDS}/table`, search.airport)}>
          <Table aria-hidden className="mr-2 size-4" />
          {t('events:stands.table.open')}
        </RouterAnchor>
      </Button>
      <Button asChild variant="outline">
        <RouterAnchor href={about(`${STANDS}/new`, search.airport)}>
          <Plus aria-hidden className="mr-2 size-4" />
          {t('events:stands.create')}
        </RouterAnchor>
      </Button>
    </div>
  ) : null;

  const airports = overview.airports.map((airport) => ({
    value: airport.icao,
    label: t(
      airport.withoutSize === 0
        ? 'events:stands.filters.airportOption'
        : 'events:stands.filters.airportOptionNoSize',
      {
        icao: airport.icao,
        name: airport.name ?? '',
        stands: airport.stands,
        withoutSize: airport.withoutSize,
      },
    ),
  }));
  // An airport of the address with no stands yet is still the one chosen.
  if (search.airport !== undefined && !airports.some((airport) => airport.value === search.airport)) {
    airports.push({ value: search.airport, label: search.airport });
  }

  const narrowed = search.airport !== undefined || search.size !== undefined;

  return (
    <div className="flex flex-col gap-4">
      {tools}
      <DataList
        columns={search.airport === undefined ? columnsOfEveryAirport : columns}
        query={standsQuery(search)}
        labels="events:stands"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={search}
        onSearchChange={onSearchChange}
        toolbar={
          <>
            <ListFilter
              id="stands-airport"
              label={t('events:stands.filters.airport')}
              none={t('events:stands.filters.anyAirport')}
              value={search.airport}
              onChange={(airport) => onSearchChange({ airport, page: 1 })}
              items={airports}
              className="min-w-64"
            />
            <ListFilter
              id="stands-size"
              label={t('events:stands.filters.size')}
              none={t('events:stands.filters.anySize')}
              value={search.size}
              onChange={(size) => onSearchChange({ size: size as StandsSearch['size'], page: 1 })}
              items={[
                { value: NO_SIZE, label: t('events:stands.filters.noSize') },
                ...STAND_SIZES.map((size) => ({
                  value: size,
                  label: t(`events:stands.options.size.${size}`),
                })),
              ]}
            />
          </>
        }
        emptyDescription={t(
          narrowed
            ? 'events:stands.emptyHere'
            : overview.hasSource
              ? 'events:stands.empty'
              : 'events:stands.emptyNoSource',
        )}
        actions={(row) => (
          <Button asChild variant="ghost" size="sm">
            <RouterAnchor href={`${STANDS}/${row.id}`}>
              {t(row.editable ? 'common.edit' : 'events:stands.view')}
            </RouterAnchor>
          </Button>
        )}
      />
    </div>
  );
}

/**
 * One stand: the generated form, «delete» for one that exists, and back to the list of its airport. A new one names its airport first, and
 * the page says at once when its stands are not the reader's to write.
 */
export function StandForm() {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  // The routes of a module are registered from its manifest, so their parameters are not in the router's typed tree.
  const params: Readonly<Record<string, string | undefined>> = useParams({ strict: false });
  const id = (params.id ?? 'new') === 'new' ? null : Number(params.id);

  const asked = useAskedAirport();
  const stand = useQuery({ ...standQuery(id ?? 0), enabled: id !== null }).data ?? null;
  const { chosen, settled, onWritten, suggestions, onSuggestSearch, suggestSearching } =
    useAirportField(asked);
  // Whole codes the server offered, and nothing while somebody is typing one.
  const known = id === null && settled ? chosen : '';
  const airport = useQuery({ ...standAirportQuery(known), enabled: known !== '' }).data;
  const save = useSaveStand(id);
  const remove = useDeleteStand();

  if (id !== null && stand === null) {
    return null;
  }

  const back = about(STANDS, stand?.airportIcao ?? asked);
  const title = stand === null ? t('events:stands.create') : `${stand.airportIcao} ${stand.name}`;
  // Of a new one, once its airport is known: before, nobody can say.
  const editable = stand === null ? airport?.canAdd !== false : stand.editable;
  const refusal = describeProblem(remove.error, t, i18n.language);

  return (
    <PageShell
      title={title}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:stands.title'), to: back },
        { label: title },
      ]}
      actions={
        stand === null || !stand.editable ? undefined : (
          <ConfirmDialog
            triggerText={t('common.delete')}
            title={t('events:stands.delete.title')}
            description={t(
              stand.origin === 'Source'
                ? 'events:stands.delete.fromSource'
                : 'events:stands.delete.description',
            )}
            confirmText={t('common.delete')}
            disabled={remove.isPending}
            onConfirm={() => remove.mutate(stand.id, { onSuccess: () => void navigate({ href: back }) })}
          />
        )
      }
    >
      <div className="flex flex-col gap-6">
        {refusal === null ? null : <Notice tone="error" title={refusal} />}
        {stand === null || stand.origin === 'ByHand' ? null : (
          <Notice
            tone={stand.origin === 'Source' ? 'info' : 'warning'}
            title={t(stand.origin === 'Source' ? 'events:stands.fromSource' : 'events:stands.goneFromSource')}
          />
        )}
        {airport === undefined || known === '' ? null : (
          <StandAirportHead airport={airport} allowed={airport.canAdd} />
        )}
        <SchemaForm
          schema={standSchema(suggestions, {
            isNew: stand === null,
            fromSource: stand !== null && stand.origin !== 'ByHand',
          })}
          defaults={stand === null ? emptyStand(asked) : standToFormValues(stand)}
          locales={[]}
          labels="events:stands"
          onSuggestSearch={onSuggestSearch}
          suggestSearching={suggestSearching}
          {...(stand === null
            ? { onChange: (values: { airportIcao: string }) => onWritten(values.airportIcao) }
            : {})}
          division={{
            defaultLocale: bootstrap.division.defaultLocale,
            timezone: bootstrap.division.timezone,
          }}
          onSubmit={
            editable
              ? async (values) => {
                  const saved = await save.mutateAsync(values);
                  void navigate({ href: about(STANDS, saved.airportIcao) });
                }
              : undefined
          }
          submitLabel={t('common.save')}
          secondaryAction={
            <Button asChild variant="ghost">
              <RouterAnchor href={back}>{t('common.cancel')}</RouterAnchor>
            </Button>
          }
        />
      </div>
    </PageShell>
  );
}
