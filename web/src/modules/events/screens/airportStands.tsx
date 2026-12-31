import { H2 } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { gateBoardQuery, type GateAirportDto, type GateEventDto } from '../api';
import type { GatesSearch } from '../schemas';

import { closureHref, gateHref } from './gatePaths';
import { StandBoard } from './StandBoard';

/** The list of the flights under the board, which says everything the board does. */
export const FLIGHTS = 'gates-flights';

/**
 * The board of the stands of an airport of an event, above the list of its flights (design of phase 8, §6; 8.5): what `StandBoard` is handed
 * on this page. The answer is the one the list reads, asked once.
 *
 * Under 768 pixels of window it is not there, and the list is: the same facts by the hour. ⚠️ `max-md:hidden` on an element that says
 * nothing else of how it is laid out: Atmosphere's stylesheet comes after Tailwind's and would win with its own `flex`
 * (`docs/UI-GUIDELINES.md`, «hidden sm:block»).
 */
export function AirportStands({
  event,
  airport,
  search,
  onSearchChange,
}: {
  event: GateEventDto;
  airport: GateAirportDto;
  search: GatesSearch;
  onSearchChange: (patch: Partial<GatesSearch>) => void;
}) {
  const { t } = useTranslation();
  const { data } = useQuery(gateBoardQuery(event.id, airport.icao));

  // Nothing to draw a board of: the list says so, and the notice above it why.
  if (data === undefined || (data.stands.length === 0 && data.flights.length === 0)) {
    return null;
  }

  return (
    <div className="max-md:hidden">
      <div className="flex flex-col gap-4">
        <H2>{t('events:gates.board.heading')}</H2>
        <a href={`#${FLIGHTS}`} className="text-sm underline not-focus:sr-only">
          {t('events:gates.board.skip')}
        </a>
        <StandBoard
          icao={airport.icao}
          data={data}
          event={event}
          filters={search}
          onFilter={onSearchChange}
          flightHref={(slotId) => gateHref(event.id, slotId, airport.icao, search)}
          closureHref={(closureId) => closureHref(event.id, closureId, airport.icao, search)}
        />
      </div>
    </div>
  );
}
