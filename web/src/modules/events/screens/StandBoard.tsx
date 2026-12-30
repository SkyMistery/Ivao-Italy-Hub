import { Check, CircleQuestionMark, Lock, Table2, TriangleAlert, type LucideIcon } from 'lucide-react';
import { useId, useMemo, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { intervalText, onSameDay, useMoment } from '../../../shared/i18n/useMoment';
import { ListFilter } from '../../../shared/list';
import type { GateFlightDto } from '../api';
import { NO_SIZE, STAND_SIZES, type GatesSearch } from '../schemas';

import { closureHours, gateLines } from './gateWords';
import {
  LEAST_MINUTES,
  layoutBoard,
  type BoardClosure,
  type BoardData,
  type BoardItem,
  type BoardLayout,
  type BoardRow,
  type BoardStay,
} from './standBoardLayout';

/**
 * The stands of one airport at an event over its hours (design of phase 8, §6; 8.5; note 2026-12-26-il-tabellone-dei-gate): a line for each
 * stand, a block for each time it is taken or closed, and under them the flights without a gate. A component of this module, declared in its
 * manifest and shown in the gallery, as the table of the legs is of the tours'.
 *
 * It is handed its data and calls nothing. The hours, the sizes and the warnings are the server's (`GateRules`); where a block goes is
 * `standBoardLayout`'s. A block is a link to the form of its gate, so a click and Enter do the same, and nothing is dragged: with a finger, a
 * keyboard or a screen reader a drag would need a second way beside it.
 *
 * What a block is, it says with a sign and a word, and its colour only repeats it. Everything it stands for — hours, route, aircraft, warnings
 * — is its accessible name and its tooltip.
 */

/** What an hour takes at the least. A flight of `LEAST_MINUTES` has half of it, which holds a callsign and a word. */
const HOUR_REM = 10;
/** The column of the names, and the line of the hours: a focused block is scrolled clear of both. */
const NAMES_REM = 9;
const LANE_REM = 2.5;

type State = 'Confirmed' | 'Proposed' | 'Sheet' | 'Warning' | 'Closed';

/** Light and dark, as the notices of the hub are: the same scales say the same things. A border of its own each, for who sees no colour. */
const STATES: Readonly<Record<State, { readonly Icon: LucideIcon; readonly look: string }>> = {
  Confirmed: {
    Icon: Check,
    look:
      'border-solid border-semantic-green-600 bg-semantic-green-50 text-semantic-green-800 ' +
      'dark:border-semantic-green-500 dark:bg-semantic-green-900 dark:text-semantic-green-100',
  },
  Proposed: {
    Icon: CircleQuestionMark,
    look:
      'border-dashed border-semantic-blue-600 bg-semantic-blue-50 text-semantic-blue-800 ' +
      'dark:border-semantic-blue-500 dark:bg-semantic-blue-900 dark:text-semantic-blue-100',
  },
  Sheet: {
    Icon: Table2,
    look:
      'border-solid border-fuselage-400 bg-fuselage-50 text-fuselage-800 ' +
      'dark:border-fuselage-400 dark:bg-fuselage-800 dark:text-fuselage-100',
  },
  Warning: {
    Icon: TriangleAlert,
    look:
      'border-double border-4 border-semantic-yellow-600 bg-semantic-yellow-50 text-semantic-yellow-800 ' +
      'dark:border-semantic-yellow-500 dark:bg-semantic-yellow-900 dark:text-semantic-yellow-100',
  },
  Closed: {
    Icon: Lock,
    look: 'border-dotted border-fuselage-500 text-foreground dark:border-fuselage-300',
  },
};

/** The states of a flight, the one that asks most of the staff first: a stay of two looks as the first of them that either is in. */
const STAY_STATES: readonly State[] = ['Warning', 'Proposed', 'Sheet', 'Confirmed'];

const HATCH = 'repeating-linear-gradient(45deg, var(--muted-foreground) 0 1px, transparent 1px 8px)';

export type StandBoardFilters = Pick<GatesSearch, 'stands' | 'standSize'>;

export function StandBoard({
  icao,
  data,
  event,
  filters,
  onFilter,
  flightHref,
  closureHref,
}: {
  icao: string;
  data: BoardData;
  /** The hours of the event: what the board covers at the least. */
  event: { readonly startsAtUtc: string; readonly endsAtUtc: string };
  filters: StandBoardFilters;
  onFilter: (patch: Partial<StandBoardFilters>) => void;
  /** The form of the gate of a flight, by its slot. */
  flightHref: (slotId: number) => string;
  closureHref: (closureId: number) => string;
}) {
  const { t } = useTranslation();
  const id = useId();
  const layout = useMemo(() => layoutBoard(data, event), [data, event]);
  const inUse = layout.rows.filter(isInUse);
  const rows = (filters.stands === 'used' ? inUse : layout.rows).filter(
    (row) =>
      filters.standSize === undefined ||
      (row.stand !== null && (row.stand.size ?? NO_SIZE) === filters.standSize),
  );

  return (
    <div className="flex flex-col gap-4">
      {layout.rows.length === 0 ? null : (
        <>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <ListFilter
              id={`${id}-stands`}
              label={t('events:gates.board.stands.label')}
              none={t('events:gates.board.stands.all', { count: layout.rows.length })}
              value={filters.stands}
              onChange={(stands) => onFilter({ stands: stands as GatesSearch['stands'] })}
              items={[{ value: 'used', label: t('events:gates.board.stands.used', { count: inUse.length }) }]}
            />
            <ListFilter
              id={`${id}-size`}
              label={t('events:gates.board.size.label')}
              none={t('events:gates.board.size.all')}
              value={filters.standSize}
              onChange={(size) => onFilter({ standSize: size as GatesSearch['standSize'] })}
              items={[
                ...STAND_SIZES.map((size) => ({
                  value: size,
                  label: t(`events:stands.options.size.${size}`),
                })),
                { value: NO_SIZE, label: t('events:gates.board.size.none') },
              ]}
            />
            <Legend />
          </div>
          {rows.length === 0 ? (
            <p className="text-muted-foreground text-sm">{t('events:gates.board.noStand')}</p>
          ) : (
            <Hours
              label={t('events:gates.board.title', { icao })}
              layout={layout}
              rows={rows}
              startsAtUtc={event.startsAtUtc}
              flightHref={flightHref}
              closureHref={closureHref}
            />
          )}
        </>
      )}
      <WithoutGate flights={layout.withoutGate} startsAtUtc={event.startsAtUtc} flightHref={flightHref} />
    </div>
  );
}

function isInUse(row: BoardRow): boolean {
  return row.items.some((item) => item.kind === 'stay');
}

/** What the signs, the borders and the colours of the blocks say. */
function Legend() {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-wrap items-center gap-2 pb-2" aria-label={t('events:gates.board.legend')}>
      {Object.entries(STATES).map(([state, { Icon, look }]) => (
        <li key={state} className={`flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs ${look}`}>
          <Icon aria-hidden className="size-3" />
          {t(`events:gates.board.states.${state}`)}
        </li>
      ))}
    </ul>
  );
}

interface Drawing {
  readonly layout: BoardLayout;
  readonly startsAtUtc: string;
  readonly flightHref: (slotId: number) => string;
  readonly closureHref: (closureId: number) => string;
}

/** The hours across and the stands down, in a box that scrolls both ways with the names and the hours always in sight. */
function Hours({ label, rows, ...drawing }: Drawing & { label: string; rows: readonly BoardRow[] }) {
  const { t } = useTranslation();
  const moment = useMoment();
  const { from, to, hours } = drawing.layout;
  const severalDays = !onSameDay(iso(from), iso(to - 1), moment);

  return (
    <div
      role="region"
      aria-label={label}
      className="border-border bg-card isolate max-h-[70vh] overflow-auto rounded border print:max-h-none print:overflow-visible"
      style={{ scrollPadding: `3rem 1rem 1rem ${NAMES_REM + 1}rem` }}
    >
      <div
        className="min-w-(--board-width) print:min-w-0"
        style={{ '--board-width': `${NAMES_REM + hours.length * HOUR_REM}rem` } as CSSProperties}
      >
        {/* Every block says its own hours: read out, a line of them alone says nothing. */}
        <div aria-hidden className="border-border bg-card sticky top-0 z-30 flex border-b text-xs">
          <div
            className="border-border bg-card text-muted-foreground sticky left-0 z-10 flex shrink-0 items-end border-r px-2 py-1"
            style={{ width: `${NAMES_REM}rem` }}
          >
            {t('events:gates.board.utc')}
          </div>
          {hours.map((hour, index) => (
            <div
              key={hour}
              className="border-border text-muted-foreground flex min-w-0 flex-1 flex-col justify-end border-l px-1 py-1 whitespace-nowrap first-of-type:border-l-0"
            >
              {/* Which day it is, where it starts: an event past midnight has two of the same hour, and one of two days more. */}
              {severalDays && (index === 0 || !onSameDay(iso(hour), iso(hours[index - 1]!), moment)) ? (
                <strong className="text-foreground">{moment(iso(hour), { time: false })}</strong>
              ) : null}
              {moment(iso(hour), { date: false })}
            </div>
          ))}
        </div>
        <ol>
          {rows.map((row) => (
            <StandRow key={row.name} row={row} {...drawing} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function StandRow({ row, ...drawing }: Drawing & { row: BoardRow }) {
  const { t } = useTranslation();
  const { stand } = row;
  const { hours } = drawing.layout;
  const closed = stand?.closed === true;
  const known =
    stand === null
      ? t('events:gates.board.notAStand')
      : [
          stand.size ?? '—',
          ...(stand.use === null ? [] : [t(`events:stands.options.use.${stand.use}`)]),
        ].join(' · ');

  return (
    <li className="border-border flex border-b last:border-b-0">
      <div
        className="border-border bg-card sticky left-0 z-20 flex shrink-0 flex-col justify-center border-r px-2 text-xs"
        style={{ width: `${NAMES_REM}rem` }}
      >
        <strong className="truncate text-sm" title={row.name}>
          {row.name}
        </strong>
        {closed ? (
          <Word Icon={Lock}>{t('events:gates.board.states.Closed')}</Word>
        ) : (
          <span className="text-muted-foreground truncate" title={known}>
            {known}
          </span>
        )}
      </div>
      <div
        className="relative min-w-0 flex-1"
        style={{
          height: `${row.lanes * LANE_REM}rem`,
          backgroundImage: `repeating-linear-gradient(to right, var(--border) 0 1px, transparent 1px ${100 / hours.length}%)`,
        }}
      >
        {closed ? <Hatch style={{ left: 0, right: 0 }} /> : null}
        {row.items.map((item) =>
          item.kind === 'closure' ? (
            <Hatch key={`hatch-${item.closure.id}`} style={across(item, drawing.layout)} />
          ) : null,
        )}
        {row.items.map((item) =>
          item.kind === 'closure' ? (
            <ClosureBlock key={`closure-${item.closure.id}`} item={item} {...drawing} />
          ) : (
            <StayBlock key={item.flights[0]!.slotId} item={item} {...drawing} />
          ),
        )}
      </div>
    </li>
  );
}

/** The whole height of the stand while it is closed, behind the flights that are on it all the same. */
function Hatch({ style }: { style: CSSProperties }) {
  return (
    <div aria-hidden className="absolute inset-y-0 opacity-40" style={{ ...style, backgroundImage: HATCH }} />
  );
}

/** A block at its hours and on its line. Its words need the room of `LEAST_MINUTES`: under a shorter one, a strip as long as its hours. */
function Block({
  item,
  layout,
  state,
  children,
}: {
  item: BoardItem;
  layout: BoardLayout;
  state: State;
  children: React.ReactNode;
}) {
  const flights = item.kind === 'stay' ? item.flights.length : 1;
  const least = (flights * HOUR_REM * LEAST_MINUTES) / 60;

  return (
    <div
      className="absolute p-px"
      style={{
        ...across(item, layout),
        top: `${item.lane * LANE_REM}rem`,
        height: `${LANE_REM}rem`,
      }}
    >
      <div
        className={`relative flex h-full overflow-hidden rounded border text-xs leading-tight ${STATES[state].look}`}
        style={{ minWidth: `calc(${least}rem - 2px)` }}
      >
        {children}
      </div>
      {item.to - item.from < flights * LEAST_MINUTES * 60_000 ? (
        <span aria-hidden className="bg-foreground absolute inset-x-px bottom-0 h-1" />
      ) : null}
    </div>
  );
}

const LINK =
  'focus-visible:ring-ring flex min-w-0 flex-1 flex-col justify-center rounded px-0.5 hover:underline focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset';

/** One stay: a flight, or an arrival at its start and the departure at its end, each a link to its own gate. */
function StayBlock({ item, layout, startsAtUtc, flightHref }: Drawing & { item: BoardStay }) {
  const states = item.flights.map(stateOf);
  const state = STAY_STATES.find((candidate) => states.includes(candidate)) ?? 'Confirmed';

  return (
    <Block item={item} layout={layout} state={state}>
      {item.flights.map((flight, index) => (
        <FlightLink
          key={flight.slotId}
          flight={flight}
          state={states[index]!}
          startsAtUtc={startsAtUtc}
          href={flightHref(flight.slotId)}
          className={index === 0 ? '' : 'items-end text-right'}
        />
      ))}
    </Block>
  );
}

function FlightLink({
  flight,
  state,
  startsAtUtc,
  href,
  className,
}: {
  flight: GateFlightDto;
  state: State;
  startsAtUtc: string;
  href: string;
  className: string;
}) {
  const { t } = useTranslation();
  const moment = useMoment();
  const lines = gateLines(flight, t, moment, startsAtUtc);
  const { Icon } = STATES[state];
  const said = [
    lines.flight,
    t('events:gates.board.taken', {
      stand: flight.stand,
      hours: hoursText(flight.occupiesFromUtc, flight.occupiesToUtc, startsAtUtc, moment),
    }),
    ...(flight.origin === null ? [] : [t(`events:gates.board.states.${flight.origin}`)]),
    ...about(lines),
  ].join(' · ');

  return (
    <RouterAnchor href={href} aria-label={said} title={said} className={`${LINK} ${className}`}>
      <span className="max-w-full truncate font-semibold">{`${arrow(flight)} ${lines.flight}`}</span>
      <Word Icon={Icon}>{t(`events:gates.board.states.${state}`)}</Word>
    </RouterAnchor>
  );
}

function ClosureBlock({ item, layout, closureHref }: Drawing & { item: BoardClosure }) {
  const { t } = useTranslation();
  const moment = useMoment();
  const { closure } = item;
  const said = [
    t('events:gates.board.closed', { stand: closure.stand, hours: closureHours(closure, t, moment) }),
    closure.note,
  ]
    .filter((part) => part !== null && part !== '')
    .join(' · ');

  return (
    <Block item={item} layout={layout} state="Closed">
      <RouterAnchor
        href={closureHref(closure.id)}
        aria-label={said}
        title={said}
        className={`${LINK} bg-card max-w-fit`}
      >
        <Word Icon={Lock}>{t('events:gates.board.states.Closed')}</Word>
        {closure.note === null || closure.note === '' ? null : (
          <span className="max-w-full truncate">{closure.note}</span>
        )}
      </RouterAnchor>
    </Block>
  );
}

function Word({ Icon, children }: { Icon: LucideIcon; children: string }) {
  return (
    <span className="flex max-w-full items-center gap-0.5 text-[0.6875rem]">
      <Icon aria-hidden className="size-3 shrink-0" />
      <span className="truncate">{children}</span>
    </span>
  );
}

/** The flights nobody gave a gate, by the hour: what is left to do, under the holes it may go in. */
function WithoutGate({
  flights,
  startsAtUtc,
  flightHref,
}: Pick<Drawing, 'startsAtUtc' | 'flightHref'> & { flights: readonly GateFlightDto[] }) {
  const { t } = useTranslation();
  const moment = useMoment();
  const id = useId();

  if (flights.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={id} className="flex flex-col gap-2">
      <h3 id={id} className="text-sm font-semibold">
        {t('events:gates.board.withoutGate', { count: flights.length })}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {flights.map((flight) => {
          const lines = gateLines(flight, t, moment, startsAtUtc);
          const said = [lines.flight, `${lines.at} UTC`, ...about(lines)].join(' · ');

          return (
            <li key={flight.slotId}>
              <RouterAnchor
                href={flightHref(flight.slotId)}
                aria-label={said}
                title={said}
                className="border-border bg-card focus-visible:ring-ring flex items-center gap-1.5 rounded border px-2 py-1 text-xs hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="text-muted-foreground">{lines.at}</span>
                <span className="font-semibold">{`${arrow(flight)} ${lines.flight}`}</span>
                {flight.size === null ? null : <span className="text-muted-foreground">{flight.size}</span>}
              </RouterAnchor>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What is said of a flight after its name and its hours. */
function about(lines: ReturnType<typeof gateLines>): readonly string[] {
  return [lines.movement, lines.aircraft, lines.stays, ...lines.alerts].filter((part) => part !== '');
}

function stateOf(flight: GateFlightDto): State {
  return flight.warnings.length > 0 ? 'Warning' : (flight.origin ?? 'Confirmed');
}

/** Coming in, or going out. */
function arrow(flight: GateFlightDto): string {
  return flight.isArrival ? '↓' : '↑';
}

/** Two hours without their day while they are of the day the event starts. */
function hoursText(
  from: string,
  to: string,
  startsAtUtc: string,
  moment: ReturnType<typeof useMoment>,
): string {
  return onSameDay(from, startsAtUtc, moment) && onSameDay(from, to, moment)
    ? `${moment(from, { date: false })} – ${moment(to, { date: false })}`
    : intervalText(from, to, moment);
}

function across({ from, to }: BoardItem, layout: BoardLayout): CSSProperties {
  const all = layout.to - layout.from;

  return { left: `${((from - layout.from) / all) * 100}%`, width: `${((to - from) / all) * 100}%` };
}

function iso(moment: number): string {
  return new Date(moment).toISOString();
}
