import { Button, Input, Subtle } from '@ivao/atmosphere-react';
import { useRouteContext } from '@tanstack/react-router';
import { Download } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { SHEET_FILE_TYPES } from '../../../shared/files/sheet';
import { SchemaForm, describeProblem } from '../../../shared/forms';
import { Notice, PageShell } from '../../../shared/ui';
import { useLoadStands, useReadStandTable, type StandAirportDto } from '../api';
import { STAND_COLUMNS, standLoadSchema, type StandLoadFormValues } from '../schemas';

import { SheetProblems } from './SheetProblems';
import { loadProblems } from './slotList';
import { StandAirportChoice, StandAirportHead } from './standAirport';
import { STANDS, about, useStandAirport } from './standPaths';
import { saveFile, sheetOf, textOfFile } from './standSheet';

/**
 * Many stands at once (design of phase 8, §2.4, 8.3): download the table of an airport, correct it in a spreadsheet, paste it back. All or
 * nothing, every refusal on its row and column, the way of the slots' sheet; a stand the table does not have stays as it is.
 */
export function StandTablePage() {
  const { t } = useTranslation();
  const { icao, airport } = useStandAirport();
  const title = t('events:stands.table.title');

  return (
    <PageShell
      title={title}
      description={t('events:stands.table.description')}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:stands.title'), to: about(STANDS, icao) },
        { label: title },
      ]}
    >
      <div className="flex flex-col gap-6">
        <StandAirportChoice icao={icao} />
        {airport === undefined ? null : <StandAirportHead airport={airport} />}
        {airport === undefined || !airport.canEdit ? null : (
          // What was pasted for one airport is not pasted on another.
          <StandTable key={airport.icao} airport={airport} />
        )}
      </div>
    </PageShell>
  );
}

function StandTable({ airport }: { airport: StandAirportDto }) {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const fileId = useId();
  const read = useReadStandTable(airport.icao);
  const load = useLoadStands(airport.icao);
  const [unreadable, setUnreadable] = useState(false);
  const [drawn, setDrawn] = useState<{ key: number; values: StandLoadFormValues }>(() => ({
    key: 0,
    values: { text: '', addNew: false },
  }));
  // What the form holds now, so that a file read keeps the choice made.
  const written = useRef<StandLoadFormValues>(drawn.values);

  const problems = loadProblems(load.error);
  // Anything else — a 403, a 409 — is one sentence.
  const refusal = describeProblem(read.error ?? (problems === null ? load.error : null), t, i18n.language);

  const download = async () => {
    const table = await read.mutateAsync();
    saveFile(`stands-${airport.icao}.xlsx`, await sheetOf(table.columns, table.rows));
  };

  const chooseFile = async (file: File | undefined) => {
    if (file === undefined) {
      return;
    }

    const text = await textOfFile(file);
    setUnreadable(text === null);
    if (text !== null) {
      written.current = { ...written.current, text };
      setDrawn((current) => ({ key: current.key + 1, values: written.current }));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-2">
        <Button
          variant="outline"
          isLoading={read.isPending}
          onClick={() => {
            // A refusal is said above, by the mutation.
            download().catch(() => undefined);
          }}
        >
          <Download aria-hidden className="mr-2 size-4" />
          {t('events:stands.table.download')}
        </Button>
        <Subtle className="text-sm">{t('events:stands.table.downloadHint')}</Subtle>
      </div>

      <div className="flex flex-col gap-2">
        <Subtle className="text-sm">{t('events:stands.table.help')}</Subtle>
        <code className="bg-muted overflow-x-auto rounded px-2 py-1 text-xs whitespace-nowrap">
          {STAND_COLUMNS.join('\t')}
        </code>
        <ul className="text-muted-foreground list-disc pl-5 text-sm">
          {['size', 'use', 'lists', 'closed', 'position'].map((cell) => (
            <li key={cell}>{t(`events:stands.table.cells.${cell}`)}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={fileId} className="text-sm">
          {t('events:stands.table.file')}
        </label>
        <Input
          id={fileId}
          type="file"
          accept={SHEET_FILE_TYPES}
          className="w-full max-w-md"
          disabled={load.isPending}
          onChange={(change) => void chooseFile(change.target.files?.[0])}
        />
      </div>

      {unreadable ? <Notice tone="error" title={t('events:stands.table.unreadable')} /> : null}
      {refusal === null ? null : <Notice tone="error" title={refusal} />}
      {problems === null ? null : <SheetProblems errors={problems} columns={STAND_COLUMNS} />}
      {load.isSuccess ? (
        <Notice
          tone="success"
          title={t('events:stands.table.done', {
            added: load.data.added,
            changed: load.data.changed,
            unchanged: load.data.unchanged,
          })}
        />
      ) : null}

      <SchemaForm
        key={drawn.key}
        schema={standLoadSchema}
        defaults={drawn.values}
        locales={bootstrap.division.locales}
        labels="events:stands.table"
        onChange={(values) => {
          written.current = values;
        }}
        onSubmit={async (values) => {
          try {
            await load.mutateAsync(values);
          } catch {
            // The refusals are listed above the form, row by row: none is about a field of it.
          }
        }}
        submitLabel={t('events:stands.table.submit')}
        secondaryAction={
          <Button asChild variant="ghost">
            <RouterAnchor href={about(STANDS, airport.icao)}>{t('events:stands.table.toList')}</RouterAnchor>
          </Button>
        }
      />
    </div>
  );
}
