import { describe, expect, test } from 'vitest';

import { docToMarkdown, markdownToDoc } from './markdown';
import { htmlToMarkdown, markdownToHtml } from './travel';

/**
 * The trip of a Markdown field through the translation service (design of phase 7, §4.4): out as the schema's HTML, back
 * through the schema's parser. The converter itself, on every text of the seeds, is `markdown.test.ts`; here is what the trip
 * adds — the code marked `notranslate`, and an answer that comes back changed.
 */

const written = (source: string) => docToMarkdown(markdownToDoc(source));

describe('the trip of a translation', () => {
  test.each([
    ['words', 'Benvenuti nella divisione'],
    ['marks', '**Grassetto**, *corsivo* e ~~barrato~~'],
    ['a heading of each level', '# Uno\n\n## Due\n\n### Tre\n\n#### Quattro'],
    ['lists', '- uno\n- due\n\n1. primo\n2. secondo'],
    ['a link and a picture', 'Vedi [la pagina](/about "titolo") e ![foto](/x.png)'],
    ['a colour', 'Il :ocean[mare] e il resto'],
    ['code', 'La frequenza `LIRF_APP` alle 10:30\n\n```js\nconst a = 1;\n```'],
    ['a quote and a rule', '> citazione\n\n---\n\nfine'],
    ['a soft break', 'prima riga\nseconda riga'],
  ])('%s go out and come back as the writer writes them', (_, source) => {
    expect(htmlToMarkdown(markdownToHtml(source))).toBe(written(source));
  });

  test('code, in a line or in a block, goes out marked for the service to leave alone', () => {
    const html = markdownToHtml('Chiama `IT-APP`\n\n```\nLIRF 121.7\n```');

    expect(html).toContain('<code class="notranslate">IT-APP</code>');
    expect(html).toContain('<pre class="notranslate"><code>LIRF 121.7</code></pre>');
  });

  test('HTML written on lines of its own goes out marked too, and comes back as it was', () => {
    const source = '<div>\nLIRF 121.7\n</div>\n\ndopo';
    const html = markdownToHtml(source);

    expect(html).toContain('<div data-html="" class="notranslate">');
    expect(htmlToMarkdown(html)).toBe(written(source));
  });

  test('the translated words come back with their marks', () => {
    expect(
      htmlToMarkdown('<p><strong>Welcome</strong> to the <em>division</em></p><ul><li><p>one</p></li></ul>'),
    ).toBe('**Welcome** to the *division*\n\n- one');
  });

  test('an answer that dropped the attributes of the trip loses only what they carried', () => {
    expect(htmlToMarkdown('<h2>One</h2><h4>Three</h4><p><a href="/about">page</a></p>')).toBe(
      '# One\n\n### Three\n\n[page](/about)',
    );
  });

  test('an answer is read in a document of its own: what it carries does not run', () => {
    const before = document.body.innerHTML;

    const back = htmlToMarkdown(
      '<p>ok<script>document.body.dataset.ran = "yes"</script><img src="x" onerror="document.body.dataset.ran = \'yes\'"></p>',
    );

    expect(document.body.dataset.ran).toBeUndefined();
    expect(document.body.innerHTML).toBe(before);
    expect(back).toContain('ok');
  });
});
