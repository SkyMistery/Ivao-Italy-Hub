import { expect, test } from 'vitest';

import type { Body, Region, SectionEnvelope } from '../../blocks';

import { addSection, moveSection, reorderSections } from './body';

/**
 * The side bands of a page, as the body's operations see them (design of phase 7, §5.4). The sections of the first level
 * are one list wherever they stand, and the page draws them in three places: so a move or a drop among them is among the
 * ones of the same place, and a section added next to one of a band is born in that band.
 */

function section(id: string, region?: Region): SectionEnvelope {
  return {
    id,
    layout: 'stacked',
    background: 'none',
    padding: 'md',
    width: 'default',
    ...(region === undefined ? {} : { region }),
    blocks: [],
    sections: [],
  };
}

const body = (...sections: SectionEnvelope[]): Body => ({ schemaVersion: 1, sections });
const ids = (changed: Body) => changed.sections.map((candidate) => candidate.id);

test('a section is added in a band, at the end of the body, and stacked', () => {
  const added = addSection(body(section('p1'), section('e1', 'end')), ['en'], undefined, undefined, 'end');
  const born = added.body.sections.at(-1)!;

  expect(born.id).toBe(added.id);
  expect(born.region).toBe('end');
  expect(born.layout).toBe('stacked');
});

test('a section added with no band, or as a row, has none', () => {
  const page = addSection(body(section('p1')), ['en']);
  expect(page.body.sections.at(-1)!.region).toBeUndefined();

  // A row never stands in a band, whatever it is asked.
  const row = addSection(body(section('p1')), ['en'], 'p1', undefined, 'start');
  expect(row.body.sections[0]!.sections[0]!.region).toBeUndefined();
});

test('a section moves among the ones of its own place, past the others', () => {
  const start = body(section('p1'), section('s1', 'start'), section('p2'), section('s2', 'start'));

  // The second section of the page goes up past a band's to the first of the page.
  expect(ids(moveSection(start, 'p2', -1))).toEqual(['p2', 's1', 'p1', 's2']);
  // The first of the band goes down past the page's to the second of the band.
  expect(ids(moveSection(start, 's1', 1))).toEqual(['p1', 's2', 'p2', 's1']);
  // The last of its place stays where it is.
  expect(ids(moveSection(start, 's2', 1))).toEqual(['p1', 's1', 'p2', 's2']);
  expect(ids(moveSection(start, 'p1', -1))).toEqual(['p1', 's1', 'p2', 's2']);
});

test('a section dropped on one of another place moves nothing', () => {
  const start = body(section('p1'), section('s1', 'start'), section('p2'), section('e1', 'end'));

  expect(reorderSections(start, 'p1', 's1')).toBe(start);
  expect(reorderSections(start, 's1', 'e1')).toBe(start);
  expect(ids(reorderSections(start, 'p2', 'p1'))).toEqual(['p2', 'p1', 's1', 'e1']);
});
