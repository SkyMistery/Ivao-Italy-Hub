import { Badge, CardRoot, H4, Subtle } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { Headset, Ticket } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { bootstrapQuery } from '../../../features/me/queries';
import { mediaFileUrl } from '../../../shared/api/mediaUrl';
import { useLocalized } from '../../../shared/i18n/useLocalized';
import { intervalText, useMoment } from '../../../shared/i18n/useMoment';
import { calendarKindColour } from '../../../shared/ui';

import { STATE_COLOURS, eventHref, type EventAirport, type EventCard } from './cards';

/**
 * The cards of the events (design M4 §7.1, §7.3, E4): the banner, the state and the kind, the title, the summary, when, the airports
 * by code and name, and what a pilot and a controller look for — the slots still free, controllers sought (design 15 §7, 8.1). Written once and drawn twice — by `/events` and by the block `events.eventList` — because they are the
 * same cards, and a second copy is a second thing to keep in step. A card is the same for whoever is looking. The page of an event
 * names the airports of its routes with the same `AirportName`; its head says when in two short lines of its own (`EventHead`). The next
 * event of `/events` is drawn large with the same pieces (`NextEvent`).
 *
 * `mine` are the events the reader has a part in, which `/events` marks; the block passes none.
 */

export function EventCards({
  cards,
  mine,
}: {
  cards: readonly EventCard[];
  mine?: ReadonlySet<number> | undefined;
}) {
  const read = useLocalized();
  const { data: bootstrap } = useQuery(bootstrapQuery);

  return (
    // Container queries on the column the cards stand in, at the widths of `sm` and `lg` (40 and 64 rem): the cards are also
    // a block, and a side band of 20 rem took three columns of them at 1700 pixels of window (phase 7, §5.4). On the
    // module's own screen the column is the layout's, the window less its padding, so the two and three columns arrive
    // 32 pixels of window later than they did (672 and 1056 instead of 640 and 1024).
    <div className="grid grid-cols-1 gap-6 @view-sm:grid-cols-2 @min-[64rem]:grid-cols-3">
      {cards.map((card) => {
        const summary = read(card.summary);

        return (
          <article key={card.id} className="h-full">
            <RouterAnchor href={eventHref(card.slug)} className="block h-full">
              <CardRoot className="flex h-full flex-col overflow-hidden">
                {card.bannerMediaId === null ? null : (
                  <img
                    src={mediaFileUrl(card.bannerMediaId)}
                    alt=""
                    className="bg-muted h-40 w-full object-cover"
                    loading="lazy"
                  />
                )}
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="flex flex-wrap items-center gap-2">
                    <CardBadges card={card} mine={mine?.has(card.id) ?? false} />
                  </span>
                  <H4>{read(card.title)}</H4>
                  {summary === '' ? null : <p className="text-muted-foreground">{summary}</p>}
                  <EventWhen
                    startsAtUtc={card.startsAtUtc}
                    endsAtUtc={card.endsAtUtc}
                    timezone={bootstrap?.division.timezone}
                  />
                  <CardAirports card={card} />
                  <CardFacts card={card} className="mt-auto pt-1" />
                </div>
              </CardRoot>
            </RouterAnchor>
          </article>
        );
      })}
    </div>
  );
}

/** The state of an event — unless something beside it says it already —, its kind, and that the reader has a part in it. */
export function CardBadges({
  card,
  mine,
  state = true,
}: {
  card: EventCard;
  mine: boolean;
  state?: boolean;
}) {
  const { t } = useTranslation();
  const read = useLocalized();
  const { data: bootstrap } = useQuery(bootstrapQuery);
  const kinds = bootstrap?.calendarKinds ?? [];

  return (
    <>
      {state ? (
        <Badge
          variant="flat"
          color={STATE_COLOURS[card.state] ?? 'gray'}
          text={t(`events:events.options.state.${card.state}`)}
        />
      ) : null}
      <Badge
        variant="flat"
        color={calendarKindColour(card.kind, kinds)}
        text={read(kinds.find((word) => word.key === card.kind)?.label) || card.kind}
      />
      {mine ? <Badge variant="flat" color="indigo" text={t('events:public.mine')} /> : null}
    </>
  );
}

/** Where an event is: its airports, one a line, or the whole division. */
export function CardAirports({ card }: { card: EventCard }) {
  const { t } = useTranslation();

  if (card.wholeDivision) {
    return <Subtle className="text-sm">{t('events:public.wholeDivision')}</Subtle>;
  }

  return card.airports.length === 0 ? null : (
    <ul className="flex flex-col text-sm">
      {card.airports.map((airport) => (
        <li key={airport.icao}>
          <AirportName airport={airport} />
        </li>
      ))}
    </ul>
  );
}

/** The slots a pilot may still take, or that they are all taken, and whether controllers are sought (8.1): the server's facts. */
export function CardFacts({ card, className = '' }: { card: EventCard; className?: string }) {
  const { t } = useTranslation();

  if (card.freeSlots === null && !card.seeksControllers) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${className}`}>
      {card.freeSlots === null ? null : (
        <span
          className={`inline-flex items-center gap-1.5 tabular-nums ${card.freeSlots === 0 ? 'text-muted-foreground' : 'font-semibold'}`}
        >
          <Ticket aria-hidden className="size-4" />
          {card.freeSlots === 0
            ? t('events:public.soldOut')
            : t('events:public.freeSlots', { count: card.freeSlots })}
        </span>
      )}
      {card.seeksControllers ? (
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Headset aria-hidden className="size-4" />
          {t('events:public.seeksControllers')}
        </span>
      ) : null}
    </div>
  );
}

/** An airport by its code and, when the hub knows it, by its name. */
export function AirportName({ airport }: { airport: EventAirport }) {
  return (
    <span>
      <span className="font-mono">{airport.icao}</span>
      {airport.name === null || airport.name === '' ? null : (
        <span className="text-muted-foreground"> · {airport.name}</span>
      )}
    </span>
  );
}

/**
 * When an event runs: in UTC, and under it where the division lives (docs/UI-GUIDELINES.md, «Times») — the hub is read by people
 * flying in one and organising in the other. The zone comes from the bootstrap; until it has come, UTC alone.
 */
export function EventWhen({
  startsAtUtc,
  endsAtUtc,
  timezone,
}: {
  startsAtUtc: string;
  endsAtUtc: string;
  timezone: string | undefined;
}) {
  const { t } = useTranslation();
  const moment = useMoment();

  return (
    <span className="flex flex-col leading-tight">
      <span className="font-semibold tabular-nums">
        {t('calendar.utc', { at: intervalText(startsAtUtc, endsAtUtc, moment) })}
      </span>
      {timezone === undefined ? null : (
        <Subtle className="tabular-nums">
          {t('calendar.local', { at: intervalText(startsAtUtc, endsAtUtc, moment, timezone) })}
        </Subtle>
      )}
    </span>
  );
}
