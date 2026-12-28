import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';
import { useState } from 'react';

import type { Suggestion } from '../../../shared/forms';
import { airportSuggestionsQuery, standAirportQuery } from '../api';
import { standAirportSearchSchema } from '../schemas';

/** Where the stands of the airports live in the back office (8.3). */
export const STANDS = '/staff/events/stands';

/** An address of the stands, about this airport when there is one. */
export function about(path: string, airport: string | undefined): string {
  return airport === undefined || airport === '' ? path : `${path}?airport=${encodeURIComponent(airport)}`;
}

/** The airports a field offers while somebody types, with the ones it already holds: a closed field would put those back. */
export function useAirportSuggestions(current: string) {
  const [typed, setTyped] = useState(current);
  const airports = useQuery({ ...airportSuggestionsQuery(typed), placeholderData: keepPreviousData });
  const offered = (airports.data ?? []).map((airport): Suggestion => ({
    value: airport.icao,
    label: `${airport.icao} — ${airport.name}`,
  }));

  return {
    suggestions:
      current === '' || offered.some((airport) => airport.value === current)
        ? offered
        : [{ value: current, label: current }, ...offered],
    onSuggestSearch: (_field: string, text: string) => setTyped(text),
    suggestSearching: airports.isFetching,
  };
}

/** The airport in the address of the page, and what the server says of it. */
export function useStandAirport() {
  const icao = standAirportSearchSchema.parse(useSearch({ strict: false })).airport ?? '';
  const airport = useQuery({ ...standAirportQuery(icao), enabled: icao !== '' }).data;

  return { icao, airport: icao === '' ? undefined : airport };
}
