import { expect, test } from 'vitest';

import { registry } from '../../app/registry';
import type { Body } from '../../blocks';

import { readClaudeFile, type ImportContext } from './claudeFile';
import {
  composeInstructions,
  instructionRules,
  instructionsHeader,
  type InstructionsInput,
} from './claudeInstructions';
import { offeredBlocks } from './palette';
import type { SectionRule } from './templateRules';

/**
 * The side bands of a page in a file written with Claude (design of phase 7, §5.5): `region` is the file's to write, like
 * `column` and `align`, on a section of the first level and only on a page; the instructions say so, the rules they give
 * name the bands and what a band holds, and the import refuses what the server would, with the server's words.
 */

const draft: Body = { schemaVersion: 1, sections: [] };

const context = (over: Partial<ImportContext> = {}): ImportContext => ({
  content: { id: 7, kind: 'Page' },
  rowVersion: '2026-12-07T10:00:00',
  body: draft,
  visibility: 'Public',
  locales: ['en'],
  blocks: offeredBlocks(registry.blocks, () => true, [], 'Public'),
  template: new Map<string, SectionRule>(),
  dirty: false,
  registered: registry.blocks,
  addresses: new Set(['/']),
  holds: () => true,
  ...over,
});

const section = (over: Record<string, unknown> = {}) => ({
  layout: 'stacked',
  background: 'none',
  padding: 'md',
  width: 'default',
  blocks: [],
  sections: [],
  ...over,
});

const news = { type: 'newsList', version: 1, props: { limit: 3 } };
const words = { type: 'text', version: 1, props: { markdown: { en: 'Hello' } } };

async function read(sections: unknown[], ctx = context()) {
  const file = {
    ...(await instructionsHeader(ctx)),
    title: { en: 'Title' },
    summary: null,
    body: { schemaVersion: 1, sections },
  };
  return readClaudeFile(JSON.stringify(file), ctx);
}

const problemsOf = async (sections: unknown[], ctx = context()) => {
  const answer = await read(sections, ctx);
  return answer.outcome === 'refused' ? answer.problems.map(({ path, key }) => ({ path, key })) : [];
};

test('a band of data blocks on a page is taken, with its region', async () => {
  const answer = await read([section({ blocks: [words] }), section({ region: 'end', blocks: [news] })]);

  expect(answer.outcome).toBe('ready');
  if (answer.outcome === 'ready') {
    expect(answer.body.sections.map((candidate) => candidate.region ?? null)).toEqual([null, 'end']);
  }
});

test('the import refuses what the server would, beside the section, in its words', async () => {
  expect(await problemsOf([section({ region: 'start', blocks: [words] })])).toEqual([
    { path: 'sections[0].blocks[0]', key: 'errors.body.bandOnlyData' },
  ]);

  expect(await problemsOf([section({ region: 'start', layout: '1/2+1/2', blocks: [news] })])).toEqual([
    { path: 'sections[0]', key: 'errors.body.bandShape' },
  ]);

  expect(await problemsOf([section({ region: 'end', sections: [section()] })])).toEqual([
    { path: 'sections[0]', key: 'errors.body.bandShape' },
  ]);

  expect(await problemsOf([section({ sections: [section({ region: 'end' })] })])).toEqual([
    { path: 'sections[0].sections[0].region', key: 'errors.body.regionNotTopLevel' },
  ]);
});

test('a band on a row that is not a page is refused', async () => {
  const ctx = context({ content: { id: 7, kind: 'News' } });

  expect(await problemsOf([section({ region: 'end', blocks: [news] })], ctx)).toEqual([
    { path: 'sections[0].region', key: 'errors.body.bandNotHere' },
  ]);
});

const input = (over: Partial<InstructionsInput> = {}): InstructionsInput => ({
  ...context(),
  title: { en: 'Welcome' },
  summary: null,
  addresses: [],
  embedGuidelines: null,
  words: { blockName: (block) => block.type, blockAbout: (block) => block.type },
  style: null,
  ...over,
});

test('the rules of a page name its bands and the data blocks they take; a news item has none', () => {
  const page = instructionRules(input()) as { bands: { regions: string[]; blocks: string[] } | null };

  expect(page.bands?.regions).toEqual(['start', 'end']);
  expect(page.bands?.blocks).toContain('newsList');
  expect(page.bands?.blocks).not.toContain('text');

  expect(
    (instructionRules(input({ content: { id: 7, kind: 'News' } })) as { bands: unknown }).bands,
  ).toBeNull();
});

test('a file written before a data block was offered is written to other rules', async () => {
  const before = await instructionsHeader(
    input({ blocks: input().blocks.filter((block) => block.type !== 'newsList') }),
  );
  const now = await instructionsHeader(input());

  expect(before.instructions.rules).not.toBe(now.instructions.rules);
});

test('the instructions say what a band is on a page, and say there is none elsewhere', async () => {
  const page = (await composeInstructions(input())).markdown;
  expect(page).toContain('## Side bands');
  expect(page).toContain('`start` for the band on the');
  expect(page).toContain('`newsList`');
  expect(page).toContain('1600 pixels');

  const item = (await composeInstructions(input({ content: { id: 7, kind: 'Document' } }))).markdown;
  expect(item).toContain('never write `region`');
});
