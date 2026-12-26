import type { z } from 'zod';

import type { Body, SectionEnvelope } from '../../blocks';
import { readFields, type FieldNode } from '../../shared/forms';

/**
 * What «Translate what is missing» translates (design of phase 7, §4.6): every translated text of the body still empty in the
 * language on screen while another language has it. Read by the schema of each block — the same reading the panel draws its
 * form from (`readFields`) — so a text is found wherever the schema puts it: a field of the block, a field of an object, a
 * field of every entry of a list. The path is the one the writer in the page writes to and `bodyPath.ts` names
 * (`cards.2.title`, `writtenAt`).
 *
 * Section titles are not here: they name a section in the editor's tree and are never drawn for a visitor, and publication
 * does not ask them in every language (`BlockDocumentWalker.MissingLocales` reads the props of the blocks).
 */

/** One text to translate: where it goes, from which language, and whether it is Markdown, which travels as HTML (§4.4). */
export interface MissingText {
  /** The block it belongs to; `null` for a field of the row the body belongs to (a page's title, its summary). */
  readonly block: string | null;
  /** The field inside the block's props (`text`, `cards.2.title`), or the row's field (`title`). */
  readonly field: string;
  readonly from: string;
  readonly text: string;
  readonly markdown: boolean;
}

/** What a block type says about its fields: its schema, from the registry. */
export interface SchemaOfType {
  readonly type: string;
  readonly schema: z.ZodType;
}

/**
 * The language a translated value is translated from, for `locale`: none when `locale` is written already, or when no other
 * language is. With more than two languages, the first written one in the division's order — the default comes first.
 */
export function sourceOf(
  value: Readonly<Record<string, unknown>> | null | undefined,
  locale: string,
  locales: readonly string[],
): string | null {
  const written = (code: string) => {
    const text = value?.[code];
    return typeof text === 'string' && text.trim() !== '';
  };

  if (written(locale)) {
    return null;
  }

  return locales.find((code) => code !== locale && written(code)) ?? null;
}

/** A translated field of the row a body belongs to, which the owner of the editor hands it (`BodyEditor.rowTexts`). */
export interface RowText {
  readonly field: string;
  readonly value: Readonly<Record<string, string>> | null | undefined;
  readonly markdown?: boolean;
}

/** The fields of the row still to write in `locale` that another language has. */
export function missingInRow(
  fields: readonly RowText[],
  locale: string,
  locales: readonly string[],
): MissingText[] {
  return fields.flatMap(({ field, value, markdown = false }) => {
    const from = sourceOf(value, locale, locales);
    return from === null ? [] : [{ block: null, field, from, text: value?.[from] ?? '', markdown }];
  });
}

/** Every text of the body still to write in `locale` that another language has, in the order the page draws them. */
export function missingTexts(
  body: Body,
  locale: string,
  locales: readonly string[],
  types: readonly SchemaOfType[],
): MissingText[] {
  const found: MissingText[] = [];
  const fieldsOf = new Map<string, FieldNode[]>();

  const walkFields = (
    block: string,
    nodes: readonly FieldNode[],
    parent: string,
    values: unknown,
    prefix: string,
  ) => {
    if (values === null || typeof values !== 'object') {
      return;
    }

    for (const node of nodes) {
      const key = parent === '' ? node.path : node.path.slice(parent.length + 1);
      const value = (values as Record<string, unknown>)[key];

      switch (node.kind) {
        case 'localized': {
          const translated = value as Record<string, unknown> | null | undefined;
          const from = sourceOf(translated, locale, locales);
          if (from !== null) {
            found.push({
              block,
              field: `${prefix}${key}`,
              from,
              text: translated?.[from] as string,
              markdown: node.meta.markdown === true,
            });
          }
          break;
        }
        case 'object':
          walkFields(block, node.children, node.path, value, `${prefix}${key}.`);
          break;
        case 'list':
          if (Array.isArray(value)) {
            value.forEach((entry, index) =>
              walkFields(block, node.children, node.path, entry, `${prefix}${key}.${index}.`),
            );
          }
          break;
        default:
          // A setting, a file, a translated *object* (whose languages are records, not texts): nothing to translate.
          break;
      }
    }
  };

  const walkSections = (sections: readonly SectionEnvelope[]) => {
    for (const section of sections) {
      for (const block of section.blocks) {
        let fields = fieldsOf.get(block.type);
        if (fields === undefined) {
          const registration = types.find((known) => known.type === block.type);
          // A type this build does not know is drawn as unknown, and its props are not read.
          fields = registration === undefined ? [] : readFields(registration.schema);
          fieldsOf.set(block.type, fields);
        }
        walkFields(block.id, fields, '', block.props, '');
      }
      walkSections(section.sections);
    }
  };

  walkSections(body.sections);
  return found;
}

/** The text of one language of the translated field at `path` of a block's props, `''` when there is none. */
export function textAt(props: Readonly<Record<string, unknown>>, path: string, locale: string): string {
  let here: unknown = props;
  for (const step of path.split('.')) {
    if (here === null || typeof here !== 'object') {
      return '';
    }
    here = (here as Record<string, unknown>)[step];
  }

  const text =
    here !== null && typeof here === 'object' ? (here as Record<string, unknown>)[locale] : undefined;
  return typeof text === 'string' ? text : '';
}
