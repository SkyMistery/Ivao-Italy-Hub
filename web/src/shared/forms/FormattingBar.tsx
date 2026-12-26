import { Button, Label, PopoverContent, PopoverRoot, PopoverTrigger } from '@ivao/atmosphere-react';
import {
  Bold,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Palette,
  Strikethrough,
} from 'lucide-react';
import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { TEXT_COLOURS, textColourClass, type TextColour } from '../ui/textColours';

import type { Suggestion } from './schema';
import { Suggest } from './Suggest';

/** The marks of a line the bar has a key for. */
export type FormattingMark = 'strong' | 'em' | 'strike';

/**
 * What each key of the bar does, said by whoever holds the text (design of phase 7, §3.6). The box of the panel writes the
 * signs around the selection (`MarkdownField`, `markdownEdits.ts`); the writer in the page puts a mark on the selection of
 * its document (`features/content/prose/commands.ts`). The bar is the same in the two places: a key added here is added
 * once and is there in both.
 */
export interface FormattingCommands {
  readonly mark: (mark: FormattingMark) => void;
  readonly list: (kind: 'bullets' | 'numbers') => void;
  readonly indent: (direction: 'in' | 'out') => void;
  /** The address of the link the selection is in, `''` when it is in none: what the field of the link opens on. */
  readonly linkAt: () => string;
  /** `label` is the name of a page of the site chosen from the list, for a selection with no words in it. */
  readonly link: (address: string, label: string | undefined) => void;
  readonly colour: (colour: TextColour | null) => void;
  /** Back into the text, when one of the two lists closes and the focus has gone nowhere. */
  readonly focus: () => void;
}

/**
 * ⚠️ A key pressed in one of the bar's two lists belongs to the list. The editor listens on the document for what acts on the
 * block picked, outside a field (`useSelectionShortcuts`), and a colour is a button: Escape closed the list and let go of the
 * block too, and Delete would have removed it. Radix hears Escape first, on the way down, so the list still closes.
 */
const keepKeysInside = (event: KeyboardEvent) => event.stopPropagation();

/**
 * Where the focus goes when one of the two lists closes: back in the text, unless it has already gone somewhere. ⚠️ The list
 * finishes closing after its animation, so going from the colours straight to the link, the text took the focus from the
 * link that had just opened, and that closed it.
 */
function backToTheText(event: Event, focus: () => void) {
  event.preventDefault();

  if (document.activeElement === null || document.activeElement === document.body) {
    focus();
  }
}

/**
 * The bar of formatting of a text the renderer draws with `MarkdownContent` (design of the editor, phase 3, §4.6), one piece
 * for the box of the panel and for the writer in the page (design of phase 7, §3.6): the keys, the icons, the words, the
 * colours of `TEXT_COLOURS` and the choice of a page for a link. Not a component of the closed list: a piece of the generated
 * form, lent to the editor.
 */
export function FormattingBar({
  commands,
  addresses,
  className,
}: {
  commands: FormattingCommands;
  /** What the link offers (`suggestAddresses`); with none, an address is written in full. */
  addresses: readonly Suggestion[];
  className?: string | undefined;
}) {
  const { t } = useTranslation();

  const button = (key: string, icon: ReactNode, run: () => void) => (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-8"
      aria-label={t(`form.markdown.${key}`)}
      title={t(`form.markdown.${key}`)}
      onClick={run}
    >
      {icon}
    </Button>
  );

  return (
    <div
      role="toolbar"
      aria-label={t('form.markdown.bar')}
      className={`flex flex-wrap items-center gap-0.5 ${className ?? ''}`}
    >
      {button('bold', <Bold aria-hidden className="size-4" />, () => commands.mark('strong'))}
      {button('italic', <Italic aria-hidden className="size-4" />, () => commands.mark('em'))}
      {button('strike', <Strikethrough aria-hidden className="size-4" />, () => commands.mark('strike'))}
      {button('bullets', <List aria-hidden className="size-4" />, () => commands.list('bullets'))}
      {button('numbers', <ListOrdered aria-hidden className="size-4" />, () => commands.list('numbers'))}
      {button('indent', <IndentIncrease aria-hidden className="size-4" />, () => commands.indent('in'))}
      {button('outdent', <IndentDecrease aria-hidden className="size-4" />, () => commands.indent('out'))}
      <LinkChoice commands={commands} addresses={addresses} />
      <ColourChoice commands={commands} />
    </div>
  );
}

/**
 * The address of a link: a page of the site from the list, or one of somewhere else written in full, with the same field a
 * block's button has (§4.5).
 */
function LinkChoice({
  commands,
  addresses,
}: {
  commands: FormattingCommands;
  addresses: readonly Suggestion[];
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState('');

  const write = () => {
    const label = addresses.find((suggestion) => suggestion.value === address.trim())?.label;
    commands.link(address, label);
    setOpen(false);
  };

  return (
    <PopoverRoot
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setAddress(commands.linkAt());
        }
        setOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8"
          aria-label={t('form.markdown.link')}
          title={t('form.markdown.link')}
        >
          <LinkIcon aria-hidden className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex w-[28rem] max-w-[90vw] flex-col gap-2"
        onCloseAutoFocus={(event) => backToTheText(event, commands.focus)}
        onKeyDown={(event) => {
          keepKeysInside(event);

          // Enter that chose an option of the list is taken: this is the Enter of an address written in full.
          if (event.key === 'Enter' && !event.defaultPrevented && !event.nativeEvent.isComposing) {
            event.preventDefault();
            write();
          }
        }}
      >
        <Label htmlFor="markdown-link-address">{t('form.markdown.linkAddress')}</Label>
        {/* Beside the box, because the list of the addresses opens under it and would cover a button below. */}
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <Suggest
              id="markdown-link-address"
              value={address}
              suggestions={addresses}
              only={false}
              empty={t('form.suggest.empty')}
              onChange={setAddress}
            />
          </div>
          <Button type="button" size="sm" className="shrink-0" onClick={write}>
            {t('form.markdown.linkApply')}
          </Button>
        </div>
      </PopoverContent>
    </PopoverRoot>
  );
}

/** The closed set of colours, each drawn in itself; there is no other way of writing one but by hand. */
function ColourChoice({ commands }: { commands: FormattingCommands }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8"
          aria-label={t('form.markdown.colour')}
          title={t('form.markdown.colour')}
        >
          <Palette aria-hidden className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex w-48 flex-col gap-1 p-2"
        onKeyDown={keepKeysInside}
        onCloseAutoFocus={(event) => backToTheText(event, commands.focus)}
      >
        {TEXT_COLOURS.map((colour) => (
          <Button
            key={colour}
            type="button"
            variant="ghost"
            size="sm"
            className="justify-start"
            onClick={() => {
              commands.colour(colour);
              setOpen(false);
            }}
          >
            <span className={`${textColourClass(colour)} font-semibold`}>
              {t(`form.markdown.colours.${colour}`)}
            </span>
          </Button>
        ))}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="justify-start"
          onClick={() => {
            commands.colour(null);
            setOpen(false);
          }}
        >
          {t('form.markdown.colours.none')}
        </Button>
      </PopoverContent>
    </PopoverRoot>
  );
}
