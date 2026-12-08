import { act, fireEvent, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, test, vi } from 'vitest';

import { registry } from '../app/registry';
import { readFields, type FieldNode } from '../shared/forms/schema';
import { PreviewLocaleContext } from '../shared/i18n/previewLocale';
import { renderWithProviders } from '../test/harness';

import { ContentRenderer } from './ContentRenderer';
import type { BlockEnvelope, Body } from './envelope';
import { PickingContext, type Picking, type WriterProps, type WrittenMode } from './picking';

/**
 * Writing a block's text where the page draws it (design of phase 7, §3.3–§3.5), on the renderer's side: what `Written` draws
 * with no editor around it, which is the promise that keeps a visitor's page what it was, and the gesture that opens the
 * writer the editor hands over. The writer itself is a stand-in here: ProseMirror is the editor's (`PageWriter.test.tsx`).
 */

function block(type: string, props: Record<string, unknown>, id = 'b1'): BlockEnvelope {
  return {
    id,
    type,
    version: 1,
    renderMode: null,
    frozen: null,
    column: 0,
    source: null,
    span: null,
    align: null,
    props,
  };
}

function bodyOf(...blocks: BlockEnvelope[]): Body {
  return {
    schemaVersion: 1,
    sections: [
      {
        id: 's1',
        key: null,
        title: { en: 'Body', it: 'Corpo' },
        layout: 'stacked',
        background: 'none',
        padding: 'md',
        width: 'default',
        mediaId: null,
        required: null,
        locked: null,
        allowedBlocks: null,
        blocks,
        sections: [],
      },
    ],
  };
}

const heading = (text: Record<string, string>) => block('heading', { level: 2, text });

/** What the stand-in writer was handed, every time it was drawn. */
const handedTo = vi.fn<(props: WriterProps) => void>();
const lastHanded = (): WriterProps | null => handedTo.mock.lastCall?.[0] ?? null;
function StandInWriter(props: WriterProps) {
  handedTo(props);
  // The language it was first drawn in: a writer drawn again in place keeps it, a new one starts from its own.
  const [since] = useState(props.locale);
  return <span data-testid="writer" data-since={since}>{`writing ${props.mode} in ${props.locale}`}</span>;
}

const composing = (overrides: Partial<Picking> = {}, writes = true): Picking => ({
  selected: null,
  onPick: vi.fn(),
  onOpen: vi.fn(),
  target: null,
  onPickColumn: vi.fn(),
  accepts: () => true,
  ...(writes ? { Writer: StandInWriter, onWrite: vi.fn() } : {}),
  ...overrides,
});

/** The page composed with a block picked by a click, as the editor does it. */
function Composed({
  body,
  overrides = {},
  locale = 'en',
}: {
  body: Body;
  overrides?: Partial<Picking>;
  locale?: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const picking = composing({ selected, onPick: (_kind, id) => setSelected(id), ...overrides });

  return (
    <PreviewLocaleContext.Provider value={locale}>
      <PickingContext.Provider value={picking}>
        <ContentRenderer body={body} />
      </PickingContext.Provider>
    </PreviewLocaleContext.Provider>
  );
}

describe('without the editor', () => {
  test('a visitor gets the text and nothing around it', () => {
    renderWithProviders(<ContentRenderer body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} />);

    const title = screen.getByRole('heading', { name: 'About us' });
    // The text is the heading's own child: no wrapper, no attribute, nothing to strip.
    expect(title.firstChild?.nodeType).toBe(Node.TEXT_NODE);
    expect(document.querySelectorAll('[data-written]')).toHaveLength(0);
  });

  test('the draft looked at in a tab of its own is the same', () => {
    renderWithProviders(
      <PickingContext.Provider value={null}>
        <ContentRenderer body={bodyOf(block('text', { markdown: { en: 'Some **words**', it: 'Parole' } }))} />
      </PickingContext.Provider>,
    );

    expect(screen.getByText('words').tagName).toBe('STRONG');
    expect(document.querySelectorAll('[data-written]')).toHaveLength(0);
  });

  test('a body nothing may be written to has no writer, and no text to click into', () => {
    renderWithProviders(
      <PickingContext.Provider value={composing({ selected: 'b1' }, false)}>
        <ContentRenderer body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} />
      </PickingContext.Provider>,
    );

    expect(document.querySelectorAll('[data-written]')).toHaveLength(0);
  });
});

describe('the gesture', () => {
  test('the first click picks the block, the second on the text writes there', () => {
    handedTo.mockClear();
    renderWithProviders(<Composed body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} />);

    fireEvent.click(screen.getByText('About us'));
    expect(document.querySelector('[data-picked]')).not.toBeNull();
    expect(screen.queryByTestId('writer')).toBeNull();

    fireEvent.click(screen.getByText('About us'), { clientX: 12, clientY: 34 });
    expect(screen.getByTestId('writer')).toHaveTextContent('writing line in en');
    expect(lastHanded()?.value).toBe('About us');
    expect(lastHanded()?.at).toEqual({ x: 12, y: 34 });
  });

  test('a click on the air of a picked block leaves it picked, and writes nothing', () => {
    renderWithProviders(
      <Composed body={bodyOf(block('callout', { tone: 'info', text: { en: 'Read this', it: 'Leggi' } }))} />,
    );

    fireEvent.click(screen.getByText('Read this'));
    const picked = document.querySelector('[data-picked]');
    expect(picked).not.toBeNull();

    fireEvent.click(picked!);
    expect(screen.queryByTestId('writer')).toBeNull();
    expect(document.querySelector('[data-picked]')).not.toBeNull();
  });

  test('a double click on the text keeps the cursor in the page, and on the air opens the panel', () => {
    const onOpen = vi.fn();
    renderWithProviders(
      <Composed body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} overrides={{ onOpen }} />,
    );

    fireEvent.click(screen.getByText('About us'));
    fireEvent.click(screen.getByText('About us'));
    fireEvent.doubleClick(screen.getByTestId('writer'));
    expect(onOpen).not.toHaveBeenCalled();

    fireEvent.doubleClick(document.querySelector('[data-picked]')!);
    expect(onOpen).toHaveBeenCalledWith('block', 'b1');
  });

  test('while somebody writes, the bar of the commands gives way to the writer’s', () => {
    renderWithProviders(<Composed body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} />);

    fireEvent.click(screen.getByText('About us'));
    expect(document.querySelector('[data-picked] > [data-chrome]')?.textContent).not.toBe('');

    fireEvent.click(screen.getByText('About us'));
    expect(lastHanded()?.bar).not.toBeNull();
    expect(lastHanded()?.bar?.hasAttribute('data-chrome')).toBe(true);
  });

  test('leaving keeps the block picked and draws the text again', () => {
    renderWithProviders(<Composed body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} />);

    fireEvent.click(screen.getByText('About us'));
    fireEvent.click(screen.getByText('About us'));
    expect(screen.getByTestId('writer')).toBeInTheDocument();

    // The writer says the cursor has gone.
    act(() => lastHanded()!.onLeave());
    expect(screen.queryByTestId('writer')).toBeNull();
    expect(screen.getByText('About us')).toBeInTheDocument();
  });
});

describe('the language', () => {
  test('a language changed under the writer is a writer of its own', () => {
    const body = bodyOf(heading({ en: 'About us', it: 'Chi siamo' }));
    function Switching() {
      const [locale, setLocale] = useState('en');
      return (
        <>
          <button type="button" onClick={() => setLocale('it')}>
            switch
          </button>
          <Composed body={body} locale={locale} />
        </>
      );
    }
    renderWithProviders(<Switching />);
    fireEvent.click(screen.getByText('About us'));
    fireEvent.click(screen.getByText('About us'));
    expect(screen.getByTestId('writer')).toHaveAttribute('data-since', 'en');

    fireEvent.click(screen.getByRole('button', { name: 'switch' }));

    expect(screen.getByTestId('writer')).toHaveAttribute('data-since', 'it');
    expect(lastHanded()?.value).toBe('Chi siamo');
  });

  test('the writer gets the language on screen, never what is drawn in its place', () => {
    handedTo.mockClear();
    renderWithProviders(<Composed body={bodyOf(heading({ en: '', it: 'Chi siamo' }))} />);

    // An empty language is drawn with the other's text, as it always was…
    fireEvent.click(screen.getByText('Chi siamo'));
    fireEvent.click(screen.getByText('Chi siamo'));

    // …and the writer starts empty in it, told what the other one has.
    expect(lastHanded()?.locale).toBe('en');
    expect(lastHanded()?.value).toBe('');
    expect(lastHanded()?.others).toEqual([{ locale: 'it', text: 'Chi siamo' }]);
  });

  test('what is written goes to the language on screen of that field', () => {
    const onWrite = vi.fn();
    renderWithProviders(
      <Composed body={bodyOf(heading({ en: 'About us', it: 'Chi siamo' }))} overrides={{ onWrite }} />,
    );

    fireEvent.click(screen.getByText('About us'));
    fireEvent.click(screen.getByText('About us'));
    lastHanded()?.onWrite('About the division', 7);

    expect(onWrite).toHaveBeenCalledWith('b1', 'text', 'en', 'About the division', 7);
  });
});

describe('the short lines of the other blocks (7.2)', () => {
  const cards = () =>
    block('cardGrid', {
      columns: 2,
      accent: 'brand',
      cards: [
        { title: { en: 'Fly', it: 'Vola' }, text: { en: 'Up there.', it: 'Lassù.' } },
        { title: { en: 'Control', it: 'Controlla' }, text: { en: 'Down here.', it: 'Quaggiù.' } },
      ],
    });

  test('a visitor gets the words of a card and nothing around them', () => {
    renderWithProviders(<ContentRenderer body={bodyOf(cards())} />);

    expect(screen.getByRole('heading', { name: 'Control' }).firstChild?.nodeType).toBe(Node.TEXT_NODE);
    expect(screen.getByText('Down here.').tagName).toBe('P');
    expect(document.querySelectorAll('[data-written]')).toHaveLength(0);
  });

  test('a repeated entry is named by its path, and the writer gets that entry’s text', () => {
    const onWrite = vi.fn();
    renderWithProviders(<Composed body={bodyOf(cards())} overrides={{ onWrite }} />);

    fireEvent.click(screen.getByText('Control'));
    fireEvent.click(screen.getByText('Control'));
    expect(screen.getByTestId('writer')).toHaveTextContent('writing line in en');
    expect(lastHanded()?.value).toBe('Control');
    expect(lastHanded()?.others).toEqual([{ locale: 'it', text: 'Controlla' }]);

    lastHanded()?.onWrite('Coordinate', 3);
    expect(onWrite).toHaveBeenCalledWith('b1', 'cards.1.title', 'en', 'Coordinate', 3);
  });

  test('the text of a card is a plain text, written inside its paragraph', () => {
    renderWithProviders(<Composed body={bodyOf(cards())} />);

    fireEvent.click(screen.getByText('Up there.'));
    fireEvent.click(screen.getByText('Up there.'));

    const writer = screen.getByTestId('writer');
    expect(writer).toHaveTextContent('writing plain in en');
    // A `span`, as a line's: a `div` may not stand in a `<p>`.
    expect(writer.closest('[data-written]')?.tagName).toBe('SPAN');
    expect(writer.closest('p')).not.toBeNull();
    expect(lastHanded()?.value).toBe('Up there.');
  });

  test('the number of a question stays beside the words, and out of the writer', () => {
    renderWithProviders(
      <Composed
        body={bodyOf(
          block('accordion', {
            numbered: true,
            initially: 'first',
            allowMultiple: false,
            items: [
              {
                question: { en: 'How do I join?', it: 'Come mi iscrivo?' },
                answer: { en: 'Easily.', it: 'Facile.' },
              },
              { question: { en: 'Is it free?', it: 'È gratis?' }, answer: { en: 'Yes.', it: 'Sì.' } },
            ],
          }),
        )}
      />,
    );

    const question = screen.getByText('Is it free?');
    expect(question.closest('button')).toHaveTextContent('2. Is it free?');
    expect(question).toHaveAttribute('data-written', 'items.1.question');

    fireEvent.click(question);
    fireEvent.click(screen.getByText('Is it free?'));
    expect(lastHanded()?.value).toBe('Is it free?');
    // The number is the block's: still there, outside the writer.
    expect(screen.getByTestId('writer').closest('button')).toHaveTextContent('2.');

    // The answer open on the page is written as prose.
    act(() => lastHanded()!.onLeave());
    fireEvent.click(screen.getByText('Easily.'));
    expect(screen.getByTestId('writer')).toHaveTextContent('writing prose in en');
  });
});

describe('a block with nothing written in it', () => {
  test('a click on its placeholder, once picked, writes in its first text', () => {
    renderWithProviders(
      <Composed body={bodyOf(heading({ en: '', it: '' }))} overrides={{ blank: () => 'Heading' }} />,
    );

    const placeholder = () => document.querySelector('[data-blank]');
    fireEvent.click(placeholder()!);
    expect(screen.queryByTestId('writer')).toBeNull();

    fireEvent.click(placeholder()!);
    expect(screen.getByTestId('writer')).toHaveTextContent('writing line in en');
    expect(placeholder()).toBeNull();
  });

  test('a block with no text written in the page keeps its placeholder', () => {
    renderWithProviders(
      <Composed
        body={bodyOf(block('cta', { label: { en: '', it: '' }, href: '' }))}
        overrides={{ blank: () => 'Button' }}
      />,
    );

    const placeholder = () => document.querySelector('[data-blank]');
    fireEvent.click(placeholder()!);
    fireEvent.click(placeholder()!);

    expect(screen.queryByTestId('writer')).toBeNull();
    expect(placeholder()).not.toBeNull();
  });
});

/** How the schema says a translated field is written in the page (§3.4); `null` when it is not one the page writes. */
function modeOf(field: FieldNode): WrittenMode | null {
  if (field.kind !== 'localized') {
    return null;
  }

  return field.meta.markdown === true ? 'prose' : field.meta.multiline === true ? 'plain' : 'line';
}

function fieldAt(fields: readonly FieldNode[], path: string): FieldNode | undefined {
  // `cards.2.title` is the field `cards.title` of a list: the index names the entry, not the field.
  const named = path
    .split('.')
    .filter((step) => !/^\d+$/.test(step))
    .join('.');

  for (const field of fields) {
    if (field.path === named) {
      return field;
    }
    if ('children' in field) {
      const found = fieldAt(field.children, path);
      if (found !== undefined) {
        return found;
      }
    }
  }

  return undefined;
}

test('every text a block writes in the page names a property of that kind in its schema', () => {
  // ⚠️ A `prose` on a property the renderer draws as plain text would be the lie of the asterisk in the callout of phase 3:
  // the bar would write a bold that the page then draws as two asterisks.
  const written = registry.blocks.filter((registration) => registration.kind !== 'Data');
  const body = bodyOf(
    ...written.map((registration) => block(registration.type, registration.example, registration.type)),
  );

  renderWithProviders(
    <PreviewLocaleContext.Provider value="en">
      <PickingContext.Provider value={composing()}>
        <ContentRenderer body={body} />
      </PickingContext.Provider>
    </PreviewLocaleContext.Provider>,
  );

  const checked: string[] = [];
  for (const registration of written) {
    const index = written.indexOf(registration);
    const element = document.querySelectorAll('[data-pickable="block"]')[index];
    const fields = readFields(registration.schema);

    for (const text of element?.querySelectorAll('[data-written]') ?? []) {
      const path = text.getAttribute('data-written') ?? '';
      const field = fieldAt(fields, path);
      expect(field, `${registration.type}.${path} is not in its schema`).toBeDefined();
      expect(modeOf(field!), `${registration.type}.${path}`).toBe(text.getAttribute('data-mode'));
      checked.push(`${registration.type}.${path}`);
    }
  }

  // The three of the voice 3 (§3.4, answer 4), and the short lines of the others (7.2): every one of them, so that a text
  // that stops being written in the page is seen here.
  expect(checked).toEqual(
    expect.arrayContaining([
      'heading.text',
      'text.markdown',
      'callout.text',
      'callout.title',
      'hero.eyebrow',
      'hero.title',
      'hero.text',
      'cardGrid.cards.0.title',
      'cardGrid.cards.2.text',
      'iconGrid.items.0.title',
      'iconGrid.items.2.text',
      'timeline.items.0.title',
      'timeline.items.1.text',
      'testimonial.quote',
      'testimonial.role',
      'accordion.title',
      'accordion.items.1.question',
      // The first answer, the one the example opens with: a closed answer is not drawn, and nothing in it is written.
      'accordion.items.0.answer',
      'tabs.tabs.1.label',
    ]),
  );
});
