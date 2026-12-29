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
import { GATES_SECTION, gatesHome } from './gatePaths';
import { gateLines, offerText } from './gateWords';

/** The event and the airport a form of the gates is about, from its address, and the way back to them. */
function useGatesOf() {
  // The routes of a module are registered from its manifest, so their parameters are not in the router's typed tree.
  const params: Readonly<Record<string, string | undefined>> = useParams({ strict: false });
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const eventId = Number(params.id);
  const airport =
    gatesSearchSchema
      .parse(useSearch({ strict: false }))
      .airport?.trim()
      .toUpperCase() ?? '';

  return {
    params,
    eventId,
    airport,
    back: gatesHome(bootstrap, eventId, airport),
    division: { defaultLocale: bootstrap.division.defaultLocale, timezone: bootstrap.division.timezone },
    event: useQuery(gateEventQuery(eventId)).data,
  };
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
  const { params, eventId, airport, back, division, event } = useGatesOf();
  const slotId = Number(params.slotId);
  const { data: choice, error } = useQuery(gateFlightQuery(eventId, airport, slotId));

  if (event === undefined) {
    return null;
  }

  if (error instanceof ApiError && error.status === 404) {
    // A flight that no longer calls here, or a private one whose pilot withdrew since the list was read.
    return (
      <GatePage event={event} airport={airport} back={back} title={t('events:gates.form.title')}>
        <Notice tone="warning" title={t('events:gates.form.gone')} />
        <div>
          <Button asChild variant="outline">
            <RouterAnchor href={back}>{t('events:gates.form.back')}</RouterAnchor>
          </Button>
        </div>
      </GatePage>
    );
  }

  return choice === undefined ? null : (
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
        {flight.origin === 'Confirmed' && flight.sheetGate !== null && flight.sheetGate !== flight.gate ? (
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
        // Another booking or another save is another form: it opens with what the server now holds.
        key={`${flight.bookingId ?? ''}-${flight.rowVersion ?? ''}`}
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

/** A stand closed for the event at an airport: which, from when to when, and why. */
export function ClosureForm() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { params, eventId, airport, back, division, event } = useGatesOf();
  const id = (params.closureId ?? 'new') === 'new' ? null : Number(params.closureId);
  const closure = useQuery({ ...closureQuery(id ?? 0), enabled: id !== null }).data ?? null;
  const stands = useQuery(gateStandsQuery(eventId, airport)).data;
  const save = useSaveClosure(id);
  const remove = useDeleteClosure();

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
