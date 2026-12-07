import { screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';

import englishCommon from '../../../locales/en/common.json';
import { renderWithProviders } from '../test/harness';

import { ContentRenderer } from './ContentRenderer';
import { startsWithPageTitle, type Body, type Region, type SectionEnvelope } from './envelope';
import { PickingContext, type Picking } from './picking';
import { PrintContext } from './print';

/**
 * The side bands of a page, drawn (design of phase 7, §5.4). jsdom does no layout, so what is asserted here is what the
 * renderer puts in the document and with which classes: whether the bands are there at all, in what order, under which
 * names, and that the width that shows them is a container query. That they stand beside the page at 1700 pixels and are
 * gone at 1200 is measured in a browser (`e2e/side-bands.spec.ts`).
 */

const bands = englishCommon.blocks.bands;

const en = (value: string) => ({ en: value, it: value });

function section(id: string, text: string, region?: Region): SectionEnvelope {
  return {
    id,
    layout: 'stacked',
    background: 'none',
    padding: 'md',
    width: 'narrow',
    ...(region === undefined ? {} : { region }),
    blocks: [{ id: `b-${id}`, type: 'heading', version: 1, props: { level: 2, text: en(text) } }],
    sections: [],
  } as unknown as SectionEnvelope;
}

const body = (...sections: SectionEnvelope[]): Body => ({ schemaVersion: 1, sections });

/** A page with a band on each side, written in the order an editor might have left it: the bands among the page's sections. */
const withBoth = body(
  section('s-left', 'Left news', 'start'),
  section('s-one', 'First of the page'),
  section('s-right', 'Right events', 'end'),
  section('s-two', 'Second of the page'),
);

test('a page with bands draws each one as an aside with its name, after the page in the document', () => {
  renderWithProviders(<ContentRenderer body={withBoth} />);

  const left = screen.getByRole('complementary', { name: bands.start, hidden: true });
  const right = screen.getByRole('complementary', { name: bands.end, hidden: true });

  expect(within(left).getByText('Left news')).toBeInTheDocument();
  expect(within(right).getByText('Right events')).toBeInTheDocument();

  // The page reads first, its own sections in their order, and then what stands beside it.
  const order = [...document.querySelectorAll('h2')].map((heading) => heading.textContent);
  expect(order).toEqual(['First of the page', 'Second of the page', 'Left news', 'Right events']);

  // Under the threshold a band is not drawn, on paper neither; from it, it is shown — and the threshold is the page's
  // own width, a container query, never the window's.
  for (const band of [left, right]) {
    expect(band.className).toContain('@max-view-bands:hidden');
    expect(band.className).toContain('print:hidden');
    expect(band.className).toContain('sticky');
  }

  // Three columns, the page in the middle one.
  const grid = left.parentElement!;
  expect(grid.className).toContain('@view-bands:grid-cols-[20rem_minmax(0,1fr)_20rem]');
  expect(grid.parentElement!.className).toBe('@container');
});

test('one band keeps the three columns: the page stays in the middle one, as wide and as centred as with two', () => {
  renderWithProviders(
    <ContentRenderer body={body(section('s-one', 'Page'), section('s-right', 'Right', 'end'))} />,
  );

  const right = screen.getByRole('complementary', { name: bands.end, hidden: true });
  const grid = right.parentElement!;
  expect(grid.className).toContain('@view-bands:grid-cols-[20rem_minmax(0,1fr)_20rem]');
  expect(right.className).toContain('col-start-3');
  // The page in the middle column whatever bands there are: the left one stays empty, it does not give its room away.
  expect(screen.getByText('Page').closest('.min-w-0')!.className).toContain('@view-bands:col-start-2');
  expect(screen.queryByRole('complementary', { name: bands.start, hidden: true })).not.toBeInTheDocument();
});

test('a section of a band is as wide as its band, whatever width it says', () => {
  renderWithProviders(<ContentRenderer body={withBoth} />);

  const inBand = screen.getByText('Left news').closest('section')!.firstElementChild!;
  const inPage = screen.getByText('First of the page').closest('section')!.firstElementChild!;

  expect(inBand.className).toContain('w-full');
  expect(inBand.className).not.toContain('max-w-3xl');
  expect(inPage.className).toContain('max-w-3xl');
});

test('a page without bands is drawn as it always was', () => {
  renderWithProviders(<ContentRenderer body={body(section('s-one', 'Only the page'))} />);

  expect(screen.queryByRole('complementary', { hidden: true })).not.toBeInTheDocument();
  expect(document.querySelector('[data-band]')).toBeNull();
});

test('on paper there are no bands', () => {
  renderWithProviders(
    <PrintContext.Provider value={true}>
      <ContentRenderer body={withBoth} />
    </PrintContext.Provider>,
  );

  expect(screen.queryByRole('complementary', { hidden: true })).not.toBeInTheDocument();
  expect(screen.queryByText('Left news')).not.toBeInTheDocument();
  expect(screen.getByText('First of the page')).toBeInTheDocument();
});

const composing: Picking = {
  selected: null,
  onPick: () => undefined,
  target: null,
  onPickColumn: () => undefined,
  accepts: () => true,
};

test('while composing, the bands are drawn after the page, each under its label and at its width', () => {
  renderWithProviders(
    <PickingContext.Provider value={composing}>
      <ContentRenderer body={withBoth} staff />
    </PickingContext.Provider>,
  );

  // Not asides: the page in the editor is narrower than 1600 pixels, so the bands come after it, labelled.
  expect(screen.queryByRole('complementary', { hidden: true })).not.toBeInTheDocument();

  const left = document.querySelector('[data-band="start"]')!;
  const right = document.querySelector('[data-band="end"]')!;
  expect(left).toHaveTextContent(bands.composing.start);
  expect(right).toHaveTextContent(bands.composing.end);
  expect(within(left as HTMLElement).getByText('Left news')).toBeInTheDocument();
  expect(left.querySelector('.max-w-80')).not.toBeNull();

  // The page first, then the left band, then the right one; each numbered among its own.
  const order = [...document.querySelectorAll('h2')].map((heading) => heading.textContent);
  expect(order).toEqual(['First of the page', 'Second of the page', 'Left news', 'Right events']);
  expect(within(left as HTMLElement).getByText('1 · Section without a name')).toBeInTheDocument();
});

test('a dashboard draws every section, as it always did', () => {
  renderWithProviders(<ContentRenderer body={withBoth} dashboard />);

  expect(screen.queryByRole('complementary', { hidden: true })).not.toBeInTheDocument();
  expect(screen.getByText('Left news')).toBeInTheDocument();
});

test('the title of a page is looked for in the page, not in a band before it', () => {
  const titled = {
    ...section('s-hero', 'Welcome'),
    blocks: [{ id: 'b-hero', type: 'heading', version: 1, props: { level: 1, text: en('Welcome') } }],
  } as unknown as SectionEnvelope;

  expect(startsWithPageTitle(body(section('s-band', 'Events', 'start'), titled))).toBe(true);
  expect(startsWithPageTitle(body(section('s-band', 'Events', 'start'), section('s-two', 'Two')))).toBe(
    false,
  );
});

test('the threshold of the bands is a width of the page, 1600 pixels at the root size', () => {
  const css = readFileSync(resolve(process.cwd(), 'src', 'styles', 'index.css'), 'utf8');

  expect(css).toContain('--container-view-bands: 100rem;');
});
