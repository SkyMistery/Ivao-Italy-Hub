import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useCallback, useState } from 'react';

import type { Suggestion } from '../../../shared/forms';
import { airportSuggestionsQuery } from '../api';
import { standAirportSearchSchema } from '../schemas';

/** Where the stands of the airports live in the back office (8.3). */
export const STANDS = '/staff/events/stands';

/** An address of the stands, about this airport when there is one. */
export function about(path: string, airport: string | undefined): string {
  return airport === undefined || airport === '' ? path : `${path}?airport=${encodeURIComponent(airport)}`;
}

/** The airport in the address, as the server spells it; empty when there is none. */
export function useAskedAirport(): string {
  return (
    standAirportSearchSchema
      .parse(useSearch({ strict: false }))
      .airport?.trim()
      .toUpperCase() ?? ''
  );
}

/**
 * A closed field of airports: what it offers while somebody types, and which airport it holds.
 *
 * ⚠️ What is in the box is a search until the server has offered it, so `chosen` is the last whole code that was offered, and `settled`
 * whether the box says that one. The two part while somebody types: the form reports what is written 150 ms after the last key, the server
 * is asked 300 ms after it, and its answer comes later still, with nothing written since — so the box is compared at every draw, and not
 * when it changes. Whoever works on `chosen` does so only while `settled`: the box must never say one airport and the page do another.
 *
 * `held` is the airport the field opened with. It is offered too, or a closed field would put it back; never what is being typed, which
 * would then offer itself.
 */
export function useAirportField(held: string) {
  const [typed, setTyped] = useState(held);
  const [written, setWritten] = useState(held);
  const [chosen, setChosen] = useState(held);
  const airports = useQuery({ ...airportSuggestionsQuery(typed), placeholderData: keepPreviousData });

  const offered = (airports.data ?? []).map((airport): Suggestion => ({
    value: airport.icao,
    label: `${airport.icao} — ${airport.name}`,
  }));
  const suggestions =
    held === '' || offered.some((airport) => airport.value === held)
      ? offered
      : [{ value: held, label: held }, ...offered];

  // Adjusted while rendering, as React asks: an effect would draw the page once with the airport before.
  if (written !== chosen && suggestions.some((airport) => airport.value === written)) {
    setChosen(written);
  }

  return {
    chosen,
    settled: written === chosen,
    onWritten: setWritten,
    suggestions,
    onSuggestSearch: (_field: string, text: string) => setTyped(text),
    suggestSearching: airports.isFetching,
  };
}

/**
 * The airport of the address, and the way to change it from the page. `born` counts the times the address moved without the page asking —
 * a link, the browser's «back» —: a field holds what it opened with, so the page is drawn again from the address then, and only then.
 */
export function useAirportOfTheAddress() {
  const asked = useAskedAirport();
  const navigate = useNavigate();
  const [seen, setSeen] = useState({ asked, ours: asked, born: 0 });

  if (seen.asked !== asked) {
    setSeen({ asked, ours: asked, born: asked === seen.ours ? seen.born : seen.born + 1 });
  }

  const choose = useCallback(
    (airport: string) => {
      setSeen((current) => ({ ...current, ours: airport }));
      void navigate({ search: { airport } as never, to: '.', replace: true });
    },
    [navigate],
  );

  return { asked, choose, born: seen.born };
}
