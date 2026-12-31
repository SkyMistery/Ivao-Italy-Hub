import type { EventStandClosureDto, GateFlightDto, GateStandDto } from '../api';

/**
 * Where everything goes on the board of the stands of an airport (design of phase 8, §6; 8.5). Pure, so that a test reads it without a page.
 *
 * It places and decides nothing: from when to when a stand is taken, which arrival and which departure are one stay, and what is wrong with a
 * gate are the server's. What is worked out here is only the drawing: the hours across, and one line under the other for what shares a stand
 * at the same time, so that a conflict is seen and never lies hidden behind another block.
 */

const HOUR = 3_600_000;

/**
 * The least a flight is drawn as wide as, in minutes at the narrowest scale (`HOUR_REM` of `StandBoard`): its callsign and the word of its
 * state have to be read, however few minutes it holds the stand. The strip under it keeps its true length.
 */
export const LEAST_MINUTES = 30;

/** What the server says of an airport that the board draws. */
export interface BoardData {
  readonly flights: readonly GateFlightDto[];
  readonly stands: readonly GateStandDto[];
  readonly closures: readonly EventStandClosureDto[];
}

interface Placed {
  /** Of the hours of the board, in milliseconds: a closure with no end goes to the last of them. */
  readonly from: number;
  readonly to: number;
  /** Which line of its stand it is on, from the top. */
  readonly lane: number;
}

/** A stand taken: by one flight, or by an arrival and the departure the same aircraft goes on with. */
export interface BoardStay extends Placed {
  readonly kind: 'stay';
  readonly flights: readonly GateFlightDto[];
}

/** A stand closed for the event. */
export interface BoardClosure extends Placed {
  readonly kind: 'closure';
  readonly closure: EventStandClosureDto;
}

export type BoardItem = BoardStay | BoardClosure;

export interface BoardRow {
  readonly name: string;
  /** None for a gate that is not among the stands of the airport. */
  readonly stand: GateStandDto | null;
  readonly items: readonly BoardItem[];
  readonly lanes: number;
}

export interface BoardLayout {
  readonly from: number;
  readonly to: number;
  /** The start of every hour of the board. */
  readonly hours: readonly number[];
  readonly rows: readonly BoardRow[];
  readonly withoutGate: readonly GateFlightDto[];
}

type Unplaced = Omit<BoardStay, 'lane'> | Omit<BoardClosure, 'lane'>;

export function layoutBoard(
  { flights, stands, closures }: BoardData,
  event: { readonly startsAtUtc: string; readonly endsAtUtc: string },
): BoardLayout {
  const stays = staysOf(flights);

  // The whole event, and whatever holds a stand before it starts or after it ends: in whole hours.
  const from = floor(Math.min(at(event.startsAtUtc), ...stays.map((stay) => stay.from)));
  const end = Math.max(from + HOUR, at(event.endsAtUtc), ...stays.map(drawnTo));
  // A closure ends with the board, but one that starts in its last minutes still takes the room of its word.
  const starts = closures.map((closure) => (closure.fromUtc === null ? from : at(closure.fromUtc)));
  const to = ceil(
    Math.max(end, ...starts.filter((start) => start < end).map((start) => start + LEAST_MINUTES * 60_000)),
  );

  const byStand = new Map<string, Unplaced[]>(stands.map((stand) => [stand.name, []]));
  const put = (name: string, item: Unplaced) => {
    const items = byStand.get(name);
    if (items === undefined) {
      byStand.set(name, [item]);
    } else {
      items.push(item);
    }
  };

  for (const stay of stays) {
    put(stay.flights[0]!.stand!, stay);
  }

  for (const closure of closures) {
    const closed = {
      kind: 'closure',
      closure,
      from: Math.max(from, closure.fromUtc === null ? from : at(closure.fromUtc)),
      to: Math.min(to, closure.toUtc === null ? to : at(closure.toUtc)),
    } as const;
    // One of other hours than the board's is in the list of the closures, and not here.
    if (closed.from < closed.to) {
      put(closure.stand, closed);
    }
  }

  const known = new Map(stands.map((stand) => [stand.name, stand]));

  return {
    from,
    to,
    hours: Array.from({ length: Math.round((to - from) / HOUR) }, (_, hour) => from + hour * HOUR),
    // The stands in the server's order, and after them the gates that are none of them.
    rows: [...byStand].map(([name, items]) => ({ name, stand: known.get(name) ?? null, ...inLanes(items) })),
    withoutGate: flights.filter((flight) => flight.stand === null),
  };
}

/** The flights with a gate, an arrival and its departure on the same one as the one stay the server says they are. */
function staysOf(flights: readonly GateFlightDto[]): Omit<BoardStay, 'lane'>[] {
  const bySlot = new Map(flights.map((flight) => [flight.slotId, flight]));
  const stays: Omit<BoardStay, 'lane'>[] = [];

  for (const flight of flights) {
    if (flight.stand === null) {
      continue;
    }

    const other = flight.stay === null ? undefined : bySlot.get(flight.stay.slotId);
    const together = other !== undefined && other.stand === flight.stand;
    // Told once, by the arrival.
    if (together && !flight.isArrival) {
      continue;
    }

    stays.push({
      kind: 'stay',
      flights: together ? [flight, other] : [flight],
      from: at(flight.occupiesFromUtc),
      to: at(flight.occupiesToUtc),
    });
  }

  return stays;
}

/** One line under the other for what would be drawn over something else, and no more lines than it takes. */
function inLanes(items: readonly Unplaced[]): Pick<BoardRow, 'items' | 'lanes'> {
  const ends: number[] = [];
  const placed = [...items]
    .sort((one, other) => one.from - other.from || other.to - one.to)
    .map((item): BoardItem => {
      const free = ends.findIndex((end) => end <= item.from);
      const lane = free === -1 ? ends.length : free;
      ends[lane] = drawnTo(item);
      return { ...item, lane };
    });

  return { items: placed, lanes: Math.max(1, ends.length) };
}

/** Where the drawing of something ends, which is later than its hours when they are too few to be read. */
function drawnTo(item: Unplaced): number {
  const least = LEAST_MINUTES * 60_000 * (item.kind === 'stay' ? item.flights.length : 1);

  return Math.max(item.to, item.from + least);
}

function at(moment: string): number {
  return new Date(moment).getTime();
}

function floor(moment: number): number {
  return Math.floor(moment / HOUR) * HOUR;
}

function ceil(moment: number): number {
  return Math.ceil(moment / HOUR) * HOUR;
}
