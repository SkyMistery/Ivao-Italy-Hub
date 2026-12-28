import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { SchemaForm } from '../../../shared/forms';
import { Notice } from '../../../shared/ui';
import type { StandAirportDto } from '../api';
import { standAirportSchema } from '../schemas';

import { useAirportSuggestions } from './standPaths';

/**
 * The airport the pages of the stands are about (8.3): chosen among the ones the hub knows, kept in the address, and said with its FIR —
 * and, when the reader does not write its stands, why. The network gives some airports no FIR: there the staff of a FIR write nothing and
 * the events department does, which is a thing to say and not a button that fails.
 */

/** The field that chooses the airport of the page: the address follows it, so a reload and a link land on the same one. */
export function StandAirportChoice({ icao }: { icao: string }) {
  const navigate = useNavigate();
  const { suggestions, onSuggestSearch, suggestSearching } = useAirportSuggestions(icao);

  return (
    <div className="max-w-md">
      <SchemaForm
        schema={standAirportSchema(suggestions)}
        defaults={{ airport: icao }}
        locales={[]}
        labels="events:stands"
        onSuggestSearch={onSuggestSearch}
        suggestSearching={suggestSearching}
        onChange={({ airport }) => {
          // Only a whole code is an airport: what is being typed is not one yet.
          if (
            airport !== icao &&
            (airport === '' || suggestions.some((offered) => offered.value === airport))
          ) {
            void navigate({
              search: (airport === '' ? {} : { airport }) as never,
              to: '.',
              replace: true,
            });
          }
        }}
      />
    </div>
  );
}

/** The airport and its FIR in a line, and whose its stands are when they are not the reader's to write. */
export function StandAirportHead({ airport }: { airport: StandAirportDto }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-sm">
        {airport.fir === null
          ? t('events:stands.airportWithoutFir', { icao: airport.icao, name: airport.name })
          : t('events:stands.airportOfFir', { icao: airport.icao, name: airport.name, fir: airport.fir })}
      </p>
      {airport.canEdit ? null : (
        <Notice
          tone="info"
          title={
            airport.fir === null
              ? t('events:stands.noFir', { icao: airport.icao })
              : t('events:stands.otherFir', { icao: airport.icao, fir: airport.fir })
          }
        />
      )}
    </div>
  );
}
