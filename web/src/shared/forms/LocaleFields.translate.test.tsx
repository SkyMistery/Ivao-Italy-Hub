import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { z } from 'zod';

import { api } from '../api/client';
import { createTestI18n, renderWithProviders } from '../../test/harness';

import { SchemaForm } from './SchemaForm';
import { localized } from './schema';
import { PRIVACY_SEEN_KEY } from './translation';
import { TranslationOffer } from './TranslationOffer';

/**
 * «Translate from …» (design of phase 7, §4.1–§4.5): the other language's text goes to `POST /api/translate`, the answer comes
 * back into the field, and a refusal leaves the field as it was and says why. A Markdown field travels as HTML (§4.4). The
 * hub is answered by a double of `api.POST`: nothing here leaves the test.
 */

const LOCALES = ['en', 'it'] as const;
const labels = { test: { fields: { title: 'Title', subtitle: 'Subtitle', body: 'Body' } } };

const plain = z.object({ title: localized() });
const markdown = z.object({ body: localized().meta({ multiline: true, markdown: true }) });

type Answer = { data?: unknown; error?: unknown; status: number };

let answer: (body: { texts: string[] }) => Answer | Promise<Answer> = ({ texts }) => ({
  data: { texts: texts.map((text) => `[it] ${text}`) },
  status: 200,
});
const post = vi.fn(
  async (_: string, init: { body: { from: string; to: string; format: string; texts: string[] } }) => {
    const { data, error, status } = await answer(init.body);
    return { data, error, response: new Response(null, { status }) };
  },
);

// The trip the root hands down (`routes/__root.tsx`), loaded the same way.
const loadTrip = () => import('../../features/content/prose/travel');

beforeEach(() => {
  localStorage.removeItem(PRIVACY_SEEN_KEY);
  post.mockClear();
  vi.spyOn(api, 'POST').mockImplementation(post as never);
});

afterEach(() => {
  vi.restoreAllMocks();
  answer = ({ texts }) => ({ data: { texts: texts.map((text) => `[it] ${text}`) }, status: 200 });
});

function renderForm(schema: z.ZodObject, defaults: Record<string, unknown>, offered = true) {
  return renderWithProviders(
    <TranslationOffer loadTrip={offered ? loadTrip : null}>
      <SchemaForm
        schema={schema}
        defaults={defaults}
        locales={LOCALES}
        labels="test"
        submitLabel="Save"
        onSubmit={() => Promise.resolve()}
      />
    </TranslationOffer>,
    { i18n: createTestI18n(labels) },
  );
}

async function openItalian() {
  const user = userEvent.setup();
  await user.click(screen.getByRole('tab', { name: /Italian/ }));
  return user;
}

test('without the offer there is no button, and copying is still there', async () => {
  renderForm(plain, { title: { en: 'Flight plan', it: '' } }, false);
  await openItalian();

  expect(screen.getByRole('button', { name: 'Copy from English' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Translate from English' })).not.toBeInTheDocument();
  expect(screen.queryByText(/Microsoft Translator/)).not.toBeInTheDocument();
});

test('a field of words is translated as plain text and lands in the empty language', async () => {
  renderForm(plain, { title: { en: 'Flight plan', it: '' } });
  const user = await openItalian();

  // Over an empty language it goes at once, with what leaves the hub in its title.
  expect(screen.getByRole('button', { name: 'Translate from English' })).toHaveAttribute(
    'title',
    'The text is sent to Microsoft Translator to be translated.',
  );
  await user.click(screen.getByRole('button', { name: 'Translate from English' }));

  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('[it] Flight plan'));
  expect(post).toHaveBeenCalledWith('/api/translate', {
    body: { from: 'en', to: 'it', format: 'plain', texts: ['Flight plan'] },
  });
});

test('what leaves the hub is said next to the button until the member has pressed it once', async () => {
  renderForm(plain, { title: { en: 'Flight plan', it: '' } });
  const user = await openItalian();

  expect(screen.getByText('The text is sent to Microsoft Translator to be translated.')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('[it] Flight plan'));

  expect(
    screen.queryByText('The text is sent to Microsoft Translator to be translated.'),
  ).not.toBeInTheDocument();
  // Still there for whoever looks for it: where the field is written, in the question the button asks.
  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  expect(screen.getByRole('alertdialog')).toHaveTextContent(
    'The text is sent to Microsoft Translator to be translated.',
  );
  expect(localStorage.getItem(PRIVACY_SEEN_KEY)).toBe('true');
});

test('a Markdown field travels as HTML and comes back as Markdown, code left untranslated', async () => {
  answer = () => ({
    data: { texts: ['<p><strong>Benvenuti</strong> a <code class="notranslate">LIRF</code></p>'] },
    status: 200,
  });
  renderForm(markdown, { body: { en: '**Welcome** to `LIRF`', it: '' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));

  // The trip is loaded when somebody presses (`translation.ts`): under the load of the whole suite that is more than a second.
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('**Benvenuti** a `LIRF`'), {
    timeout: 10_000,
  });
  expect(post).toHaveBeenCalledWith('/api/translate', {
    body: {
      from: 'en',
      to: 'it',
      format: 'html',
      texts: ['<p><strong>Welcome</strong> to <code class="notranslate">LIRF</code></p>'],
    },
  });
});

test('a service that does not translate leaves the field as it was and says so', async () => {
  answer = () => ({
    error: {
      status: 503,
      title: 'Translation is not available right now: try again later, or write it yourself.',
    },
    status: 503,
  });
  renderForm(plain, { title: { en: 'Flight plan', it: 'Piano di volo' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  await user.click(screen.getByRole('button', { name: 'Translate and replace' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Translation is not available right now');
  expect(screen.getByRole('textbox')).toHaveValue('Piano di volo');
});

test('over a language already written it asks first: cancelled nothing leaves, confirmed it replaces', async () => {
  renderForm(plain, { title: { en: 'Flight plan', it: 'Piano di volo' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  expect(screen.getByRole('alertdialog')).toHaveTextContent('Replace what is written in Italian?');
  await user.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(post).not.toHaveBeenCalled();
  expect(screen.getByRole('textbox')).toHaveValue('Piano di volo');

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  await user.click(screen.getByRole('button', { name: 'Translate and replace' }));

  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('[it] Flight plan'));
  expect(post).toHaveBeenCalledTimes(1);
});

test('copying does not ask, even over a language already written', async () => {
  renderForm(plain, { title: { en: 'Flight plan', it: 'Piano di volo' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Copy from English' }));

  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  expect(screen.getByRole('textbox')).toHaveValue('Flight plan');
});

test('the members limit is said in its own words', async () => {
  answer = () => ({ error: { status: 429 }, status: 429 });
  renderForm(plain, { title: { en: 'Flight plan', it: '' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/Too many requests/);
  expect(screen.getByRole('textbox')).toHaveValue('');
});

test('an answer that comes after the member wrote in that language is left out, and the field says so', async () => {
  let deliver: (value: Answer) => void = () => undefined;
  answer = () => new Promise<Answer>((resolve) => (deliver = resolve));
  renderForm(plain, { title: { en: 'Flight plan', it: '' } });
  const user = await openItalian();

  await user.click(screen.getByRole('button', { name: 'Translate from English' }));
  await user.type(screen.getByRole('textbox'), 'Piano');
  deliver({ data: { texts: ['[it] Flight plan'] }, status: 200 });

  expect(await screen.findByRole('status')).toHaveTextContent(
    'The field changed while the translation was coming',
  );
  expect(screen.getByRole('textbox')).toHaveValue('Piano');
});

test('the privacy sentence is one for the whole form: once said, no field says it again', async () => {
  const both = z.object({ title: localized(), subtitle: localized() });
  renderForm(both, {
    title: { en: 'Flight plan', it: '' },
    subtitle: { en: 'Before departure', it: '' },
  });
  const user = userEvent.setup();
  for (const tab of screen.getAllByRole('tab', { name: /Italian/ })) {
    await user.click(tab);
  }
  expect(screen.getAllByText('The text is sent to Microsoft Translator to be translated.')).toHaveLength(2);

  await user.click(screen.getAllByRole('button', { name: 'Translate from English' })[0]!);
  await waitFor(() =>
    expect(
      screen.queryByText('The text is sent to Microsoft Translator to be translated.'),
    ).not.toBeInTheDocument(),
  );
});
