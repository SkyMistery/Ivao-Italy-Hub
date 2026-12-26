import { fireEvent, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import type { Body } from '../../blocks';
import type { MediaLibraryQuery } from '../../shared/ui';
import { renderWithProviders } from '../../test/harness';

import { BodyEditor } from './BodyEditor';

/**
 * The writer's piece of the bundle that does not arrive (design of phase 7, §3.9): the network gone, a deploy that replaced
 * the files under an open page. The page goes on as on a locked body — a click on a text picks — and the refusal is taken:
 * left unhandled, the test runner fails the whole run on it, which is what this file would do.
 */

vi.mock('./prose/PageWriter', () => {
  throw new Error('the piece did not arrive');
});

const mediaLibrary = {
  queryKey: ['media', 'test'],
  queryFn: () => Promise.resolve({ items: [], page: 1, pageSize: 50, total: 0 }),
} as unknown as MediaLibraryQuery;

const body = {
  schemaVersion: 1,
  sections: [
    {
      id: 's1',
      key: null,
      title: { en: 'Intro', it: 'Intro' },
      layout: 'stacked',
      background: 'none',
      padding: 'md',
      width: 'default',
      blocks: [
        { id: 'b1', type: 'text', version: 1, column: 0, props: { markdown: { en: 'Some words', it: '' } } },
      ],
      sections: [],
    },
  ],
} as unknown as Body;

test('without the writer the page only picks, and nothing is left unhandled', async () => {
  const onChange = vi.fn<(changed: Body) => void>();
  renderWithProviders(
    <BodyEditor
      initial={body}
      onChange={onChange}
      toolbar={(tools) => <div role="toolbar">{tools}</div>}
      locales={['en', 'it']}
      division={{ defaultLocale: 'en', timezone: 'UTC' }}
      mediaLibrary={mediaLibrary}
      holds={() => false}
    />,
  );

  // Time for the import to be refused.
  await new Promise((resolve) => setTimeout(resolve, 50));

  fireEvent.click(screen.getByText('Some words'));
  fireEvent.click(screen.getByText('Some words'));

  expect(document.querySelector('[data-picked][data-pickable="block"]')).not.toBeNull();
  expect(document.querySelector('[data-written]')).toBeNull();
  expect(document.querySelector('[contenteditable="true"]')).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
});
