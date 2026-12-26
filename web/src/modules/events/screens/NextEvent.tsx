import { CardRoot, H2, Lead } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { bootstrapQuery } from '../../../features/me/queries';
import { mediaFileUrl } from '../../../shared/api/mediaUrl';
import { useLocalized } from '../../../shared/i18n/useLocalized';
import { useMoment } from '../../../shared/i18n/useMoment';

import { BookingOpening } from './BookingOpening';
import { untilStart } from './bookingTimes';
import { eventHref, type EventCard } from './cards';
import { CardAirports, CardBadges, CardFacts, EventWhen } from './EventCards';

/**
 * The next event, large, at the top of `/events` (design 15 §7, phase 8.1): its banner, how long until it starts, the title, the
 * summary, when, where, and its bookings — counted down to until they open, then the slots still free. An event without a banner has
 * the same head without the picture. Which event it is, `nextEvent` says: the soonest the filters leave, one in progress included,
 * never a cancelled one.
 *
 * Written with Atmosphere's pieces and the cards' own, as the head of a tour is: the core's `Hero` takes no picture. The title is the
 * link, stretched over the whole head, so that a tap anywhere opens the event and a screen reader hears its name and not a count down.
 */
export function NextEvent({ card, mine, onOpen }: { card: EventCard; mine: boolean; onOpen: () => void }) {
  const read = useLocalized();
  const { data: bootstrap } = useQuery(bootstrapQuery);
  const timezone = bootstrap?.division.timezone;
  const summary = read(card.summary);

  return (
    <article>
      {/* Beside the picture only where the column has room for both; the widths are measured on it, as the cards' are. A grid and not
          `flex-col` turned to a row: Atmosphere's stylesheet comes after ours and says `.flex-col` again, over the wide one. */}
      <CardRoot
        className={`focus-within:ring-ring relative grid overflow-hidden focus-within:ring-2 ${card.bannerMediaId === null ? '' : '@view-md:grid-cols-[3fr_2fr]'}`}
      >
        {card.bannerMediaId === null ? null : (
          <img
            src={mediaFileUrl(card.bannerMediaId)}
            alt=""
            className="bg-muted aspect-video h-full w-full object-cover"
          />
        )}
        <div className="flex min-w-0 flex-col justify-center gap-3 p-6">
          <StartsIn startsAtUtc={card.startsAtUtc} timezone={timezone} />
          <span className="flex flex-wrap items-center gap-2">
            <CardBadges card={card} mine={mine} state={card.state !== 'InProgress'} />
          </span>
          <H2 className="mt-0 pb-0 text-3xl">
            <RouterAnchor href={eventHref(card.slug)} className="outline-none after:absolute after:inset-0">
              {read(card.title)}
            </RouterAnchor>
          </H2>
          {summary === '' ? null : <Lead>{summary}</Lead>}
          <EventWhen startsAtUtc={card.startsAtUtc} endsAtUtc={card.endsAtUtc} timezone={timezone} />
          <CardAirports card={card} />
          {card.state !== 'Announced' || card.bookingOpensAtUtc === null ? null : (
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              {/* A card is never of a cancelled event here: the badge asks, and the answer is none. */}
              <BookingOpening
                event={{
                  bookingOpensAtUtc: card.bookingOpensAtUtc,
                  cancelledAt: null,
                  endsAtUtc: card.endsAtUtc,
                }}
                timezone={timezone}
                onOpen={onOpen}
              />
            </span>
          )}
          <CardFacts card={card} />
        </div>
      </CardRoot>
    </article>
  );
}

/**
 * How long until the event starts, in the words of a person (§7): «In progress», «Today at 18:00 LT», «Tomorrow», «In 6 days». The days
 * are the division's, and so is the hour of today — the line under the title says both times whole. Read again every minute, so that a
 * page left open says the truth.
 */
function StartsIn({ startsAtUtc, timezone }: { startsAtUtc: string; timezone: string | undefined }) {
  const { t } = useTranslation();
  const moment = useMoment();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (timezone === undefined) {
    return null;
  }

  const until = untilStart(startsAtUtc, now, timezone);
  const words = {
    running: () => t('events:public.next.running'),
    today: () =>
      t('events:public.next.today', { at: moment(startsAtUtc, { timeZone: timezone, date: false }) }),
    tomorrow: () => t('events:public.next.tomorrow'),
    days: () => t('events:public.next.inDays', { count: until.days }),
  };

  return (
    <p className="font-head text-primary text-xl font-semibold dark:text-inherit">{words[until.when]()}</p>
  );
}
