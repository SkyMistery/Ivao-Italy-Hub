import { useContext, useLayoutEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { usePreviewLocale } from '../shared/i18n/previewLocale';

import { usePicking, type WrittenMode } from './picking';
import { BlockWritingContext, localizedAt } from './writing';

/**
 * A text of a block that can be written where the page draws it (design of phase 7, §3.4). The component says which of its
 * texts is which property, because it is the one that knows where it draws them:
 *
 *     <H2><Written field="text" as="line">{written}</Written></H2>
 *
 * ⚠️ **Without `Picking` it draws its children and nothing else**: the public site, and the draft looked at in a tab of its
 * own (which has the context set to `null`), draw what they drew before, with no wrapper, no attribute and no handler — the
 * way a visitor's page has no drag in it. `written.test.tsx` holds it.
 *
 * In the composing context, and only when the editor hands a writer (`Picking.Writer`, absent on a locked body), the text
 * is wrapped in an element that says which field it is (`data-written`), which is how the block's click knows a click on the
 * text from a click on its air (`ContentRenderer`, `BlockView`); and while somebody writes in that field, the editor's
 * writer is drawn in its place.
 */
export function Written({
  field,
  as: mode,
  children,
}: {
  field: string;
  as: WrittenMode;
  children: ReactNode;
}) {
  const picking = usePicking();
  const writing = useContext(BlockWritingContext);
  const onScreen = usePreviewLocale();
  const { i18n } = useTranslation();
  const Writer = picking?.Writer;
  const onWrite = picking?.onWrite;
  const active =
    writing?.writing !== null && writing?.writing !== undefined && writing.writing.field === field;

  // The door of a block with nothing written in it yet: the first text of it that is drawn takes the cursor (§3.5).
  const claims = writing?.writing?.field === null;
  useLayoutEffect(() => {
    if (claims) {
      writing?.claim(field);
    }
  }, [claims, writing, field]);

  if (picking === null || writing === null || Writer === undefined || onWrite === undefined) {
    return <>{children}</>;
  }

  // ⚠️ As wide as its line, not as its words: a heading is a line of the page, and a click on it right of its last word is a
  // click on the heading, not on the air of the block. A `span` drawn as a block changes nothing of how the line is laid out.
  // A `plain` text too: it is the words of a `<p>` or of a quote, where a `div` may not stand.
  const Wrapper = mode === 'prose' ? 'div' : 'span';
  const wide = mode === 'prose' ? undefined : 'block';

  if (!active) {
    return (
      <Wrapper data-written={field} data-mode={mode} className={wide}>
        {children}
      </Wrapper>
    );
  }

  const locale = onScreen ?? i18n.language;
  const value = localizedAt(writing.block.props, field);
  const id = writing.block.id;

  return (
    <Wrapper data-written={field} data-mode={mode} data-writing="" className={wide}>
      <Writer
        // One writer per field and language: a language changed under it is a writer of its own, which never takes the
        // other one's text, nor writes into it what is left in a pause.
        key={`${field}:${locale}`}
        mode={mode}
        value={value?.[locale] ?? ''}
        locale={locale}
        others={Object.entries(value ?? {})
          .filter(([other, text]) => other !== locale && text.trim() !== '')
          .map(([other, text]) => ({ locale: other, text }))}
        at={writing.writing?.at ?? null}
        bar={writing.bar}
        onWrite={(next, gesture) => onWrite(id, field, locale, next, gesture)}
        onLeave={writing.stop}
      />
    </Wrapper>
  );
}
