import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { LOCALE_COOKIE } from '../../app/i18n';
import { api, unwrap } from '../api/client';

/**
 * Which language is chosen, how to choose another, and what each is called: `LocaleSwitcher` and
 * the site's «Menu» on a narrow screen (note 2026-10-24-il-menu-del-sito-sul-telefono) draw the same
 * choice, so they share this rather than each remembering the cookie and the member's locale.
 */
export function useLocaleChoice(locales: readonly string[], signedIn: boolean) {
  const { i18n } = useTranslation();

  const remember = useMutation({
    mutationFn: async (locale: string) => {
      unwrap(await api.PUT('/api/me/locale', { body: { locale } }));
    },
  });

  // The browser owns the names of languages, so the division does not have to carry one per
  // language it might add. It is not what the switcher *shows* — codes — but it is still
  // what it is called, which is what somebody reading with a screen reader gets.
  const names = new Intl.DisplayNames([i18n.language], { type: 'language' });
  const current = locales.find((locale) => i18n.language.startsWith(locale)) ?? locales[0];

  const choose = (locale: string) => {
    void i18n.changeLanguage(locale);
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    if (signedIn) {
      remember.mutate(locale);
    }
  };

  return { current, choose, nameOf: (locale: string) => names.of(locale) ?? locale };
}
