import { createContext } from 'react';

import type { BlockEnvelope } from './envelope';

/** Where a click that starts writing was, so the cursor goes there. */
export interface WritingPoint {
  readonly x: number;
  readonly y: number;
}

/**
 * Which field of the picked block is being written, if any: `field` is `null` for the door of a block with nothing written
 * in it, which the first `Written` drawn claims.
 */
export interface WritingState {
  readonly field: string | null;
  readonly at: WritingPoint | null;
}

/** What `BlockView` hands the `Written` texts of its block, in the composing context only. */
export interface BlockWriting {
  readonly block: BlockEnvelope;
  readonly writing: WritingState | null;
  readonly bar: HTMLElement | null;
  readonly claim: (field: string) => void;
  readonly stop: () => void;
}

export const BlockWritingContext = createContext<BlockWriting | null>(null);

/**
 * The translated value at a field's path: `text`, or one of a repeated entry, `cards.2.title` (the path `bodyPath.ts`
 * names problems with). `null` when there is none, or it is not a translated value.
 */
export function localizedAt(props: Record<string, unknown>, path: string): Record<string, string> | null {
  let value: unknown = props;
  for (const step of path.split('.')) {
    if (value === null || typeof value !== 'object') {
      return null;
    }
    value = (value as Record<string, unknown>)[step];
  }

  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    ),
  );
}
