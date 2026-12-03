import { Button, Input, Subtle, Textarea } from '@ivao/atmosphere-react';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFormContext, useWatch } from 'react-hook-form';

import { LocaleTabs } from './LocaleTabs';
import { MarkdownField } from './MarkdownField';
import type { Suggestion } from './schema';
import {
  privacySeen,
  rememberPrivacySeen,
  translateField,
  useTranslationOffer,
  type FieldToTranslate,
} from './translation';
import { describeProblem } from './useProblemDetails';

/**
 * One translated field, a tab per language of the division. A field is a single JSON column and
 * never a row per language (plan §16.1), so what is on screen is one value with several entries.
 *
 * The frame — the tabs and the badge that says a language is still empty — is `LocaleTabs`, which
 * a translated *object* uses too. What belongs to a translated string, and lives here, is the copy
 * button: the common case is a coordinator writing the Italian first and wanting the English to
 * start from it rather than from nothing. Next to it, where the installation offers it and the member
 * holds `Content.Translate`, the translate button (design of phase 7, §4.1): the other language's text
 * goes to the service, the translation comes back into this one, and whoever writes reads it before
 * saving. A refusal leaves the field as it was.
 */
export function LocaleFields({
  path,
  label,
  hint,
  locales,
  multiline,
  markdown = false,
  addresses,
  error,
}: {
  path: string;
  label: string;
  /** The sentence under the field, when `<ns>.hints.<path>` exists. See `SchemaForm`. */
  hint?: string | undefined;
  locales: readonly string[];
  multiline: boolean;
  /** A text the renderer draws as Markdown, and so a box with the formatting bar (`FieldMeta.markdown`). */
  markdown?: boolean;
  /** What the link of that bar offers. */
  addresses?: readonly Suggestion[] | undefined;
  error: string | undefined;
}) {
  const { t, i18n } = useTranslation();
  const { register, control, setValue } = useFormContext();
  const value = (useWatch({ control, name: path }) ?? {}) as Record<string, string>;
  const offered = useTranslationOffer();

  // What leaves the hub is said next to the button until the member has pressed it once (§4.5); then it stays in its title.
  const [privacyToSay, setPrivacyToSay] = useState(() => !privacySeen());

  const translation = useMutation({
    mutationFn: translateField,
    onSuccess: (translated, asked) => {
      setValue(`${path}.${asked.to}`, translated, { shouldDirty: true, shouldValidate: true });
      rememberPrivacySeen();
      setPrivacyToSay(false);
    },
  });

  // "it" reads "Italian" to an English speaker and "italiano" to an Italian one: the browser owns
  // that table, so the division does not carry a name for every language it might add.
  const names = new Intl.DisplayNames([i18n.language], { type: 'language' });
  const nameOf = (locale: string) => names.of(locale) ?? locale;

  const written = (locale: string) => (value[locale] ?? '').trim().length > 0;

  return (
    <LocaleTabs
      label={label}
      hint={hint}
      locales={locales}
      isWritten={written}
      error={error}
      renderContent={(locale) => {
        const sources = locales.filter((other) => other !== locale && written(other));
        const asked: FieldToTranslate | undefined = translation.variables;
        // The answer of a request belongs to the tab it was asked for: another tab neither waits for it nor shows its refusal.
        const here = asked?.to === locale;
        const problem = here ? describeProblem(translation.error, t, i18n.language) : null;

        return (
          <>
            {markdown ? (
              <MarkdownField name={`${path}.${locale}`} addresses={addresses} />
            ) : multiline ? (
              <Textarea id={`${path}.${locale}`} rows={6} {...register(`${path}.${locale}`)} />
            ) : (
              <Input id={`${path}.${locale}`} {...register(`${path}.${locale}`)} />
            )}

            <div className="flex flex-wrap gap-2">
              {sources.map((other) => (
                <Button
                  key={other}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setValue(`${path}.${locale}`, value[other] ?? '', {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                >
                  {t('form.copyFrom', { language: nameOf(other) })}
                </Button>
              ))}
              {offered &&
                sources.map((other) => (
                  <Button
                    key={`translate-${other}`}
                    type="button"
                    variant="ghost"
                    size="sm"
                    title={t('form.translate.privacy')}
                    disabled={translation.isPending}
                    onClick={() =>
                      translation.mutate({ text: value[other] ?? '', from: other, to: locale, markdown })
                    }
                  >
                    {translation.isPending && here && asked.from === other
                      ? t('form.translate.pending')
                      : t('form.translate.from', { language: nameOf(other) })}
                  </Button>
                ))}
            </div>

            {offered && sources.length > 0 && privacyToSay && <Subtle>{t('form.translate.privacy')}</Subtle>}
            {problem !== null && (
              <p role="alert" className="text-destructive text-sm">
                {problem}
              </p>
            )}
          </>
        );
      }}
    />
  );
}
