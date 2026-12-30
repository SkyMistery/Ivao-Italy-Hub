import { staffBootstrap } from './fixtures';

/**
 * An evening at an airport that does not exist, as the server answers it (`GateBoardDto`), for the board of the stands (8.5): as many stands
 * and flights as asked, past midnight, with every state of a block, three flights on one stand, a stay of five minutes and closures. The same
 * numbers give the same evening.
 */

const EVENT = { id: 7, startsAtUtc: '2099-01-16T18:00:00Z', endsAtUtc: '2099-01-17T01:00:00Z' };
export const ICAO = 'XXA1';

const START = Date.parse(EVENT.startsAtUtc);
const iso = (minutes: number) => new Date(START + minutes * 60_000).toISOString().replace('.000Z', 'Z');

interface Flight {
  slotId: number;
  callsign: string;
  isArrival: boolean;
  gate: string | null;
  origin: string | null;
  occupiesFromUtc: string;
  occupiesToUtc: string;
  stay: object | null;
  warnings: object[];
  [field: string]: unknown;
}

function flight(
  slotId: number,
  gate: string | null,
  isArrival: boolean,
  from: number,
  to: number,
  origin = 'Confirmed',
) {
  const airline = ['XEA', 'XEB', 'XEC', 'XED'][slotId % 4]!;
  return {
    slotId,
    bookingId: null,
    assignmentId: null,
    kind: 'Public',
    callsign: `${airline}${100 + slotId}`,
    flightNumber: null,
    isArrival,
    atUtc: iso(isArrival ? from : to),
    otherIcao: `XXZ${slotId % 9}`,
    aircraftTypes: ['A320'],
    size: 'C',
    sizeEstimated: false,
    booked: slotId % 3 !== 0,
    gate,
    stand: gate,
    origin: gate === null ? null : origin,
    sheetGate: null,
    occupiesFromUtc: iso(from),
    occupiesToUtc: iso(to),
    stay: null,
    warnings: [],
    rowVersion: null,
    editable: true,
  } as Flight;
}

function onOneStand(...flights: Flight[]): Flight[] {
  return flights.map((one) => ({
    ...one,
    warnings: flights
      .filter((other) => other !== one)
      .map((other) => ({
        kind: 'SameStand',
        callsign: other.callsign,
        stand: one.gate,
        fromUtc: other.occupiesFromUtc,
        toUtc: other.occupiesToUtc,
        estimated: false,
      })),
  }));
}

function stay(slotId: number, gate: string, from: number, to: number, origin?: string): Flight[] {
  const [arrival, departure] = [
    flight(slotId, gate, true, from, to, origin),
    flight(slotId + 1, gate, false, from, to, origin),
  ];
  const with_ = (one: Flight, other: Flight, at: number) => ({
    ...one,
    stay: { slotId: other.slotId, callsign: other.callsign, atUtc: iso(at), samePilot: true },
  });
  return [with_(arrival, departure, to), with_(departure, arrival, from)];
}

export function evening(howManyStands: number, howManyFlights: number) {
  const stands = Array.from({ length: howManyStands }, (_, index) => ({
    name: `${'ABCDEFGH'[Math.floor(index / 24) % 8]}${1 + (index % 24)}`,
    size: ['C', 'C', 'D', 'E', null, 'C'][index % 6],
    use: ['Airline', 'Airline', null, 'Cargo', 'GeneralAviation', 'Other'][index % 6],
    closed: index === 8,
  }));
  const name = (index: number) => stands[index % stands.length]!.name;

  const flights: Flight[] = [
    ...stay(1, name(0), 20, 130),
    flight(3, name(0), false, 330, 375, 'Sheet'),
    flight(4, name(1), true, 45, 75, 'Proposed'),
    ...stay(5, name(1), 180, 260, 'Proposed'),
    ...onOneStand(
      flight(7, name(2), true, 60, 90),
      flight(8, name(2), false, 70, 115, 'Proposed'),
      flight(9, name(2), true, 85, 115, 'Sheet'),
    ),
    flight(10, name(3), true, 150, 155),
    flight(11, name(3), true, 170, 200),
    {
      ...flight(12, name(4), false, 200, 245),
      warnings: [
        { kind: 'StandClosedThen', stand: name(4), fromUtc: iso(180), toUtc: iso(300), estimated: false },
      ],
    },
    {
      ...flight(13, 'TBD', true, 240, 270, 'Sheet'),
      warnings: [{ kind: 'StandUnknown', stand: 'TBD', estimated: false }],
    },
    flight(14, null, true, 100, 130),
    flight(15, null, false, 210, 255),
    flight(16, null, true, 400, 430),
  ];
  // The rest over the evening, each on the first stand after those that is free with ten minutes to spare; none, and it has no gate.
  const free = new Map(stands.slice(10).map((stand) => [stand.name, -Infinity]));
  const rest = Array.from({ length: Math.max(0, howManyFlights - 16) }, (_, index) => ({
    slotId: 17 + index,
    from: ((17 + index) * 37) % 375,
  })).sort((one, other) => one.from - other.from);
  for (const { slotId, from } of rest) {
    const isArrival = slotId % 2 === 0;
    const to = from + (isArrival ? 30 : 45);
    // Not always the first: an evening whose stands are filled from the top is no evening.
    const open = [...free].filter(([, until]) => until + 10 <= from).map(([gate]) => gate);
    const gate = open[(slotId * 7) % Math.max(1, open.length)] ?? null;
    if (gate !== null) {
      free.set(gate, to);
    }
    flights.push(
      flight(slotId, gate, isArrival, from, to, ['Confirmed', 'Confirmed', 'Proposed', 'Sheet'][slotId % 4]),
    );
  }
  flights.sort((one, other) => String(one.atUtc).localeCompare(String(other.atUtc)));

  const airport = {
    icao: ICAO,
    name: 'Test one',
    fir: 'XXAA',
    flights: flights.length,
    withoutGate: flights.filter((one) => one.gate === null).length,
    withWarnings: flights.filter((one) => one.warnings.length > 0).length,
    stands: stands.length,
    canEdit: true,
  };
  const closure = (
    id: number,
    stand: string,
    from: number | null,
    to: number | null,
    note: string | null,
  ) => ({
    id,
    eventId: EVENT.id,
    ownerDepartment: 'ED',
    airportIcao: ICAO,
    fir: 'XXAA',
    stand,
    fromUtc: from === null ? null : iso(from),
    toUtc: to === null ? null : iso(to),
    note,
    updatedAt: iso(-1000),
    rowVersion: iso(-1000),
    editable: true,
  });

  return {
    head: {
      ...EVENT,
      slug: 'test-evening',
      title: { en: 'Test evening' },
      state: 'BookingOpen',
      flights: airport.flights,
      withoutGate: airport.withoutGate,
      withWarnings: airport.withWarnings,
      airports: [airport],
    },
    board: {
      airport,
      flights,
      stands,
      closures: [closure(1, name(4), 180, 300, 'works'), closure(2, name(5), null, null, null)],
    },
  };
}

/** Whoever writes the gates and does not read the events: the section of the gates is theirs. */
export const gatesBootstrap = {
  ...staffBootstrap,
  permissions: [
    ...staffBootstrap.permissions,
    { name: 'EventGates.View', department: 'ED', resourceScope: null },
    { name: 'EventGates.Edit', department: 'ED', resourceScope: null },
  ],
};
