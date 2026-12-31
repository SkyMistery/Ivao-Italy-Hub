import { Button, Subtle } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useRouteContext } from '@tanstack/react-router';
import type { TFunction } from 'i18next';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { holdsPermissionUnscoped } from '../../../shared/api/bootstrap';
import { ApiError } from '../../../shared/api/problem';
import { describeProblem } from '../../../shared/forms';
import { useMoment } from '../../../shared/i18n/useMoment';
import { ConfirmDialog, Notice, useNotice } from '../../../shared/ui';
import {
  gateBoardQuery,
  useConfirmGates,
  useProposeGates,
  waits,
  type GateAirportDto,
  type GateBoardDto,
  type GateLeftOutDto,
} from '../api';
import { EVENT_GATES_VIEW } from '../permissions';
import { NO_SIZE } from '../schemas';

import { gateHref, type GatesNarrowed } from './gatePaths';
import { aircraftText, callsignOf } from './gateWords';
import { STANDS, about } from './standPaths';

/**
 * «Propose the gates» and «Confirm all» at one airport of an event (design of phase 8, §5.3, §6; 8.6), for whoever writes the gates there:
 * how many wait for a confirmation, how many stands the hub cannot propose because nobody gave them a size, and after a proposal the flights
 * left without a gate, each under its reason. The reasons are the answer of the press and are not kept: pressing again says them again.
 *
 * What is confirmed is what this page read: the fingerprint goes back with the press, and the server refuses it when a gate or a flight has
 * changed since.
 */
export function GateProposal({
  eventId,
  airport,
  narrowed = {},
}: {
  eventId: number;
  airport: GateAirportDto;
  /** What the page is narrowed to, which the form of a flight goes back to. */
  narrowed?: GatesNarrowed;
}) {
  const { data: board } = useQuery({
    ...gateBoardQuery(eventId, airport.icao),
    enabled: airport.canEdit && airport.stands > 0,
  });

  return !airport.canEdit || airport.stands === 0 || board === undefined ? null : (
    <Proposal eventId={eventId} icao={airport.icao} board={board} narrowed={narrowed} />
  );
}

function Proposal({
  eventId,
  icao,
  board,
  narrowed,
}: {
  eventId: number;
  icao: string;
  board: GateBoardDto;
  narrowed: GatesNarrowed;
}) {
  const { t, i18n } = useTranslation();
  const notice = useNotice();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  // The stands are of no event: a grant on one does not open their page.
  const readsStands = holdsPermissionUnscoped(bootstrap, EVENT_GATES_VIEW);
  const propose = useProposeGates(eventId, icao);
  const confirm = useConfirmGates(eventId, icao);
  // A second click while the dialog closes would send the same proposals again, and be told that nothing was confirmed.
  const confirming = useRef(false);
  const conflict = (error: unknown) => error instanceof ApiError && error.status === 409;

  const proposed = board.flights.filter(waits);
  const warned = proposed.filter((flight) => flight.warnings.length > 0).length;
  const noSize = board.stands.filter((stand) => stand.size === null).length;
  const cannot = noSize === board.stands.length;
  // A proposal that does not wait — over a gate written in the sheet since — is the next one's to take away.
  const nothing = !board.flights.some(
    (flight) => flight.gate === null || (flight.origin === 'Proposed' && flight.editable),
  );
  // What the last press left out, less the flights somebody gave a gate since.
  const left = (propose.data?.left ?? []).filter((out) =>
    board.flights.some((flight) => flight.slotId === out.slotId && flight.gate === null),
  );
  const refusal = conflict(propose.error)
    ? t('events:gates.proposal.busy')
    : conflict(confirm.error)
      ? t('events:errors.gateProposalsChanged')
      : describeProblem(propose.error ?? confirm.error, t, i18n.language);

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant={proposed.length === 0 ? 'primary' : 'outline'}
          isLoading={propose.isPending}
          disabled={cannot || nothing || confirm.isPending}
          onClick={() => {
            confirm.reset();
            propose.mutate();
          }}
        >
          {t('events:gates.proposal.propose')}
        </Button>
        {proposed.length === 0 ? null : (
          <ConfirmDialog
            triggerText={t('events:gates.proposal.confirm.trigger', { count: proposed.length })}
            triggerVariant="secondary"
            title={t('events:gates.proposal.confirm.title', { count: proposed.length, icao })}
            description={[
              ...(warned === 0 ? [] : [t('events:gates.proposal.confirm.warned', { count: warned })]),
              t('events:gates.proposal.confirm.description'),
            ].join(' ')}
            confirmText={t('events:gates.proposal.confirm.action')}
            confirmVariant="primary"
            disabled={confirm.isPending || propose.isPending}
            confirmDisabled={confirm.isPending}
            onConfirm={() => {
              if (confirming.current) {
                return;
              }

              confirming.current = true;
              propose.reset();
              confirm.mutate(board.proposalFingerprint, {
                onSuccess: ({ confirmed }) =>
                  notice({
                    tone: 'success',
                    title: t('events:gates.proposal.confirm.done', { count: confirmed }),
                  }),
                onSettled: () => {
                  confirming.current = false;
                },
              });
            }}
          />
        )}
        {proposed.length === 0 ? null : (
          <span className="text-sm tabular-nums">
            {[
              t('events:gates.proposal.waiting', { count: proposed.length }),
              ...(warned === 0 ? [] : [t('events:gates.proposal.warned', { count: warned })]),
            ].join(' · ')}
          </span>
        )}
      </div>
      <Subtle className="max-w-3xl text-sm">
        {t(
          board.flights.length === 0
            ? 'events:gates.proposal.noFlights'
            : nothing
              ? 'events:gates.proposal.nothing'
              : 'events:gates.proposal.about',
        )}
      </Subtle>
      {noSize === 0 ? null : (
        <Subtle className="max-w-3xl text-sm">
          {cannot
            ? t('events:gates.proposal.noSizeAtAll', { icao })
            : t('events:gates.proposal.noSize', { count: noSize })}{' '}
          {readsStands ? (
            <RouterAnchor href={`${about(STANDS, icao)}&size=${NO_SIZE}`} className="underline">
              {t('events:gates.proposal.toStands')}
            </RouterAnchor>
          ) : null}
        </Subtle>
      )}
      {refusal === null ? null : <Notice tone="warning" title={refusal} />}
      {propose.data === undefined ? null : (
        <Notice
          tone={left.length === 0 ? 'success' : 'info'}
          title={[
            t('events:gates.proposal.done', { count: propose.data.proposed }),
            ...(left.length === 0 ? [] : [t('events:gates.proposal.left', { count: left.length })]),
          ].join(' · ')}
          {...(left.length === 0
            ? {}
            : { description: <LeftOut eventId={eventId} icao={icao} flights={left} narrowed={narrowed} /> })}
        />
      )}
    </div>
  );
}

/** What a reason needs beside the flight: its aircraft, an estimate said to be one, or the stand the same aircraft is on. */
function detail(flight: GateLeftOutDto, t: TFunction): string[] {
  switch (flight.reason) {
    case 'AircraftSizeUnknown':
    case 'StandsTooSmall':
    case 'StandsForOthers':
      return [aircraftText(flight, t)];
    case 'SameAircraftElsewhere':
    case 'SameAircraftUnchecked':
      return [flight.stand ?? ''];
    default:
      return [];
  }
}

/** The flights left without a gate, under the reason they share: each is the way to give it one by hand. */
function LeftOut({
  eventId,
  icao,
  flights,
  narrowed,
}: {
  eventId: number;
  icao: string;
  flights: readonly GateLeftOutDto[];
  narrowed: GatesNarrowed;
}) {
  const { t } = useTranslation();
  const moment = useMoment();
  const reasons = [...new Set(flights.map((flight) => flight.reason))];

  return (
    <ul className="flex flex-col gap-2 pt-1">
      {reasons.map((reason) => (
        <li key={reason}>
          {t(`events:gates.proposal.reasons.${reason}`)}
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {flights
              .filter((flight) => flight.reason === reason)
              .map((flight) => (
                <li key={flight.slotId} className="tabular-nums">
                  <RouterAnchor href={gateHref(eventId, flight.slotId, icao, narrowed)} className="underline">
                    {callsignOf(flight.callsign, t)}
                  </RouterAnchor>{' '}
                  {[moment(flight.atUtc, { date: false }), ...detail(flight, t)].join(' · ')}
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
