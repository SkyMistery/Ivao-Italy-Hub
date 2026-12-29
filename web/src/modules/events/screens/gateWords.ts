import type { TFunction } from 'i18next';

import type { MomentFormat } from '../../../shared/i18n/useMoment';
import type {
  EventStandClosureDto,
  GateFlightDto,
  GateFlightRow,
  GateOfferDto,
  GateWarningDto,
} from '../api';

/**
 * The words of the gates of an event (design of phase 8, §5, §6; 8.4) in the language on screen: the server sends the flights, their stays and
 * their warnings as data, and the page writes them, as it does for the roster. Pure, so that a test reads them without a page.
 *
 * No sentence has a comma in it: a cell of the list writes its sentences one after the other, with a comma between them.
 */
export function gateLines(
  flight: GateFlightDto,
  t: TFunction,
  moment: MomentFormat,
  /** When the event starts: an hour of that day is written without it, so that sixty flights are sixty short lines. */
  startsAtUtc: string,
): Omit<GateFlightRow, keyof GateFlightDto> {
  return {
    at: moment(flight.atUtc, {
      date: moment(flight.atUtc, { time: false }) !== moment(startsAtUtc, { time: false }),
    }),
    flight: callsignOf(flight.callsign, t),
    // The sign beside the gate: on a phone the warnings themselves are further along the row.
    place: `${flight.warnings.length > 0 ? '⚠\u00a0' : ''}${flight.gate ?? ''}`,
    movement: t(flight.isArrival ? 'events:gates.words.from' : 'events:gates.words.to', {
      icao: flight.otherIcao ?? '—',
    }),
    aircraft: aircraftText(flight, t),
    pilot: flight.booked ? 'Booked' : 'Free',
    stays: stayText(flight, t, moment),
    alerts: flight.warnings.map((warning) => warningText(warning, t, moment)),
  };
}

/** The types a flight may be flown with, and the size of the largest: an estimate says it is one. */
export function aircraftText(
  { aircraftTypes, size, sizeEstimated }: Pick<GateFlightDto, 'aircraftTypes' | 'size' | 'sizeEstimated'>,
  t: TFunction,
): string {
  const types = aircraftTypes.join(' / ');

  return size === null
    ? t('events:gates.words.aircraftNoSize', { types })
    : t(sizeEstimated ? 'events:gates.words.aircraftEstimated' : 'events:gates.words.aircraft', {
        types,
        size,
      });
}

/** The flight the same aircraft came with, or goes on with: one stay on the stand for the two. */
export function stayText({ isArrival, stay }: GateFlightDto, t: TFunction, moment: MomentFormat): string {
  if (stay === null) {
    return '';
  }

  const words = isArrival
    ? stay.samePilot
      ? 'events:gates.words.goesOnSamePilot'
      : 'events:gates.words.goesOn'
    : stay.samePilot
      ? 'events:gates.words.cameSamePilot'
      : 'events:gates.words.came';

  return t(words, { callsign: callsignOf(stay.callsign, t), at: moment(stay.atUtc, { date: false }) });
}

/** One warning, as a sentence. The hours are in UTC, as every hour of an event. */
export function warningText(warning: GateWarningDto, t: TFunction, moment: MomentFormat): string {
  const words = `events:gates.warnings.${warning.kind}`;
  const values = {
    callsign: callsignOf(warning.callsign ?? null, t),
    stand: warning.stand ?? '',
    from: moment(warning.fromUtc ?? '', { date: false }),
    to: moment(warning.toUtc ?? '', { date: false }),
    aircraft: warning.aircraftIcao ?? '',
    size: warning.aircraftSize ?? '',
    takes: warning.standSize ?? '',
  };

  switch (warning.kind) {
    case 'AircraftTooLarge':
      return t(warning.estimated ? `${words}Estimated` : words, values);
    case 'StandClosedThen':
      return t(`${words}.${bounds(warning.fromUtc ?? null, warning.toUtc ?? null)}`, values);
    default:
      return t(words, values);
  }
}

/** When a stand is closed: the days too, since an event may go past midnight; no hours is all of it. */
export function closureHours(closure: EventStandClosureDto, t: TFunction, moment: MomentFormat): string {
  return t(`events:gates.closures.hours.${bounds(closure.fromUtc, closure.toUtc)}`, {
    from: moment(closure.fromUtc ?? ''),
    to: moment(closure.toUtc ?? ''),
  });
}

/** A stand as the form offers it: its size, and what would be wrong with this flight on it. */
export function offerText(offer: GateOfferDto, t: TFunction, moment: MomentFormat): string {
  return [
    offer.size === null
      ? t('events:gates.words.standNoSize', { stand: offer.stand })
      : t('events:gates.words.stand', { stand: offer.stand, size: offer.size }),
    ...offer.warnings.map((warning) => `⚠ ${warningText(warning, t, moment)}`),
  ].join(' · ');
}

/** A private flight kept after its pilot's data was erased has no callsign any more. */
function callsignOf(callsign: string | null, t: TFunction): string {
  return callsign ?? t('events:gates.words.noCallsign');
}

function bounds(from: string | null, to: string | null): 'all' | 'from' | 'to' | 'both' {
  return from === null ? (to === null ? 'all' : 'to') : to === null ? 'from' : 'both';
}
