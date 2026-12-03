import { Button, Input, Subtle, Textarea } from '@ivao/atmosphere-react';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFormContext, useWatch } from 'react-hook-form';

import { ConfirmDialog } from '../ui/ConfirmDialog';

import { LocaleTabs } from './LocaleTabs';
import { MarkdownField } from './MarkdownField';
import type { Suggestion } from './schema';
import { translateField, useTranslationOffer, type FieldToTranslate } from './translation';
import { describeProblem } from './useProblemDetails';

/** A field asked for, with what its target held when the member pressed: an answer to a field changed since is left out. */
type Asked = FieldToTranslate & { readonly before: string };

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
 * saving. Over a language already written it asks first, since it takes that text's place; copying
 * does not. A refusal leaves the field as it was, and so does an answer that arrives after the member has
 * written in that language meanwhile: what they wrote wins, and the field says the translation was left out.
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
  const { register, control, setValue, getValues } = useFormContext();
  const value = (useWatch({ control, name: path }) ?? {}) as Record<string, string>;
  const offer = useTranslationOffer();

  // The language whose answer was left out because the member wrote there while it was coming.
  const [leftOut, setLeftOut] = useState<string | null>(null);

  const translation = useMutation({
    mutationFn: async (asked: Asked) => {
      if (offer === null) {
        throw new Error('Translation is not offered here.');
      }
      return translateField(asked, offer.loadTrip);
    },
    onMutate: () => setLeftOut(null),
    onSuccess: (translated, asked) => {
      offer?.sayPrivacyNoMore();
      const target = `${path}.${asked.to}`;
      if (((getValues(target) as string | undefined) ?? '') !== asked.before) {
        setLeftOut(asked.to);
        return;
      }
      setValue(target, translated, { shouldDirty: true, shouldValidate: true });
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
        const asked: Asked | undefined = translation.variables;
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
              {offer !== null &&
                sources.map((other) => {
                  const translate = () =>
                    translation.mutate({
                      text: value[other] ?? '',
                      from: other,
                      to: locale,
                      markdown,
                      before: value[locale] ?? '',
                    });
                  const text =
                    translation.isPending && here && asked.from === other
                      ? t('form.translate.pending')
                      : t('form.translate.from', { language: nameOf(other) });

                  // Over a language already written the translation asks first (Carmine on #568): it takes the text's
                  // place. Over an empty one there is nothing to lose, and it goes at once.
                  return written(locale) ? (
                    <ConfirmDialog
                      key={`translate-${other}`}
                      triggerText={text}
                      title={t('form.translate.replace.title', { language: nameOf(locale) })}
                      description={t('form.translate.replace.description', {
                        source: nameOf(other),
                        language: nameOf(locale),
                      })}
                      confirmText={t('form.translate.replace.confirm')}
                      disabled={translation.isPending}
                      onConfirm={translate}
                    >
                      {/* What leaves the hub, said where the member decides (§4.5): here the trigger has no title. */}
                      <Subtle>{t('form.translate.privacy')}</Subtle>
                    </ConfirmDialog>
                  ) : (
                    <Button
                      key={`translate-${other}`}
                      type="button"
                      variant="ghost"
                      size="sm"
                      title={t('form.translate.privacy')}
                      disabled={translation.isPending}
                      onClick={translate}
                    >
                      {text}
                    </Button>
                  );
                })}
            </div>

            {offer !== null && sources.length > 0 && offer.privacyToSay && (
              <Subtle>{t('form.translate.privacy')}</Subtle>
            )}
            {leftOut === locale && <Subtle role="status">{t('form.translate.leftOut')}</Subtle>}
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
