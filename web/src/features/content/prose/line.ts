import { Schema, type Node } from 'prosemirror-model';

/**
 * The document of a `line` (design of phase 7, §3.4): one line of plain text, a heading or a callout's title. No marks and no
 * Markdown, because the page draws these as words: an asterisk written here is an asterisk on the page.
 */
export const lineSchema = new Schema({
  nodes: {
    doc: { content: 'text*' },
    text: {},
  },
});

export function lineToDoc(text: string): Node {
  // A line is one line: what was saved with a line break in it (pasted, or written in the panel) goes in with a space.
  const line = text.replace(/\s*\n\s*/g, ' ');
  return lineSchema.node('doc', null, line === '' ? [] : [lineSchema.text(line)]);
}

export function docToLine(doc: Node): string {
  return doc.textContent.replace(/\s*\n\s*/g, ' ');
}
