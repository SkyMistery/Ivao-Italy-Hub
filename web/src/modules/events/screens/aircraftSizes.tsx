import { Button, Subtle } from '@ivao/atmosphere-react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useNavigate, useParams, useRouteContext } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { SchemaForm, describeProblem, type Suggestion } from '../../../shared/forms';
import { DataList, col, type ColumnSpec } from '../../../shared/list';
import { ConfirmDialog, Notice, PageShell } from '../../../shared/ui';
import {
  aircraftSizeQuery,
  aircraftSizesQuery,
  aircraftTypeSuggestionsQuery,
  standsOverviewQuery,
  useDeleteAircraftSize,
  useSaveAircraftSize,
  type AircraftSizeDto,
} from '../api';
import { aircraftSizeSchema, emptyAircraftSize, type StandsSearch } from '../schemas';

import { STANDS } from './standPaths';

/**
 * The sizes of the aircraft (design of phase 8, §2.4, 8.3), the second tab of the stands: the hub does not know a wingspan, so it estimates
 * the size from the wake category, and this short list corrects the types where the estimate is wrong. The list says both, and the text
 * above it says that everything not in it is an estimate.
 */

const SIZES = `${STANDS}?tab=aircraft`;

const columns: readonly ColumnSpec<AircraftSizeDto>[] = [
  col.text('aircraftIcao', { sortable: true }),
  col.text('size', { sortable: true }),
  col.text('estimate'),
];

export function AircraftSizesTab({ search, editable }: { search: StandsSearch; editable: boolean }) {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();

  const create = editable ? (
    <Button asChild>
      <RouterAnchor href={`${STANDS}/aircraft/new`}>
        <Plus aria-hidden className="mr-2 size-4" />
        {t('events:aircraftSizes.create')}
      </RouterAnchor>
    </Button>
  ) : null;

  return (
    <div className="flex flex-col gap-4">
      <Subtle className="text-sm">{t('events:aircraftSizes.estimated')}</Subtle>
      <DataList
        columns={columns}
        query={aircraftSizesQuery(search)}
        labels="events:aircraftSizes"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={search}
        onSearchChange={(patch) =>
          void navigate({
            search: ((previous: StandsSearch) => ({ ...previous, ...patch })) as never,
            to: '.',
          })
        }
        {...(create === null ? {} : { toolbar: create })}
        emptyDescription={t('events:aircraftSizes.empty')}
        actions={(row) =>
          editable ? (
            <Button asChild variant="ghost" size="sm">
              <RouterAnchor href={`${STANDS}/aircraft/${row.id}`}>{t('common.edit')}</RouterAnchor>
            </Button>
          ) : null
        }
      />
    </div>
  );
}

/** The size of one type: the type among the ones the hub knows, and its letter. */
export function AircraftSizeForm() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  // The routes of a module are registered from its manifest, so their parameters are not in the router's typed tree.
  const params: Readonly<Record<string, string | undefined>> = useParams({ strict: false });
  const id = (params.id ?? 'new') === 'new' ? null : Number(params.id);

  const overview = useQuery(standsOverviewQuery()).data;
  const size = useQuery({ ...aircraftSizeQuery(id ?? 0), enabled: id !== null }).data ?? null;
  const [typed, setTyped] = useState('');
  const types = useQuery({ ...aircraftTypeSuggestionsQuery(typed), placeholderData: keepPreviousData });
  const save = useSaveAircraftSize(id);
  const remove = useDeleteAircraftSize();

  if (overview === undefined || (id !== null && size === null)) {
    return null;
  }

  const back = () => void navigate({ href: SIZES });
  const title = size === null ? t('events:aircraftSizes.create') : size.aircraftIcao;
  const refusal = describeProblem(remove.error, t, i18n.language);
  const offered = (types.data ?? []).map((type): Suggestion => ({
    value: type.icaoCode,
    label: `${type.icaoCode} — ${[type.manufacturer, type.model].filter(Boolean).join(' ')}`,
  }));
  // The type being corrected is offered too, or a closed field would put back the value it opened with.
  const suggestions =
    size === null || offered.some((type) => type.value === size.aircraftIcao)
      ? offered
      : [{ value: size.aircraftIcao, label: size.aircraftIcao }, ...offered];

  return (
    <PageShell
      title={title}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:stands.title'), to: STANDS },
        { label: t('events:stands.tabs.aircraft'), to: SIZES },
        { label: title },
      ]}
      actions={
        size === null || !overview.canEditSizes ? undefined : (
          <ConfirmDialog
            triggerText={t('common.delete')}
            title={t('events:aircraftSizes.delete.title')}
            description={t('events:aircraftSizes.delete.description')}
            confirmText={t('common.delete')}
            disabled={remove.isPending}
            onConfirm={() => remove.mutate(size.id, { onSuccess: back })}
          />
        )
      }
    >
      <div className="flex flex-col gap-6">
        {refusal === null ? null : <Notice tone="error" title={refusal} />}
        {size?.estimate == null ? null : (
          <Subtle className="text-sm">{t('events:aircraftSizes.wouldBe', { size: size.estimate })}</Subtle>
        )}
        <SchemaForm
          schema={aircraftSizeSchema(suggestions)}
          defaults={
            size === null
              ? emptyAircraftSize()
              : {
                  aircraftIcao: size.aircraftIcao,
                  rowVersion: size.rowVersion,
                  ...(size.size === null ? {} : { size: size.size }),
                }
          }
          locales={[]}
          labels="events:aircraftSizes"
          onSuggestSearch={(_field, text) => setTyped(text)}
          suggestSearching={types.isFetching}
          onSubmit={
            overview.canEditSizes
              ? async (values) => {
                  await save.mutateAsync(values);
                  back();
                }
              : undefined
          }
          submitLabel={t('common.save')}
          secondaryAction={
            <Button asChild variant="ghost">
              <RouterAnchor href={SIZES}>{t('common.cancel')}</RouterAnchor>
            </Button>
          }
        />
      </div>
    </PageShell>
  );
}
