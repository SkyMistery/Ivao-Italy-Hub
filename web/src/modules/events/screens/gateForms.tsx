import { Button } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams, useRouteContext, useSearch } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { ApiError } from '../../../shared/api/problem';
import { SchemaForm, describeProblem } from '../../../shared/forms';
import { useLocalized } from '../../../shared/i18n/useLocalized';
import { useMoment } from '../../../shared/i18n/useMoment';
import { ConfirmDialog, Notice, PageShell } from '../../../shared/ui';
import {
  closureQuery,
  closureToFormValues,
  gateEventQuery,
  gateFlightQuery,
  gateStandsQuery,
  gateToFormValues,
  useDeleteClosure,
  useDeleteGate,
  useSaveClosure,
  useSaveGate,
  type GateChoiceDto,
  type GateEventDto,
} from '../api';
import {
  closureSchema,
  emptyClosure,
  gateSchema,
  gatesSearchSchema,
  type ClosureFormValues,
  type GateFormValues,
} from '../schemas';

import { isClosed } from './atcPaths';
import { GATES_SECTION, gatesHome, unanswered, type GatesNarrowed } from './gatePaths';
import { gateLines, offerText } from './gateWords';

/** The event and the airport in the address of a form of the gates. */
function useAsked() {
  // The routes of a module are registered from its manifest, so their parameters are not in the router's typed tree.
  const params: Readonly<Record<string, string | undefined>> = useParams({ strict: false });
  const { airport, ...narrowed } = gatesSearchSchema.parse(useSearch({ strict: false }));

  return { params, eventId: Number(params.id), airport: airport?.trim().toUpperCase() ?? '', narrowed };
}

/** The event a form of the gates is about, the way back to its airport, and what the server said when it is not the reader's to read. */
function useGatesOf(eventId: number, airport: string, narrowed: GatesNarrowed) {
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const { data: event, error } = unanswered(useQuery(gateEventQuery(eventId)));

  return {
    event,
    error,
    back: gatesHome(bootstrap, eventId, airport, narrowed),
    division: { defaultLocale: bootstrap.division.defaultLocale, timezone: bootstrap.division.timezone },
  };
}

/** Why a page of the gates has nothing to show: not the reader's to read, or not there any more; never a blank page. */
export function GatesRefused({ error, gone, back }: { error: unknown; gone?: string; back: string }) {
  const { t, i18n } = useTranslation();
  const missing = gone !== undefined && error instanceof ApiError && error.status === 404;

  return (
    <PageShell
      title={t('events:gates.title')}
      breadcrumb={[{ label: t('events:nav.section') }, { label: t('events:gates.title'), to: GATES_SECTION }]}
    >
      <div className="flex max-w-3xl flex-col items-start gap-6">
        <Notice
          tone="warning"
          className="w-full"
          title={missing ? gone : (describeProblem(error, t, i18n.language) ?? t('events:gates.noAirport'))}
        />
        <Button asChild variant="outline">
          <RouterAnchor href={back}>{t('events:gates.form.back')}</RouterAnchor>
        </Button>
      </div>
    </PageShell>
  );
}

function GatePage({
  event,
  airport,
  back,
  title,
  actions,
  children,
}: {
  event: GateEventDto;
  airport: string;
  back: string;
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const read = useLocalized();

  return (
    <PageShell
      title={title}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:gates.title'), to: GATES_SECTION },
        { label: `${read(event.title) || event.slug} · ${airport}`, to: back },
        { label: title },
      ]}
      actions={actions}
    >
      <div className="flex max-w-3xl flex-col gap-6">
        {isClosed(event) ? <Notice tone="info" title={t('events:gates.closedEvent')} /> : null}
        {children}
      </div>
    </PageShell>
  );
}

/**
 * The gate of a flight at an airport of its event: what the flight is, what is wrong with the gate it has, and the generated form, which
 * offers every stand of the airport — the ones with nothing wrong first, the others with what would be — and takes a name of its own too.
 */
export function GateForm() {
  const { t } = useTranslation();
  const { params, eventId, airport, narrowed } = useAsked();
  const { event, error: refused, back, division } = useGatesOf(eventId, airport, narrowed);
  const slotId = Number(params.slotId);
  const { data: choice, error } = unanswered(useQuery(gateFlightQuery(eventId, airport, slotId)));

  if (refused !== null) {
    return <GatesRefused error={refused} back={GATES_SECTION} />;
  }

  if (error !== null) {
    // A flight that no longer calls here, a private one whose pilot withdrew since the list was read, or an airport of another FIR.
    return <GatesRefused error={error} gone={t('events:gates.form.gone')} back={back} />;
  }

  return event === undefined || choice === undefined ? null : (
    <GateOfFlight event={event} airport={airport} back={back} division={division} choice={choice} />
  );
}

function GateOfFlight({
  event,
  airport,
  back,
  division,
  choice,
}: {
  event: GateEventDto;
  airport: string;
  back: string;
  division: { defaultLocale: string; timezone: string };
  choice: GateChoiceDto;
}) {
  const { t, i18n } = useTranslation();
  const moment = useMoment();
  const navigate = useNavigate();
  const { flight, offers } = choice;
  const save = useSaveGate(flight.assignmentId);
  const remove = useDeleteGate();

  const words = gateLines(flight, t, moment, event.startsAtUtc);
  const title = t('events:gates.form.titleOf', { flight: words.flight, icao: airport });
  const refusal = describeProblem(remove.error, t, i18n.language);

  return (
    <GatePage
      event={event}
      airport={airport}
      back={back}
      title={title}
      actions={
        flight.assignmentId === null || !flight.editable ? undefined : (
          <ConfirmDialog
            triggerText={t('events:gates.remove.trigger')}
            title={t('events:gates.remove.title', { gate: flight.gate })}
            description={
              flight.sheetGate === null
                ? t('events:gates.remove.toNone')
                : t('events:gates.remove.toSheet', { gate: flight.sheetGate })
            }
            confirmText={t('events:gates.remove.trigger')}
            disabled={remove.isPending}
            onConfirm={() => {
              if (flight.assignmentId !== null) {
                remove.mutate(flight.assignmentId, { onSuccess: () => void navigate({ href: back }) });
              }
            }}
          />
        )
      }
    >
      <ul className="text-muted-foreground flex flex-col gap-1 text-sm">
        <li>
          {t(flight.isArrival ? 'events:gates.form.arrives' : 'events:gates.form.leaves', {
            other: flight.otherIcao ?? '—',
            at: moment(flight.atUtc),
          })}
        </li>
        <li>{words.aircraft}</li>
        <li>{t(`events:gates.flights.options.pilot.${words.pilot}`)}</li>
        {words.stays === '' ? null : <li>{words.stays}</li>}
        <li>
          {t('events:gates.form.occupies', {
            from: moment(flight.occupiesFromUtc, { date: false }),
            to: moment(flight.occupiesToUtc, { date: false }),
          })}
        </li>
        {flight.origin === 'Proposed' ? (
          <li>
            {t(flight.editable ? 'events:gates.proposal.one' : 'events:gates.proposal.oneToRead', {
              gate: flight.gate,
            })}
          </li>
        ) : null}
        {flight.origin !== 'Sheet' && flight.sheetGate !== null && flight.sheetGate !== flight.gate ? (
          <li>{t('events:gates.form.sheetSays', { gate: flight.sheetGate })}</li>
        ) : null}
      </ul>
      {words.alerts.length === 0 ? null : (
        <Notice
          tone="warning"
          title={t('events:gates.form.warnings', { gate: flight.gate })}
          description={
            <ul className="list-disc pl-4">
              {words.alerts.map((alert) => (
                <li key={alert}>{alert}</li>
              ))}
            </ul>
          }
        />
      )}
      {refusal === null ? null : <Notice tone="error" title={refusal} />}
      <SchemaForm<GateFormValues>
        // Another booking, another save or another gate in the slot table is another form: it opens with what the server now holds.
        key={[flight.bookingId, flight.rowVersion, flight.sheetGate].join('|')}
        schema={gateSchema(
          offers.map((offer) => ({ value: offer.stand, label: offerText(offer, t, moment) })),
        )}
        defaults={gateToFormValues(flight, airport)}
        locales={[]}
        labels="events:gates.form"
        division={division}
        {...(flight.editable
          ? {
              onSubmit: async (values) => {
                await save.mutateAsync(values);
                void navigate({ href: back });
              },
              // Saving a proposal is confirming it (8.6), whatever stand it is saved with.
              submitLabel: t(
                flight.origin === 'Proposed' ? 'events:gates.proposal.confirm.action' : 'common.save',
              ),
              secondaryAction: (
                <Button asChild variant="ghost">
                  <RouterAnchor href={back}>{t('common.cancel')}</RouterAnchor>
                </Button>
              ),
            }
          : {})}
      />
    </GatePage>
  );
}

/** A stand closed for the event at an airport: which, from when to when, and why. */
export function ClosureForm() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const asked = useAsked();
  const id = (asked.params.closureId ?? 'new') === 'new' ? null : Number(asked.params.closureId);
  const { data: read, error: unread } = unanswered(
    useQuery({ ...closureQuery(id ?? 0), enabled: id !== null }),
  );
  const closure = read ?? null;
  // One that exists says itself where it is: the address may name another airport, and the page would offer that one's stands.
  const eventId = closure?.eventId ?? asked.eventId;
  const airport = closure?.airportIcao ?? asked.airport;
  const settled = id === null || closure !== null;
  const { event, error: refused, back, division } = useGatesOf(eventId, airport, asked.narrowed);
  const { data: stands, error: noStands } = unanswered(
    useQuery({
      ...gateStandsQuery(eventId, airport),
      enabled: settled,
    }),
  );
  const save = useSaveClosure(id);
  const remove = useDeleteClosure();

  if (unread !== null) {
    return <GatesRefused error={unread} gone={t('events:gates.closures.gone')} back={back} />;
  }

  if (refused !== null || noStands !== null) {
    return <GatesRefused error={refused ?? noStands} back={GATES_SECTION} />;
  }

  if (event === undefined || stands === undefined || (id !== null && closure === null)) {
    return null;
  }

  const editable =
    closure === null
      ? event.airports.some((candidate) => candidate.icao === airport && candidate.canEdit)
      : closure.editable;
  const title =
    closure === null
      ? t('events:gates.closures.create')
      : t('events:gates.closures.of', { stand: closure.stand });
  const refusal = describeProblem(remove.error, t, i18n.language);

  return (
    <GatePage
      event={event}
      airport={airport}
      back={back}
      title={title}
      actions={
        closure === null || !editable ? undefined : (
          <ConfirmDialog
            triggerText={t('common.delete')}
            title={t('events:gates.closures.delete.title')}
            description={t('events:gates.closures.delete.description', { stand: closure.stand })}
            confirmText={t('common.delete')}
            disabled={remove.isPending}
            onConfirm={() => remove.mutate(closure.id, { onSuccess: () => void navigate({ href: back }) })}
          />
        )
      }
    >
      {refusal === null ? null : <Notice tone="error" title={refusal} />}
      <SchemaForm<ClosureFormValues>
        // A closed field puts back what is not offered: the stand of a closure whose stand was deleted since is offered too.
        schema={closureSchema(
          [...new Set([...(closure === null ? [] : [closure.stand]), ...stands])].map((stand) => ({
            value: stand,
            label: stand,
          })),
        )}
        defaults={closure === null ? emptyClosure(eventId, airport) : closureToFormValues(closure)}
        locales={[]}
        labels="events:gates.closures"
        division={division}
        {...(editable
          ? {
              onSubmit: async (values) => {
                await save.mutateAsync(values);
                void navigate({ href: back });
              },
              submitLabel: t('common.save'),
              secondaryAction: (
                <Button asChild variant="ghost">
                  <RouterAnchor href={back}>{t('common.cancel')}</RouterAnchor>
                </Button>
              ),
            }
          : {})}
      />
    </GatePage>
  );
}
