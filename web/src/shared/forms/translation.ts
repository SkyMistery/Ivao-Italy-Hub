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

/** The trip of a Markdown field as HTML (§4.4): `features/content/prose/travel.ts`, the only one there is. */
export interface MarkdownTrip {
  markdownToHtml(source: string): string;
  htmlToMarkdown(html: string): string;
}

/**
 * How the trip is loaded, handed down by the root (`routes/__root.tsx`): `shared/` does not reach into `features/`, and the
 * trip, which carries ProseMirror, is loaded only when somebody presses on a Markdown field.
 */
export type LoadMarkdownTrip = () => Promise<MarkdownTrip>;

/** What a field needs to offer translation; `null` when it is not offered. */
export interface TranslationOfferValue {
  readonly loadTrip: LoadMarkdownTrip;
  /** What leaves the hub is said next to the button until the member has pressed it once, in any field (§4.5). */
  readonly privacyToSay: boolean;
  readonly sayPrivacyNoMore: () => void;
}

/** Given by `TranslationOffer`; `null` where nothing gives it — a test, the frame of an interactive block. */
export const OfferContext = createContext<TranslationOfferValue | null>(null);

/** What this field may offer: `null` when the button is not drawn. */
export function useTranslationOffer(): TranslationOfferValue | null {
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
 * §3.2 and comes back through it. A refusal is thrown as the `ApiError` every call throws: the 503 of a service that does not
 * translate, the 429 of the members' limit.
 */
export async function translateField(field: FieldToTranslate, loadTrip: LoadMarkdownTrip): Promise<string> {
  const [translated = ''] = await translateFields([field], loadTrip);
  return translated;
}

/**
 * What one request of the hub carries at most: the limits of one call of the service, which the endpoint checks with the
 * same numbers (design of phase 7, §4.3; `TranslationEndpoints`). Characters are counted as the server counts them — UTF-16
 * units, the markup of the HTML included.
 */
export const REQUEST_LIMITS = { texts: 1000, characters: 50_000 } as const;

/** One request of the hub: a language to another, in one format, a list of texts. */
interface Request {
  readonly from: string;
  readonly to: string;
  readonly format: 'plain' | 'html';
  /** The texts as they are sent, with where each goes in the list asked for. */
  readonly texts: { readonly at: number; readonly sent: string }[];
  characters: number;
}

/**
 * Several fields in as few requests as there can be (design of phase 7, §4.6): one for each pair of languages and format —
 * the format is the request's, so plain texts and Markdown ones are two — and more only past the limits of one request,
 * asked one after the other. The answers come back in the order of `fields`.
 *
 * ⚠️ All or nothing: a request refused — the 503 of a service that does not translate, the 429 of the members' limit — throws
 * the `ApiError` every call throws, and nothing of what the requests before it answered is handed back, so a page is never
 * left translated halfway.
 */
export async function translateFields(
  fields: readonly FieldToTranslate[],
  loadTrip: LoadMarkdownTrip,
): Promise<string[]> {
  const trip = fields.some((field) => field.markdown) ? await loadTrip() : null;
  const travel = (field: FieldToTranslate) =>
    field.markdown && trip ? trip.markdownToHtml(field.text) : field.text;

  const requests: Request[] = [];
  const open = new Map<string, Request>();

  fields.forEach((field, at) => {
    const format = field.markdown ? 'html' : 'plain';
    const key = `${field.from}\u0000${field.to}\u0000${format}`;
    const sent = travel(field);

    let request = open.get(key);
    if (
      request === undefined ||
      request.texts.length === REQUEST_LIMITS.texts ||
      (request.texts.length > 0 && request.characters + sent.length > REQUEST_LIMITS.characters)
    ) {
      request = { from: field.from, to: field.to, format, texts: [], characters: 0 };
      requests.push(request);
      open.set(key, request);
    }

    request.texts.push({ at, sent });
    request.characters += sent.length;
  });

  const answers: string[] = new Array<string>(fields.length).fill('');

  // One after the other, never side by side: the members' limit counts requests, and the service its own.
  for (const { from, to, format, texts } of requests) {
    const answer = unwrap(
      await api.POST('/api/translate', { body: { from, to, format, texts: texts.map((text) => text.sent) } }),
    );

    texts.forEach(({ at }, index) => {
      const translated = answer.texts[index] ?? '';
      answers[at] = format === 'html' && trip ? trip.htmlToMarkdown(translated) : translated;
    });
  }

  return answers;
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
