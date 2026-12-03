import type { ReactNode } from 'react';

import { OfferContext } from './translation';

/**
 * Whether the forms below offer «Translate from …»: `offersTranslation` of the bootstrap, given once at the root — as
 * `DivisionTitle` gives the division's name —, so that every form of the hub knows without each screen passing it down.
 * A field reads it with `useTranslationOffer`.
 */
export function TranslationOffer({ offered, children }: { offered: boolean; children: ReactNode }) {
  return <OfferContext.Provider value={offered}>{children}</OfferContext.Provider>;
}
