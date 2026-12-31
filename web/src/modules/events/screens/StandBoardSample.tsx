import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { EventStandClosureDto, GateFlightDto, GateStandDto, GateWarningDto } from '../api';

import { StandBoard, type StandBoardFilters } from './StandBoard';
import type { BoardData } from './standBoardLayout';

/**
 * `StandBoard` in the gallery of the back office (8.5): an evening past midnight at an airport that does not exist, with a block of every
 * state, two flights on one stand, an arrival with its departure, a stand closed for good and one for a while, and a flight without a gate.
 * Its links lead nowhere: the gallery is not an event.
 */

const EVENT = { startsAtUtc: '2030-05-10T20:00:00Z', endsAtUtc: '2030-05-11T01:00:00Z' };

const at = (hour: string) => `2030-05-${hour < '12' ? '11' : '10'}T${hour}:00Z`;

function flight(
  slotId: number,
  callsign: string,
  isArrival: boolean,
  gate: string | null,
  from: string,
  to: string,
  extra: Partial<GateFlightDto> = {},
): GateFlightDto {
  return {
    slotId,
    bookingId: null,
    assignmentId: null,
    kind: 'Public',
    callsign,
    flightNumber: null,
    isArrival,
    atUtc: at(isArrival ? from : to),
    otherIcao: 'XXZ1',
    aircraftTypes: ['A320'],
    size: 'C',
    sizeEstimated: false,
    booked: true,
    gate,
    stand: gate,
    origin: gate === null ? null : 'Confirmed',
    sheetGate: null,
    occupiesFromUtc: at(from),
    occupiesToUtc: at(to),
    stay: null,
    warnings: [],
    rowVersion: null,
    editable: true,
    ...extra,
  };
}

const sameStand = (callsign: string, from: string, to: string): GateWarningDto[] => [
  { kind: 'SameStand', callsign, stand: 'A3', fromUtc: at(from), toUtc: at(to), estimated: false },
];

const stay = (slotId: number, callsign: string, hour: string) => ({
  slotId,
  callsign,
  atUtc: at(hour),
  samePilot: true,
});

const flights: readonly GateFlightDto[] = [
  flight(1, 'XEA101', true, 'A1', '20:10', '21:40', { stay: stay(2, 'XEA102', '21:40') }),
  flight(2, 'XEA102', false, 'A1', '20:10', '21:40', { stay: stay(1, 'XEA101', '20:10') }),
  flight(3, 'XEB210', false, 'A1', '23:30', '00:15', { origin: 'Sheet', sheetGate: 'A1' }),
  flight(4, 'XEC330', true, 'A2', '20:45', '21:15', { origin: 'Proposed' }),
  flight(5, 'XEB211', true, 'A3', '21:00', '21:30', { warnings: sameStand('XED404', '21:15', '22:00') }),
  flight(6, 'XED404', false, 'A3', '21:15', '22:00', {
    origin: 'Proposed',
    warnings: sameStand('XEB211', '21:00', '21:30'),
  }),
  flight(7, 'XEC331', false, null, '22:15', '23:00'),
];

const stands: readonly GateStandDto[] = [
  { name: 'A1', size: 'C', use: 'Airline', closed: false },
  { name: 'A2', size: 'C', use: 'Airline', closed: false },
  { name: 'A3', size: 'D', use: null, closed: false },
  { name: 'B1', size: null, use: 'Cargo', closed: false },
  { name: 'B2', size: 'E', use: 'Cargo', closed: true },
];

/** The note of a closure is what a member of the staff typed, so it comes in the language of the page. */
const closure = (note: string): EventStandClosureDto => ({
  id: 1,
  eventId: -1,
  ownerDepartment: 'ED',
  airportIcao: 'XXA1',
  fir: null,
  stand: 'B1',
  fromUtc: at('21:30'),
  toUtc: at('23:30'),
  note,
  updatedAt: '2030-05-01T10:00:00Z',
  rowVersion: 'sample',
  editable: true,
});

const NOWHERE = () => '#';

export function StandBoardSample() {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<StandBoardFilters>({ stands: undefined, standSize: undefined });
  const note = t('events:gates.board.sampleNote');
  const data = useMemo((): BoardData => ({ flights, stands, closures: [closure(note)] }), [note]);

  return (
    <StandBoard
      icao="XXA1"
      data={data}
      event={EVENT}
      filters={filters}
      onFilter={(patch) => setFilters((current) => ({ ...current, ...patch }))}
      flightHref={NOWHERE}
      closureHref={NOWHERE}
    />
  );
}
