import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';

import englishCommon from '../../../../locales/en/common.json';
import { CORE_BLOCK_TYPES, type Body, type Region, type SectionEnvelope } from '../../blocks';
import type { MediaLibraryQuery } from '../../shared/ui';
import { renderWithProviders } from '../../test/harness';

import { BodyEditor } from './BodyEditor';

/**
 * The side bands of a page, composed (design of phase 7, §5.4): added from the page's own panel, only on a page; a band
 * section picked offers only data blocks from the palette, no row and no layout; the outline in three groups; a section
 * inserted next to one of a band is born in it.
 */

const editor = englishCommon.content.editor;
const blocks = englishCommon.blocks;

const mediaLibrary = {
  queryKey: ['media', 'test'],
  queryFn: () => Promise.resolve({ items: [], page: 1, pageSize: 50, total: 0 }),
} as unknown as MediaLibraryQuery;

function section(id: string, region?: Region): SectionEnvelope {
  return {
    id,
    title: { en: id },
    layout: 'stacked',
    background: 'none',
    padding: 'md',
    width: 'default',
    ...(region === undefined ? {} : { region }),
    blocks: [],
    sections: [],
  };
}

function draw(body: Body, bands = true) {
  const onChange = vi.fn<(changed: Body) => void>();

  renderWithProviders(
    <BodyEditor
      initial={body}
      onChange={onChange}
      toolbar={(tools) => <div role="toolbar">{tools}</div>}
      locales={['en']}
      division={{ defaultLocale: 'en', timezone: 'UTC' }}
      mediaLibrary={mediaLibrary}
      holds={() => false}
      bands={bands}
    />,
  );

  return { last: () => onChange.mock.lastCall![0] };
}

const body = (...sections: SectionEnvelope[]): Body => ({ schemaVersion: 1, sections });

test('the page panel adds a section in a band, picks it, and the page draws it after itself under its label', async () => {
  const user = userEvent.setup();
  const { last } = draw(body(section('p1')));

  expect(screen.getByText(editor.bandsHint)).toBeVisible();
  await user.click(screen.getByRole('button', { name: editor.addBand.end }));

  const added = last().sections.at(-1)!;
  expect(added.region).toBe('end');
  expect(document.querySelector('[data-picked]')?.closest('[data-band="end"]')).not.toBeNull();
  expect(document.querySelector('[data-band="end"]')).toHaveTextContent(blocks.bands.composing.end);

  // Back to the page's panel, which is where a band is added from.
  await user.click(screen.getByRole('button', { name: editor.page }));
  await user.click(screen.getByRole('button', { name: editor.addBand.start }));
  expect(last().sections.map((candidate) => candidate.region ?? null)).toEqual([null, 'end', 'start']);
});

test('a body that may have no bands offers none', () => {
  draw(body(section('p1')), false);

  expect(screen.queryByRole('button', { name: editor.addBand.start })).not.toBeInTheDocument();
  expect(screen.queryByText(editor.bandsHint)).not.toBeInTheDocument();
});

test('a section of a band picked: the palette offers data blocks only, and says why the others are off', async () => {
  const user = userEvent.setup();
  const { last } = draw(body(section('p1'), section('e1', 'end')));

  await user.click(within(document.querySelector('[data-band="end"]')!).getByText('1 · e1'));

  expect(
    screen.getByText(englishCommon.content.editor.addsTo.replace('{{section}}', `${editor.band.end} · e1`)),
  ).toBeVisible();

  const heading = screen.getByRole('button', { name: blocks.heading.label });
  expect(heading).toBeDisabled();
  expect(heading).toHaveAttribute('title', editor.notInABand);

  await user.click(screen.getByRole('button', { name: blocks.newsList.label }));
  expect(last().sections[1]!.blocks.map((block) => block.type)).toEqual([CORE_BLOCK_TYPES.newsList]);
});

test('a section of a band takes no row and no layout, and its neighbours are born in the band', async () => {
  const user = userEvent.setup();
  const { last } = draw(body(section('p1'), section('s1', 'start')));

  await user.click(within(document.querySelector('[data-band="start"]')!).getByText('1 · s1'));

  // Its bar: neighbours, but no row.
  expect(screen.queryByRole('button', { name: editor.addRow })).not.toBeInTheDocument();
  // Its panel: a background, but no layout to choose, and a word on where it stands.
  expect(
    screen.queryByRole('button', { name: englishCommon.content.section.options.layout.stacked }),
  ).not.toBeInTheDocument();
  expect(screen.getByText(englishCommon.content.section.inBand.start)).toBeVisible();

  await user.click(screen.getByRole('button', { name: editor.sectionBelow }));
  expect(last().sections.map((candidate) => candidate.region ?? null)).toEqual([null, 'start', 'start']);
});

test('the outline shows the band on the left, the page and the band on the right, each a group of its own', async () => {
  const user = userEvent.setup();
  draw(body(section('e1', 'end'), section('p1'), section('s1', 'start')));

  await user.click(screen.getByRole('button', { name: editor.outline }));

  const groups = screen.getAllByRole('group').filter((group) => group.closest('[role="toolbar"]') === null);
  const named = groups.map((group) => group.getAttribute('aria-label')).filter(Boolean);
  expect(named).toEqual([editor.band.start, editor.page, editor.band.end]);

  expect(
    within(screen.getByRole('group', { name: editor.band.start })).getByRole('button', { name: 's1' }),
  ).toBeVisible();
  expect(
    within(screen.getByRole('group', { name: editor.band.end })).getByRole('button', { name: 'e1' }),
  ).toBeVisible();
  // A band section takes no row in the outline either.
  expect(
    within(screen.getByRole('group', { name: editor.band.end })).queryByRole('button', {
      name: editor.addRow,
    }),
  ).not.toBeInTheDocument();
});

test('a block that is not a data block is not offered a section of a band to move to', async () => {
  const user = userEvent.setup();
  const withHeading = {
    ...section('p1'),
    blocks: [{ id: 'b1', type: 'heading', version: 1, props: { level: 2, text: { en: 'Hi' } } }],
  } as unknown as SectionEnvelope;
  draw(body(withHeading, section('p2'), section('e1', 'end')));

  await user.click(screen.getByRole('button', { name: editor.outline }));
  // The block's row in the outline, not the palette's entry of the same name.
  await user.click(
    within(screen.getByRole('group', { name: editor.page })).getByRole('button', {
      name: blocks.heading.label,
    }),
  );

  // The select of the panel that moves the block, showing the section it is in.
  const moveTo = screen.getAllByRole('combobox').find((candidate) => candidate.textContent === 'p1')!;
  await user.click(moveTo);
  const options = screen.getAllByRole('option').map((option) => option.textContent);
  expect(options).toContain('p2');
  expect(options).not.toContain('e1');
});
