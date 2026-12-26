import { Select } from '@ivao/atmosphere-react';

import { useLocaleChoice } from './localeChoice';

/**
 * Which language the hub is read in.
 *
 * Two things remember it, and on purpose (`useLocaleChoice`). The `hub.lang` cookie is the browser's
 * answer, and it is all an anonymous visitor has; `hub_users.locale` is the member's answer, written
 * by `PUT /api/me/locale`, and it follows them to another browser. Neither writes the other's
 * (design M0 §7.6).
 *
 * A visitor who is not signed in simply does not make the call, and nothing about the switcher
 * changes: the division decides which languages exist, not the session.
 */
export function LocaleSwitcher({ locales, signedIn }: { locales: readonly string[]; signedIn: boolean }) {
  const { current, choose, nameOf } = useLocaleChoice(locales, signedIn);

  return (
    // ⚠️ Codes and not names (Carmine, 10 September 2026: "less invasive, just the initials"). What
    // this control is worth on a page is one word — the language you are reading in — and "English"
    // spelled out took more room in the bar than the search, the theme and the account together.
    //
    // The full name does not disappear, it moves: `aria-label` carries it, so a screen reader still
    // says "Language: English" rather than reading two letters aloud. The names come from the
    // browser either way, so a division that adds a language adds nothing here.
    <Select
      {...(current === undefined ? {} : { value: current })}
      onValueChange={choose}
      aria-label={current === undefined ? undefined : nameOf(current)}
      className="uppercase"
      items={locales.map((locale) => ({ value: locale, label: locale.toUpperCase() }))}
    />
  );
}
