import { Subtle } from '@ivao/atmosphere-react';
import { useMutation } from '@tanstack/react-query';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { registry } from '../../app/registry';
import type { Body } from '../../blocks';
import { translateFields, useTranslationOffer } from '../../shared/forms/translation';
import { describeProblem } from '../../shared/forms/useProblemDetails';
import { ConfirmDialog } from '../../shared/ui/ConfirmDialog';

import { missingInRow, missingTexts, type MissingText, type RowText } from './missingTexts';

/** A text asked for, with what came back for it. */
export interface Translated {
  readonly missing: MissingText;
  readonly text: string;
}

/**
 * «Translate what is missing» (design of phase 7, §4.6, answer 7 (a)): in the editor's bar, every text of the body — and the
 * row's own fields, its title and its summary, when the owner hands them over — still empty in the language on screen,
 * translated from the language that has it. Before it leaves, the dialog says how many fields and how many characters, and
 * what leaves the hub (§4.5); then as few requests as the limits allow (`translateFields`), and what comes back goes onto the
 * page as **one step** of the history, which the undo takes back whole.
 *
 * ⚠️ All or nothing: a refusal — the 503 of a service that does not translate, the 429 of the members' limit — leaves the
 * page as it was and says why, like the button of one field. And what was written while the answer was on its way wins:
 * a text no longer empty when it comes is left out, and the bar says how many were (`apply`, as `LocaleFields` does for one).
 */
export function TranslateMissing({
  body,
  locale,
  locales,
  rowTexts = [],
  disabled,
  apply,
}: {
  body: Body;
  /** The language on screen: the one the missing texts are written in. */
  locale: string;
  locales: readonly string[];
  rowTexts?: readonly RowText[] | undefined;
  disabled: boolean;
  /** Writes what came back, as one step, over the body and the row as they are by then; answers how many were left out. */
  apply: (translated: readonly Translated[], locale: string) => number;
}) {
  const { t, i18n } = useTranslation();
  const offer = useTranslationOffer();

  // Counted only while the dialog is open: the body changes at every keystroke, and nobody reads the count before.
  const [open, setOpen] = useState(false);
  const missing = useMemo(
    () =>
      open
        ? [
            ...missingInRow(rowTexts, locale, locales),
            ...missingTexts(body, locale, locales, registry.blocks),
          ]
        : [],
    [open, rowTexts, body, locale, locales],
  );

  const [leftOut, setLeftOut] = useState(0);
  // What the editor holds when the answer comes, not when the button was pressed.
  const latest = useRef(apply);
  useLayoutEffect(() => {
    latest.current = apply;
  });

  const translation = useMutation({
    mutationFn: async ({ asked, to }: { asked: readonly MissingText[]; to: string }) => {
      if (offer === null) {
        throw new Error('Translation is not offered here.');
      }
      const answers = await translateFields(
        asked.map(({ text, from, markdown }) => ({ text, from, to, markdown })),
        offer.loadTrip,
      );
      return latest.current(
        asked.map((entry, index) => ({ missing: entry, text: answers[index] ?? '' })),
        to,
      );
    },
    onMutate: () => setLeftOut(0),
    onSuccess: (left) => {
      offer?.sayPrivacyNoMore();
      setLeftOut(left);
    },
  });

  if (offer === null) {
    return null;
  }

  // As `LocaleFields` names them: the browser owns the names of the languages.
  const names = new Intl.DisplayNames([i18n.language], { type: 'language' });
  const nameOf = (code: string) => names.of(code) ?? code;
  const characters = missing.reduce((sum, entry) => sum + entry.text.length, 0);
  const sources = new Intl.ListFormat([i18n.language], { type: 'conjunction' }).format(
    [...new Set(missing.map((entry) => entry.from))].map(nameOf),
  );
  const problem = describeProblem(translation.error, t, i18n.language);

  return (
    <>
      <ConfirmDialog
        triggerText={
          translation.isPending ? t('form.translate.pending') : t('content.editor.translateMissing.button')
        }
        title={t('content.editor.translateMissing.title', { language: nameOf(locale) })}
        description={
          missing.length === 0
            ? t('content.editor.translateMissing.nothing', { language: nameOf(locale) })
            : t('content.editor.translateMissing.description', {
                count: missing.length,
                characters: characters.toLocaleString(i18n.language),
                sources,
              })
        }
        confirmText={t('content.editor.translateMissing.confirm')}
        confirmVariant="primary"
        confirmDisabled={missing.length === 0}
        disabled={disabled || translation.isPending}
        onOpenChange={setOpen}
        onConfirm={() => translation.mutate({ asked: missing, to: locale })}
      >
        {/* What leaves the hub, said where the member decides (§4.5). */}
        {missing.length === 0 ? null : <Subtle>{t('form.translate.privacy')}</Subtle>}
      </ConfirmDialog>
      {leftOut > 0 ? (
        <Subtle role="status">{t('content.editor.translateMissing.leftOut', { count: leftOut })}</Subtle>
      ) : null}
      {problem === null ? null : (
        <p role="alert" className="text-destructive text-sm">
          {problem}
        </p>
      )}
    </>
  );
}
