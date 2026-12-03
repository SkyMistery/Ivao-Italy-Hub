import { useMemo, useState, type ReactNode } from 'react';

import { OfferContext, privacySeen, rememberPrivacySeen, type LoadMarkdownTrip } from './translation';

/**
 * Whether the forms below offer «Translate from …», and how a Markdown field's trip is loaded: given once at the root — as
 * `DivisionTitle` gives the division's name —, so that every form of the hub knows without each screen passing it down.
 * `loadTrip` is `null` when the button is not offered (`offersTranslation`). A field reads it with `useTranslationOffer`.
 *
 * The privacy sentence is one state for every field: once the member has translated, no field says it again.
 */
export function TranslationOffer({
  loadTrip,
  children,
}: {
  loadTrip: LoadMarkdownTrip | null;
  children: ReactNode;
}) {
  const [privacyToSay, setPrivacyToSay] = useState(() => !privacySeen());

  const offer = useMemo(
    () =>
      loadTrip === null
        ? null
        : {
            loadTrip,
            privacyToSay,
            sayPrivacyNoMore: () => {
              rememberPrivacySeen();
              setPrivacyToSay(false);
            },
          },
    [loadTrip, privacyToSay],
  );

  return <OfferContext.Provider value={offer}>{children}</OfferContext.Provider>;
}
