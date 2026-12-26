import { expect, test } from 'vitest';

import type { Bootstrap, BootstrapPermission } from '../api/bootstrap';

import { offersTranslation, TRANSLATE_PERMISSION } from './translation';

/**
 * Whether «Translate from …» is drawn (design of phase 7, §4.1–§4.3): only where the installation has a key and the member
 * holds `Content.Translate` somewhere. The server decides anyway; this keeps a button nobody could press off the screen.
 */

const held = (name: string, over: Partial<BootstrapPermission> = {}): BootstrapPermission => ({
  name,
  department: 'ED',
  resourceScope: null,
  fir: null,
  fromOutside: false,
  ...over,
});

const bootstrap = (translation: boolean, ...permissions: BootstrapPermission[]) =>
  ({ translation, permissions }) as unknown as Bootstrap;

test('a key and the permission on a department offer it', () => {
  expect(offersTranslation(bootstrap(true, held(TRANSLATE_PERMISSION)))).toBe(true);
});

test('the permission from a grant on one row offers it too: the server decides on the department of the text', () => {
  expect(
    offersTranslation(bootstrap(true, held(TRANSLATE_PERMISSION, { resourceScope: 'content:page:7' }))),
  ).toBe(true);
});

test('without a key nobody is offered it, whatever they hold', () => {
  expect(offersTranslation(bootstrap(false, held(TRANSLATE_PERMISSION)))).toBe(false);
});

test('a key without the permission offers nothing, not even to whoever edits', () => {
  expect(offersTranslation(bootstrap(true, held('Content.Edit')))).toBe(false);
  expect(offersTranslation(bootstrap(true))).toBe(false);
});
