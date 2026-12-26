import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Vitest runs without globals here, so Testing Library cannot install its own hook: without this
// every render stays in the document and the next test finds two of everything.
afterEach(() => cleanup());

// jsdom declares these but does not implement them, and several Atmosphere components — anything
// built on a Radix popper: Select, Tabs, ScrollArea — measure or capture on mount. Stubs are
// enough: a test asserts on roles and text, never on a size or a pointer.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Atmosphere's `Carousel` (Embla underneath, the gallery's carousel since PR 3.11) watches which
// slides are in view on mount, and jsdom has no `IntersectionObserver` at all. A stub that never
// reports is enough for the same reason: no test here reads what is in view.
globalThis.IntersectionObserver ??= class {
  readonly root = null;
  readonly rootMargin = '0px';
  readonly thresholds = [0];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
} as unknown as typeof IntersectionObserver;

// `ThemeProvider` asks the operating system whether it prefers dark, and jsdom has no
// `matchMedia` at all. Answering "no preference" is the right stub: a test that cares about a
// theme sets it explicitly, and one that does not should get the light one deterministically.
globalThis.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
})) as typeof globalThis.matchMedia;

Element.prototype.scrollIntoView = () => {};
Element.prototype.hasPointerCapture = () => false;
Element.prototype.setPointerCapture = () => {};
Element.prototype.releasePointerCapture = () => {};

// The writer in the page (design of phase 7, §3.9) is a piece of the bundle of its own that `BodyEditor` asks for when it
// opens. Read for real, every test that draws an editor also read ProseMirror, and under the whole suite's load the first
// test of a file outlasted its five seconds. A stand-in that writes nothing; the tests of the writer itself take the real
// one back with `vi.unmock('…/prose/PageWriter')`.
vi.mock('../features/content/prose/PageWriter', () => ({ PageWriter: () => null }));
