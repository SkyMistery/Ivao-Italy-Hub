import { expect, test } from 'vitest';

import { registry } from '../../app/registry';
import { UI_KIT_COMPONENTS } from '../../shared/ui';

import { UI_KIT_BLOCKS, UI_KIT_MODULE_COMPONENTS, UI_KIT_SECTIONS } from './uiKitSections';

/**
 * "registry ⇄ ui-kit" (design M0 §7.1). The gallery is what a component of the closed list and a
 * block of the registry are checked against: something that exists but is not shown there is
 * something nobody looks at, and it rots.
 *
 * The third side — server ⇄ manifest ⇄ ui-kit — is `web/src/modules/manifest.test.ts`, which reads
 * both halves of every module, and the section at the top of the gallery, which compares what the
 * server declares in `/api/me` with what this build registered.
 */

test('every component of the closed list has a section in the gallery', () => {
  const shown = UI_KIT_SECTIONS.map((section) => section.name);

  expect(shown).toEqual([...UI_KIT_COMPONENTS]);
});

test('the gallery shows nothing that is not on the closed list', () => {
  for (const section of UI_KIT_SECTIONS) {
    expect(UI_KIT_COMPONENTS).toContain(section.name);
  }
});

test('every block of the registry has a section in the gallery', () => {
  expect(UI_KIT_BLOCKS.map((section) => section.name)).toEqual(registry.blocks.map((block) => block.type));
});

test('the components the modules bring are the ones decided, each shown in the gallery', () => {
  // Written out like the blocks below: a module's component is a decision like one of the core's (plan §8.3), and a
  // manifest that grew one quietly would otherwise agree with the gallery just as happily. The tours brought the table
  // of their legs, the declared exception to the list and form engine (M2, T7a; in the gallery since T20c); the events the
  // board of the stands of an airport (8.5, note 2026-12-26-il-tabellone-dei-gate).
  expect(UI_KIT_MODULE_COMPONENTS.map((section) => section.name)).toEqual([
    'flightops.LegGrid',
    'events.StandBoard',
  ]);
});

test('the gallery shows the whole set of blocks the milestone declares', () => {
  // A number written out, because the two lines above are both derived from the registry and would
  // agree just as happily about nineteen blocks. M0 registered five; G3 added the sixteen Content,
  // Layout, Interactive and Structure ones and G4 the six Data ones (design M1 §1.2), which is the
  // whole set the milestone declared; G14 added the two tables of an operational document, and the
  // interactive block of 12 September is the thirtieth; D3 added the three of the personal
  // dashboards; the tours brought the first block of a module, the public errors (M2, T9), and the
  // cards of the tours with it (T10), the queue of the validators (T13b) and what else waits for
  // their staff (T14b), and the pilot's own tours (T15b); the training brought four (M3, A10b), the
  // events the list of them (M4, E4), a pilot's bookings (E6b), the coverage of the rosters (E12) and
  // the queue of their staff (E13b); phase 4 the map of the site (design 13 §5.1) — losing one has to be something CI
  // says out loud.
  expect(registry.blocks).toHaveLength(47);
});

test('a block registers example props that its own schema accepts', () => {
  // The other half of "every block is in the gallery": what is shown there has to be a block that
  // actually works, and example props its own schema refuses are a block nobody has ever mounted.
  for (const block of registry.blocks) {
    expect(block.schema.safeParse(block.example).success).toBe(true);
  }
});
