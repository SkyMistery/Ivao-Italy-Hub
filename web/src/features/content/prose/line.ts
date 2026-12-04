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

/** A line is one line: a line break, and the spaces around it, are one space. */
export function oneLine(text: string): string {
  return text.replace(/\s*\n\s*/g, ' ');
}

export function lineToDoc(text: string): Node {
  // What was saved with a line break in it (pasted, or written in the panel) goes in with a space.
  const line = oneLine(text);
  return lineSchema.node('doc', null, line === '' ? [] : [lineSchema.text(line)]);
}

export function docToLine(doc: Node): string {
  return oneLine(doc.textContent);
}
