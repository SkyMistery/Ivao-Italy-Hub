import { Button, H4, Subtle } from '@ivao/atmosphere-react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { ApiError } from '../../../shared/api/problem';
import { describeProblem } from '../../../shared/forms';
import { Notice, PageShell } from '../../../shared/ui';
import { useConfirmStandSource, useReadStandSource, type StandAirportDto, type StandUpdateDto } from '../api';

import { StandAirportChoice, StandAirportHead } from './standAirport';
import { STANDS, about, useStandAirport } from './standPaths';

/**
 * «Update from the source» (design of phase 8, §2.3, 8.3): the airport, then what would change — read when somebody asks, since it calls
 * the source —, then the confirmation. It writes the positions and the marks of the source and nothing the staff wrote, and the page says
 * so before it is pressed. Each way of having nothing to write has its own words.
 */
export function StandSourcePage() {
  const { t } = useTranslation();
  const { icao, airport } = useStandAirport();
  const title = t('events:stands.source.title');

  return (
    <PageShell
      title={title}
      description={t('events:stands.source.description')}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:stands.title'), to: about(STANDS, icao) },
        { label: title },
      ]}
    >
      <div className="flex flex-col gap-6">
        <StandAirportChoice icao={icao} />
        {airport === undefined ? null : <StandAirportHead airport={airport} />}
        {airport === undefined || !airport.canEdit ? null : !airport.hasSource ? (
          <Notice tone="info" title={t('events:stands.source.outcomes.NoSource')} />
        ) : (
          // One airport, one update: another airport starts again from the button.
          <StandSource key={airport.icao} airport={airport} />
        )}
      </div>
    </PageShell>
  );
}

function StandSource({ airport }: { airport: StandAirportDto }) {
  const { t, i18n } = useTranslation();
  const read = useReadStandSource(airport.icao);
  const confirm = useConfirmStandSource(airport.icao);
  const update = read.data;
  // Somebody, or the source, changed something between the two: nothing was written, and the update is to be read again.
  const changed = confirm.error instanceof ApiError && confirm.error.status === 409;
  const refusal = describeProblem(read.error ?? (changed ? null : confirm.error), t, i18n.language);

  const ask = () => {
    confirm.reset();
    read.mutate();
  };

  if (confirm.isSuccess) {
    return (
      <div className="flex flex-col items-start gap-4">
        <Notice
          tone="success"
          title={t('events:stands.source.done', { icao: airport.icao })}
          description={t('events:stands.source.doneNext')}
        />
        <Button asChild>
          <RouterAnchor href={about(STANDS, airport.icao)}>{t('events:stands.source.toList')}</RouterAnchor>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-6">
      {refusal === null ? null : <Notice tone="error" title={refusal} />}
      {changed ? <Notice tone="warning" title={t('events:stands.source.changed')} /> : null}
      {update === undefined || changed ? null : <StandUpdate update={update} />}
      <div className="flex flex-wrap items-center gap-3">
        {update === undefined || update.fingerprint === null || changed ? null : (
          <Button
            isLoading={confirm.isPending}
            onClick={() => {
              if (update.fingerprint !== null) {
                confirm.mutate(update.fingerprint);
              }
            }}
          >
            {t('events:stands.source.confirm')}
          </Button>
        )}
        <Button
          variant={update === undefined || changed ? 'primary' : 'ghost'}
          isLoading={read.isPending}
          onClick={ask}
        >
          {t(update === undefined ? 'events:stands.source.read' : 'events:stands.source.readAgain')}
        </Button>
      </div>
    </div>
  );
}

/** What the update would change, group by group, and the lines left out with their reason. */
export function StandUpdate({ update }: { update: StandUpdateDto }) {
  const { t } = useTranslation();

  if (update.outcome !== 'Read') {
    return (
      <Notice
        tone={update.outcome === 'NotReachable' || update.outcome === 'TooLarge' ? 'warning' : 'info'}
        title={t(`events:stands.source.outcomes.${update.outcome}`)}
      />
    );
  }

  const groups = [
    { key: 'added', names: update.added },
    { key: 'recognised', names: update.recognised },
    { key: 'returned', names: update.returned },
    {
      key: 'moved',
      names: update.moved.map(({ name, metres }) =>
        metres === null ? name : t('events:stands.source.movedBy', { name, metres }),
      ),
    },
    { key: 'gone', names: update.gone },
  ].filter((group) => group.names.length > 0);

  return (
    <div className="flex w-full flex-col gap-6">
      {update.fingerprint === null ? (
        <Notice
          tone={update.unchanged === 0 ? 'warning' : 'success'}
          title={t(
            update.unchanged === 0 ? 'events:stands.source.nothingUsable' : 'events:stands.source.upToDate',
          )}
        />
      ) : (
        <Notice tone="info" title={t('events:stands.source.keeps')} />
      )}
      {groups.map(({ key, names }) => (
        <section key={key} className="flex flex-col gap-1">
          <H4>{t(`events:stands.source.groups.${key}`, { count: names.length })}</H4>
          <Subtle className="text-sm">{t(`events:stands.source.groups.${key}Hint`)}</Subtle>
          <p className="text-sm break-words tabular-nums">{names.join(' · ')}</p>
        </section>
      ))}
      <Subtle className="text-sm">
        {[
          t('events:stands.source.unchanged', { count: update.unchanged }),
          ...(update.alreadyGone === 0
            ? []
            : [t('events:stands.source.alreadyGone', { count: update.alreadyGone })]),
          ...(update.firChanged === 0
            ? []
            : [t('events:stands.source.firChanged', { count: update.firChanged })]),
        ].join(' ')}
      </Subtle>
      {update.leftOut.length === 0 ? null : (
        <section className="flex flex-col gap-1">
          <H4>{t('events:stands.source.leftOut', { count: update.leftOut.length })}</H4>
          <Subtle className="text-sm">{t('events:stands.source.leftOutHint')}</Subtle>
          <ul className="list-disc pl-5 text-sm">
            {update.leftOut.map((line, index) => (
              <li key={index} className="break-words">
                {line.line === null ? null : `${t('events:stands.source.line', { line: line.line })} `}
                <code className="bg-muted rounded px-1">{line.text}</code>{' '}
                {t(`events:stands.source.reasons.${line.reason}`)}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
