import { Button, H2, Label, Select } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams, useRouteContext, useSearch } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { describeProblem } from '../../../shared/forms';
import { useLocalized } from '../../../shared/i18n/useLocalized';
import { useMoment } from '../../../shared/i18n/useMoment';
import {
  DataList,
  ListFilter,
  col,
  listSearchSchema,
  type ColumnSpec,
  type ListSearch,
} from '../../../shared/list';
import { Notice, PageShell } from '../../../shared/ui';
import {
  closuresQuery,
  gateEventQuery,
  gateEventsQuery,
  gateFlightsQuery,
  type ClosureRow,
  type GateAirportDto,
  type GateEventDto,
  type GateFlightRow,
} from '../api';
import { GATE_VIEWS, gatesSearchSchema, type GatesSearch } from '../schemas';

import { isClosed } from './atcPaths';
import { AirportStands, FLIGHTS } from './airportStands';
import { GatesRefused } from './gateForms';
import { GATES_SECTION, closureHref, gateHref, gatesHome, unanswered, type GatesNarrowed } from './gatePaths';
import { GateProposal } from './gateProposal';
import { closureHours, gateLines } from './gateWords';

/**
 * The gates of the events in the staff's back office (design of phase 8, §6; 8.4): the flights of one airport of an event by the hour, each
 * with its gate and what is wrong with it, and the stands closed for the evening. Above them the same airport as a board (8.5, `AirportStands`).
 *
 * Who assigns the gates does not always read the event — the staff of a FIR — so they reach it from the section «Events gates», as they
 * reach its ATC; whoever reads the event has the same panel in a tab of its page. Which airports a reader sees, and writes, is the server's
 * to say. A warning refuses nothing: the staff may know something the hub does not.
 */

const eventColumns: readonly ColumnSpec<GateEventDto>[] = [
  col.localized('title'),
  col.badge('state', 'events:events'),
  col.date('startsAtUtc'),
  col.number('flights'),
  col.number('withoutGate'),
  col.number('withWarnings'),
];

/** «Events gates» (§6): the events with slots still to end, the soonest first, each opened on its gates. */
export function GateEventsPage() {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const [search, setSearch] = useState<ListSearch>(() => listSearchSchema.parse({}));

  return (
    <PageShell
      title={t('events:gates.title')}
      description={t('events:gates.description')}
      breadcrumb={[{ label: t('events:nav.section') }, { label: t('events:gates.title') }]}
    >
      <DataList
        columns={eventColumns}
        query={gateEventsQuery(search)}
        labels="events:gates.events"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={search}
        onSearchChange={(patch) => setSearch((current) => ({ ...current, ...patch }))}
        emptyDescription={t('events:gates.empty')}
        actions={(row) => (
          <Button asChild variant="ghost" size="sm">
            <RouterAnchor href={gatesHome(bootstrap, row.id, row.airports[0]?.icao ?? '')}>
              {t('events:gates.open')}
            </RouterAnchor>
          </Button>
        )}
      />
    </PageShell>
  );
}

/** The gates of one event on a page of their own, for whoever does not read the event. */
export function GateEventPage() {
  const { t } = useTranslation();
  const read = useLocalized();
  const id = Number(useParams({ strict: false }).id);
  const search = gatesSearchSchema.parse(useSearch({ strict: false }));
  const { data: event, error } = unanswered(useQuery(gateEventQuery(id)));

  if (error !== null) {
    return <GatesRefused error={error} back={GATES_SECTION} />;
  }

  if (event === undefined) {
    return null;
  }

  const title = read(event.title) || event.slug;

  return (
    <PageShell
      title={title}
      note={t(`events:events.options.state.${event.state}`)}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:gates.title'), to: GATES_SECTION },
        { label: title },
      ]}
    >
      <GatesPanel eventId={id} search={search} />
    </PageShell>
  );
}

/** Time, flight, gate — with a sign when something is wrong with it — come first: on a phone they are what shows before the table scrolls. */
const flightColumns: readonly ColumnSpec<GateFlightRow>[] = [
  col.text('at'),
  col.text('flight'),
  col.text('place'),
  col.list('alerts'),
  col.badge('origin', 'events:gates.flights'),
  col.text('movement'),
  col.text('aircraft'),
  col.badge('pilot', 'events:gates.flights'),
  col.text('stays'),
];

/**
 * The gates of an event at one of its airports, chosen above and kept in the address with the filter: how many flights there are, how many
 * have no gate and how many a warning; the flights; and the stands closed for the event.
 */
export function GatesPanel({ eventId, search }: { eventId: number; search: GatesSearch }) {
  const { t, i18n } = useTranslation();
  const moment = useMoment();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  const { data: event, error } = unanswered(useQuery(gateEventQuery(eventId)));
  const refusal = describeProblem(error, t, i18n.language);

  if (refusal !== null) {
    return <Notice tone="warning" title={refusal} />;
  }

  if (event === undefined) {
    return null;
  }

  const airport = event.airports.find((candidate) => candidate.icao === search.airport) ?? event.airports[0];
  if (airport === undefined) {
    // An event with no airport yet, or with none of the reader's FIR.
    return <Notice tone="info" title={t('events:gates.noAirport')} />;
  }

  const onSearchChange = (patch: Partial<GatesSearch>) =>
    void navigate({
      search: ((previous: Record<string, unknown>) => ({ ...previous, ...patch })) as never,
      to: '.',
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex min-w-64 flex-col gap-1">
          <Label htmlFor="gates-airport">{t('events:gates.airport')}</Label>
          <Select
            id="gates-airport"
            value={airport.icao}
            onValueChange={(icao) => onSearchChange({ airport: icao })}
            items={event.airports.map(({ icao, name }) => ({
              value: icao,
              label: name === null ? icao : `${icao} — ${name}`,
            }))}
          />
        </div>
      </div>
      <AirportNotices event={event} airport={airport} />
      <GateProposal key={airport.icao} eventId={eventId} airport={airport} narrowed={search} />
      <AirportStands event={event} airport={airport} search={search} onSearchChange={onSearchChange} />
      <H2 id={FLIGHTS} tabIndex={-1}>
        {t('events:gates.flights.title')}
      </H2>
      <ListFilter
        id="gates-show"
        label={t('events:gates.show.label')}
        none={t('events:gates.show.all', { count: airport.flights })}
        value={search.show}
        onChange={(show) => onSearchChange({ show: show as GatesSearch['show'] })}
        items={GATE_VIEWS.map((view) => ({
          value: view,
          label: t(`events:gates.show.${view}`, {
            count: view === 'withoutGate' ? airport.withoutGate : airport.withWarnings,
          }),
        }))}
        className="max-w-xs"
      />
      <DataList
        columns={flightColumns}
        query={gateFlightsQuery(eventId, airport.icao, search.show, (flight) =>
          gateLines(flight, t, moment, event.startsAtUtc),
        )}
        labels="events:gates.flights"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={ALL_IN_ONE}
        onSearchChange={() => undefined}
        paged={false}
        emptyDescription={t(
          search.show === undefined ? 'events:gates.flights.empty' : 'events:gates.flights.emptyHere',
        )}
        actions={(row) => (
          <Button asChild variant="ghost" size="sm">
            <RouterAnchor href={gateHref(eventId, row.slotId, airport.icao, search)}>
              {t(
                !row.editable
                  ? 'events:gates.flights.view'
                  : row.gate === null
                    ? 'events:gates.flights.assign'
                    : 'events:gates.flights.change',
              )}
            </RouterAnchor>
          </Button>
        )}
      />
      <Closures event={event} airport={airport} narrowed={search} />
    </div>
  );
}

/** The flights of an airport are one page, in the order of the hours. */
const ALL_IN_ONE = listSearchSchema.parse({});

/** Why nothing is written here, and what the hub cannot check: each once, and not on every flight. */
function AirportNotices({ event, airport }: { event: GateEventDto; airport: GateAirportDto }) {
  const { t } = useTranslation();
  const { icao, fir } = airport;

  return (
    <>
      {isClosed(event) ? (
        <Notice tone="info" title={t('events:gates.closedEvent')} />
      ) : airport.canEdit ? null : (
        <Notice
          tone="info"
          title={fir === null ? t('events:gates.noFir', { icao }) : t('events:gates.readOnly', { icao, fir })}
        />
      )}
      {airport.stands > 0 ? null : <Notice tone="warning" title={t('events:gates.noStands', { icao })} />}
    </>
  );
}

const closureColumns: readonly ColumnSpec<ClosureRow>[] = [
  col.text('stand'),
  col.text('hours'),
  col.text('note'),
];

/** The stands closed for this event at the airport: of the evening, and not for good. */
function Closures({
  event,
  airport,
  narrowed,
}: {
  event: GateEventDto;
  airport: GateAirportDto;
  narrowed: GatesNarrowed;
}) {
  const { t, i18n } = useTranslation();
  const moment = useMoment();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const [search, setSearch] = useState<ListSearch>(() => listSearchSchema.parse({}));
  // A closure is of a stand of the airport: with none, there is nothing to close.
  const create =
    airport.canEdit && airport.stands > 0 ? (
      <Button asChild variant="outline">
        <RouterAnchor href={closureHref(event.id, 'new', airport.icao, narrowed)}>
          <Plus aria-hidden className="mr-2 size-4" />
          {t('events:gates.closures.create')}
        </RouterAnchor>
      </Button>
    ) : null;

  return (
    <section className="flex flex-col gap-4" aria-label={t('events:gates.closures.title')}>
      <H2>{t('events:gates.closures.title')}</H2>
      <DataList
        columns={closureColumns}
        query={closuresQuery(event.id, airport.icao, search, i18n.language, (closure) =>
          closureHours(closure, t, moment),
        )}
        labels="events:gates.closures"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={search}
        onSearchChange={(patch) => setSearch((current) => ({ ...current, ...patch }))}
        emptyDescription={t('events:gates.closures.empty')}
        {...(create === null ? {} : { toolbar: create })}
        actions={(row) => (
          <Button asChild variant="ghost" size="sm">
            <RouterAnchor href={closureHref(event.id, row.id, airport.icao, narrowed)}>
              {t(row.editable ? 'common.edit' : 'events:gates.flights.view')}
            </RouterAnchor>
          </Button>
        )}
      />
    </section>
  );
}
