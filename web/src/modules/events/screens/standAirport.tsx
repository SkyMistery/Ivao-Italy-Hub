import { useQuery } from '@tanstack/react-query';
import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { ApiError } from '../../../shared/api/problem';
import { SchemaForm, describeProblem } from '../../../shared/forms';
import { Notice, PageShell } from '../../../shared/ui';
import { standAirportQuery, type StandAirportDto } from '../api';
import { standAirportSchema } from '../schemas';

import { STANDS, about, useAirportField, useAirportOfTheAddress } from './standPaths';

/**
 * The pages of the stands about one airport (8.3): the airport in its field, said with its FIR — and, when the reader does not write its
 * stands, why. The network gives some airports no FIR: there the staff of a FIR write nothing and the events department does, which is a
 * thing to say and not a button that fails.
 *
 * What is under the field is drawn only for a reader who writes the stands, and is out of reach while the field says something else: what is
 * pasted for one airport is never sent to another. It is hidden and not taken away, so that typing in the field and thinking again loses
 * nothing of what was pasted.
 */
export function StandAirportPage(page: AirportPage) {
  const { asked, choose, born } = useAirportOfTheAddress();
  return <PageOfAirport key={born} {...page} asked={asked} choose={choose} />;
}

interface AirportPage {
  title: string;
  description: string;
  /** What is done on the stands of the airport, drawn for whoever writes them. */
  children: (airport: StandAirportDto) => ReactNode;
}

function PageOfAirport({
  title,
  description,
  children,
  asked,
  choose,
}: AirportPage & { asked: string; choose: (airport: string) => void }) {
  const { t, i18n } = useTranslation();
  const field = useAirportField(asked);
  const { chosen } = field;
  const { data: airport, error } = useQuery({ ...standAirportQuery(chosen), enabled: chosen !== '' });

  // The address follows the field: a reload and a link land on the same airport.
  useEffect(() => {
    if (chosen !== asked) {
      choose(chosen);
    }
  }, [chosen, asked, choose]);

  const refusal =
    error instanceof ApiError && error.status === 404
      ? t('events:errors.airportUnknown')
      : describeProblem(error, t, i18n.language);

  return (
    <PageShell
      title={title}
      description={description}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:stands.title'), to: about(STANDS, chosen) },
        { label: title },
      ]}
    >
      <div className="flex flex-col gap-6">
        <div className="max-w-md">
          <SchemaForm
            schema={standAirportSchema(field.suggestions)}
            defaults={{ airport: asked }}
            locales={[]}
            labels="events:stands"
            onSuggestSearch={field.onSuggestSearch}
            suggestSearching={field.suggestSearching}
            onChange={(values) => field.onWritten(values.airport)}
          />
        </div>
        <div hidden={!field.settled}>
          <div className="flex flex-col gap-6">
            {refusal === null ? null : <Notice tone="error" title={refusal} />}
            {airport === undefined ? null : <StandAirportHead airport={airport} allowed={airport.canEdit} />}
            {airport === undefined || !airport.canEdit ? null : children(airport)}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

/**
 * The airport and its FIR in a line, and whose its stands are when what the page does with them is not the reader's to do: adding one goes by
 * the FIR of now, writing them all by the one they carry too.
 */
export function StandAirportHead({ airport, allowed }: { airport: StandAirportDto; allowed: boolean }) {
  const { t } = useTranslation();
  const { icao, name, fir } = airport;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-sm">
        {fir === null
          ? t('events:stands.airportWithoutFir', { icao, name })
          : t('events:stands.airportOfFir', { icao, name, fir })}
      </p>
      {allowed ? null : (
        <Notice
          tone="info"
          title={
            airport.movedFir
              ? t('events:stands.movedFir', { icao })
              : fir === null
                ? t('events:stands.noFir', { icao })
                : t('events:stands.otherFir', { icao, fir })
          }
        />
      )}
    </div>
  );
}
