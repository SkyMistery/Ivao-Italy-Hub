import { createContext, useContext } from 'react';

import { holdsPermissionAnywhere, type Bootstrap } from '../api/bootstrap';
import { api, unwrap } from '../api/client';

/**
 * Translation on request (design of phase 7, §4.1–§4.5): «Translate from …» next to «Copy from …» under a translated field.
 * The text goes to the hub (`POST /api/translate`), the hub to the service, and the translation comes back into the field,
 * where whoever writes reads it before saving: a draft like any other.
 */

/** The permission that asks for a translation (design §4.3, answer 6 (c)): held on any department, used everywhere. */
export const TRANSLATE_PERMISSION = 'Content.Translate';

/**
 * Whether the button is drawn: the installation has a key (`translation` of `/api/me`) and the member holds the permission
 * somewhere. The server decides anyway; this only keeps a button nobody could press off the screen.
 */
export function offersTranslation(bootstrap: Bootstrap): boolean {
  return bootstrap.translation && holdsPermissionAnywhere(bootstrap, TRANSLATE_PERMISSION);
}

/** Whether the button is offered below: given by `TranslationOffer`, false where nothing gives it (a test, the embed frame). */
export const OfferContext = createContext(false);

/** Whether this member may ask for a translation here. */
export function useTranslationOffer(): boolean {
  return useContext(OfferContext);
}

/** One field to translate: its text, the two languages, and whether it is Markdown, which travels as HTML (§4.4). */
export interface FieldToTranslate {
  readonly text: string;
  readonly from: string;
  readonly to: string;
  readonly markdown: boolean;
}

/**
 * Asks the hub for the translation of one field, a list of one (§4.3). A Markdown field goes out as the HTML of the schema of
 * §3.2 and comes back through it; the trip is loaded only when somebody presses, so ProseMirror stays out of the bundle of
 * every form. A refusal is thrown as the `ApiError` every call throws: the 503 of a service that does not translate, the 429
 * of the members' limit.
 */
export async function translateField({ text, from, to, markdown }: FieldToTranslate): Promise<string> {
  const trip = markdown ? await import('../../features/content/prose/travel') : null;

  const answer = unwrap(
    await api.POST('/api/translate', {
      body: { from, to, format: trip ? 'html' : 'plain', texts: [trip ? trip.markdownToHtml(text) : text] },
    }),
  );

  const [translated = ''] = answer.texts;
  return trip ? trip.htmlToMarkdown(translated) : translated;
}

/** Where the browser remembers that the member has read, once, what leaves the hub when they press (§4.5). */
export const PRIVACY_SEEN_KEY = 'hub.translation.privacySeen';

/**
 * ⚠️ `localStorage`, a comfort of whoever is looking and nothing the server must keep (as `PanelSplitter`): it may be missing,
 * refused or full, and then the sentence is simply always there.
 */
export function privacySeen(): boolean {
  try {
    return localStorage.getItem(PRIVACY_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

export function rememberPrivacySeen(): void {
  try {
    localStorage.setItem(PRIVACY_SEEN_KEY, 'true');
  } catch {
    // No storage: see `privacySeen`.
  }
}
