import {
  AlertDescription,
  AlertRoot,
  AlertTitle,
  Badge,
  BlockQuote,
  Button,
  CardContent,
  CardRoot,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselRoot,
  type CarouselApi,
  H1,
  H2,
  H3,
  H4,
  Separator,
  Table,
  Tabs,
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, CircleCheck, Info, OctagonAlert, TriangleAlert } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { bootstrapQuery } from '../features/me/queries';
import type { LocalizedString } from '../shared/api/bootstrap';
import { useMediaFileUrl } from '../shared/api/mediaUrl';
import { ICONS } from '../shared/icons';
import { usePreviewLocale } from '../shared/i18n/previewLocale';
import { useLocalized } from '../shared/i18n/useLocalized';
import { useMoment } from '../shared/i18n/useMoment';
import type { BlockComponentProps } from '../shared/modules';
import {
  CALENDAR_VIEWS,
  CalendarView,
  Dialog,
  MarkdownContent,
  NOTICE_TONES,
  type CalendarItem,
} from '../shared/ui';

import { embedSource } from './allowlist';
import { categoryLabel, shelfOf, type ContentListData } from './data';
import { useEmbedding } from './embedding';
import { usePrinting } from './print';
import {
  ACCENTS,
  ACCORDION_OPENINGS,
  CALLOUT_TONES,
  COORDINATION_DIRECTIONS,
  GALLERY_LAYOUTS,
  STATION_KINDS,
  TABLE_ROW_STYLES,
} from './schemas';
import { siteMapTree, type SiteMapData, type SiteMapNode } from './siteMap';
import { Written } from './written';

/**
 * How the blocks of the core are drawn (design M0 §5.4, design M1 §1). All but one draw what an
 * editor typed; the data ones draw what the hub knows, which is what makes live and frozen visible
 * at all.
 *
 * A component is handed its properties and draws them. It decides nothing about the page around
 * it, and it never reads the language off a prop: `useLocalized` knows which one is on screen.
 *
 * ⚠️ No block carries a margin of its own (docs/UI-GUIDELINES.md). The space around a block is put
 * there by its section, so that the distance between two blocks does not depend on which two they
 * are. `spacer` is the declared exception, and it is a block whose whole content is the air.
 *
 * What ties a component to its schema is `core.ts`.
 */

/** Reading a property that the schema says is translated. */
function text(props: Record<string, unknown>, name: string): LocalizedString | null {
  const value = props[name];
  return value !== null && typeof value === 'object' ? (value as LocalizedString) : null;
}

function plain(props: Record<string, unknown>, name: string): string {
  return typeof props[name] === 'string' ? props[name] : '';
}

/** A property the schema declares as a closed set, back to one of its members. */
function choice<T extends string>(
  props: Record<string, unknown>,
  name: string,
  allowed: readonly T[],
  fallback: T,
): T {
  return allowed.find((candidate) => candidate === props[name]) ?? fallback;
}

function count(props: Record<string, unknown>, name: string, fallback: number): number {
  return typeof props[name] === 'number' ? props[name] : fallback;
}

function flag(props: Record<string, unknown>, name: string, fallback: boolean): boolean {
  return typeof props[name] === 'boolean' ? props[name] : fallback;
}

/** The identifier of a file, when the property holds one. */
function media(props: Record<string, unknown>, name: string): number | null {
  return typeof props[name] === 'number' ? props[name] : null;
}

/** The entries of a repeatable property, each of them read like a small set of properties. */
function entries(props: Record<string, unknown>, name: string): Record<string, unknown>[] {
  const value = props[name];
  return Array.isArray(value)
    ? value.filter((entry): entry is Record<string, unknown> => entry !== null && typeof entry === 'object')
    : [];
}

/**
 * An address an editor typed, which is an address this hub does not own: it never carries our
 * referrer and never gets a handle on the window it came from. Written once because seven blocks
 * link somewhere.
 */
function OutsideLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const outside = href.startsWith('http://') || href.startsWith('https://');

  return (
    <a
      href={href}
      {...(className === undefined ? {} : { className })}
      {...(outside ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      {children}
    </a>
  );
}

/** An icon an editor chose out of the allow list, drawn, or nothing when the name is not on it. */
function ChosenIcon({ name, className }: { name: string; className: string }) {
  const Icon = ICONS[name];
  return Icon === undefined ? null : <Icon className={className} aria-hidden />;
}

/**
 * How many columns a grid stands in. Literal classes, because Tailwind reads the source; container
 * variants, because the width that decides is the column the block stands in and not the window
 * (`ContentRenderer.tsx`, `COLUMN_SPAN`).
 */
const GRID_OF: Record<number, string> = {
  2: '@view-sm:grid-cols-2',
  3: '@view-sm:grid-cols-2 @view-md:grid-cols-3',
  4: '@view-sm:grid-cols-2 @view-md:grid-cols-4',
};

function gridOf(columns: number): string {
  return GRID_OF[columns] ?? GRID_OF[3]!;
}

// ---- the accent of a block -------------------------------------------------------------------

/**
 * The four accents (`schemas.ts`, `ACCENTS`), as a pair of classes each: one for a glyph, one for a
 * rule (12 September 2026, `decisions/2026-09-12-il-sito-ha-un-colore.md`).
 *
 * Every pair is `light dark:dark`, and that is what makes an accent work inside a **dark ground**
 * without a second decision anywhere: a section on `brand`, `deep`, `dark` or `aurora` carries the
 * class `dark`, so the dark half of the pair is the one that applies in there — on a light page and
 * in a dark one alike.
 *
 * ⚠️ **Graphics only, never a word.** WCAG asks 3 : 1 of a graphic and 4.5 : 1 of text, and the
 * brand's orange does not reach the second everywhere these can stand: `product-artifice-low` is
 * 4.5 : 1 on white but **3.7 : 1** on the `accent` ground, and `artifice-dark` is 3.2 : 1 on white
 * already. So an accent draws an icon, the rule above a card and the bar above a hero — and a hero's
 * overline stays the secondary grey it was. Calculated, lightest case of each pair: ocean-600 6.8 : 1
 * on white and 5.6 : 1 on `ocean-50`, aurora-mid 7.6 : 1, artifice-low 4.5 : 1; and on the darkest
 * ground of the four, aurora-light 3.8 : 1 and artifice-light 7.5 : 1.
 *
 * `brand` is `text-primary`, which is exactly what these blocks drew before there was a choice.
 */
const ACCENT_GLYPH: Record<(typeof ACCENTS)[number], string> = {
  brand: 'text-primary',
  ocean: 'text-ocean-600 dark:text-ocean-300',
  aurora: 'text-product-aurora-mid dark:text-product-aurora-light',
  artifice: 'text-product-artifice-low dark:text-product-artifice-light',
};

/**
 * The same four as the colour of a **whole** border, for an element whose only border has a width on
 * one side: the spine of a timeline is `border-l`, so colouring four sides paints one.
 */
const ACCENT_EDGE: Record<(typeof ACCENTS)[number], string> = {
  brand: 'border-primary',
  ocean: 'border-ocean-600 dark:border-ocean-300',
  aurora: 'border-product-aurora-mid dark:border-product-aurora-light',
  artifice: 'border-product-artifice-low dark:border-product-artifice-light',
};

/**
 * And the same four on the **top** edge alone, for an element that already has a border on every
 * side. ⚠️ Seen in a browser and not deduced: a card of Atmosphere draws a hairline all the way
 * round, so `border-t-2` with a colour for every side turned the whole card into an outline in that
 * colour — handsome, and not what a rule above a card is. `border-t-*` leaves the other three to the
 * theme, which is what keeps a grid of cards quiet enough to have four accents in the catalogue.
 */
const ACCENT_TOP: Record<(typeof ACCENTS)[number], string> = {
  brand: 'border-t-primary',
  ocean: 'border-t-ocean-600 dark:border-t-ocean-300',
  aurora: 'border-t-product-aurora-mid dark:border-t-product-aurora-light',
  artifice: 'border-t-product-artifice-low dark:border-t-product-artifice-light',
};

/** Which accent a block was given, or the one it always had. */
function accentOf(props: Record<string, unknown>): (typeof ACCENTS)[number] {
  return choice(props, 'accent', ACCENTS, 'brand');
}

// ---- heading ---------------------------------------------------------------------------------

export function HeadingBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const written = (
    <Written field="text" as="line">
      {read(text(props, 'text'))}
    </Written>
  );
  const level = typeof props.level === 'number' ? props.level : 2;

  switch (level) {
    case 1:
      return <H1>{written}</H1>;
    case 2:
      return <H2>{written}</H2>;
    case 3:
      return <H3>{written}</H3>;
    default:
      return <H4>{written}</H4>;
  }
}

// ---- text ------------------------------------------------------------------------------------

export function TextBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  return (
    <Written field="markdown" as="prose">
      <MarkdownContent source={read(text(props, 'markdown'))} />
    </Written>
  );
}

// ---- callout ---------------------------------------------------------------------------------

/**
 * The tone a coordinator chooses, in the vocabulary the design system speaks. Atmosphere has three
 * variants and we want four tones, so the icon carries the difference between a warning and a
 * refusal: colour alone would say nothing to a reader who cannot tell two colours apart
 * (docs/UI-GUIDELINES.md).
 *
 * «Careful» is yellow and «Important» red (issue #358): a warning drawn in the red of a refusal read
 * as one. The yellow is the `Notice`'s own (`NOTICE_TONES`), written once for both: the theme has
 * the scale, and only Atmosphere's alert lacks the variant.
 */
const CALLOUT_STYLE = {
  info: { variant: 'default', className: '', Icon: Info },
  success: { variant: 'success', className: '', Icon: CircleCheck },
  warning: {
    variant: NOTICE_TONES.warning.variant,
    className: NOTICE_TONES.warning.className,
    Icon: TriangleAlert,
  },
  danger: { variant: 'destructive', className: '', Icon: OctagonAlert },
} as const;

export function CalloutBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const tone = CALLOUT_TONES.find((candidate) => candidate === props.tone) ?? 'info';
  const { variant, className, Icon } = CALLOUT_STYLE[tone];
  const title = read(text(props, 'title'));

  // Atmosphere's parts rather than its `Alert`, which always draws a title: a callout may be only its
  // text, and an empty title pushed that text a line below the icon. The icon is the first child,
  // which is what the variant places in the corner; with no title the text follows it directly, and
  // the variant's own `[&>svg+div]` lifts it onto the icon's line once its top margin is gone.
  return (
    <AlertRoot variant={variant} className={className}>
      <Icon aria-hidden className="size-4" />
      {title === '' ? null : (
        <AlertTitle>
          <Written field="title" as="line">
            {title}
          </Written>
        </AlertTitle>
      )}
      <AlertDescription className={title === '' ? 'mt-0' : undefined}>
        <Written field="text" as="prose">
          <MarkdownContent source={read(text(props, 'text'))} />
        </Written>
      </AlertDescription>
    </AlertRoot>
  );
}

// ---- cta -------------------------------------------------------------------------------------

export function CtaBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const href = plain(props, 'href');
  const external = href.startsWith('http://') || href.startsWith('https://');

  return (
    <div>
      <Button asChild>
        {/* An address an editor typed is an address the hub does not own: it never carries our
            referrer and never gets a handle on the window it came from. */}
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
          {read(text(props, 'label'))}
        </a>
      </Button>
    </div>
  );
}

// ---- what every data block shares --------------------------------------------------------------

/**
 * The two states a data block is in before it has anything to draw. Written once because seven
 * blocks have them, and because the distinction is easy to lose: `undefined` is "the answer is on
 * its way" and an empty answer is "there are none", and the two must never look the same.
 */
function NoRows({ pending, empty }: { pending: boolean; empty: string }) {
  const { t } = useTranslation();

  return <p className="text-muted-foreground text-sm">{pending ? t('common.loading') : empty}</p>;
}

/** A figure, drawn large, under what it counts. The tile of `stats` and of `networkStats`. */
function Figure({ value, caption }: { value: number; caption: string }) {
  const { i18n } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="text-3xl font-semibold tabular-nums">
        {new Intl.NumberFormat(i18n.language).format(value)}
      </span>
      <span className="text-muted-foreground text-sm">{caption}</span>
    </div>
  );
}

// ---- linkList (data) -------------------------------------------------------------------------

/** What `LinkListProvider` answers with. Read defensively: it is JSON off the wire. */
interface LinkListData {
  items?: { title?: LocalizedString; url?: string; description?: LocalizedString | null }[];
}

export function LinkListBlock({ data }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const items = (data as LinkListData | null | undefined)?.items;

  if (items === undefined || items.length === 0) {
    return <NoRows pending={items === undefined} empty={t('blocks.linkList.empty')} />;
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item.url} className="flex flex-col">
          <a
            href={item.url}
            className="text-primary underline underline-offset-2"
            target="_blank"
            rel="noreferrer noopener"
          >
            {read(item.title)}
          </a>
          {item.description ? (
            <span className="text-muted-foreground text-sm">{read(item.description)}</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

// ---- hero ------------------------------------------------------------------------------------

/** The ground a hero stands on. One of the three blocks allowed one of its own (§1.4). */
const HERO_TONE = {
  plain: 'bg-card text-card-foreground border-border border',
  muted: 'bg-muted text-foreground',
  // The same pale blue the `accent` ground of a section became on 12 September, and `text-foreground`
  // instead of `--accent-foreground`: that token is fuselage-500, so the body of a hero on this tone
  // was a grey on a grey at 3.6 : 1 — enough for the title, which is large, and not for the line
  // under it. Calculated, and the reason this line changed rather than only the section's ground.
  accent: 'bg-ocean-50 text-foreground dark:bg-ocean-900',
} as const;

export function HeroBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const read = useLocalized();
  const tone = choice(props, 'tone', ['plain', 'muted', 'accent'] as const, 'muted');
  const align = choice(props, 'align', ['left', 'center'] as const, 'left');
  const picture = media(props, 'mediaId');
  const eyebrow = read(text(props, 'eyebrow'));
  const body = read(text(props, 'text'));
  const accent = accentOf(props);

  // The picture stands beside the words rather than behind them. Behind, it would need a veil to
  // keep the text readable, and a veil is a colour that is not a token of the theme.
  const words = (
    <div
      className={`flex flex-col gap-4 ${align === 'center' && picture === null ? 'items-center text-center' : ''}`}
    >
      {/* The accent of a hero is this bar and not the overline beside it: an overline is a word, and
          an accent never colours a word (`ACCENT_GLYPH`). `bg-current` takes the colour the pair
          sets on the text, so the bar and an icon elsewhere cannot drift apart. */}
      <span className={`h-1 w-12 rounded-full ${ACCENT_GLYPH[accent]} bg-current`} aria-hidden />
      {eyebrow === '' ? null : (
        <span className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
          <Written field="eyebrow" as="line">
            {eyebrow}
          </Written>
        </span>
      )}
      <H1>
        <Written field="title" as="line">
          {read(text(props, 'title'))}
        </Written>
      </H1>
      {body === '' ? null : (
        <p className="max-w-prose text-lg leading-relaxed">
          <Written field="text" as="plain">
            {body}
          </Written>
        </p>
      )}
      <HeroActions props={props} />
    </div>
  );

  return (
    <section className={`rounded-lg p-8 @view-md:p-12 ${HERO_TONE[tone]}`}>
      {picture === null ? (
        words
      ) : (
        <div className="grid grid-cols-1 items-center gap-8 @view-md:grid-cols-2">
          {words}
          <img src={mediaFileUrl(picture)} alt="" className="w-full rounded-lg object-cover" loading="lazy" />
        </div>
      )}
    </section>
  );
}

function HeroActions({ props }: { props: Record<string, unknown> }) {
  const read = useLocalized();
  const buttons = (['primary', 'secondary'] as const)
    .map((name) => ({ name, value: props[name] }))
    .filter(
      (entry): entry is { name: 'primary' | 'secondary'; value: Record<string, unknown> } =>
        entry.value !== null && typeof entry.value === 'object',
    )
    .filter((entry) => plain(entry.value, 'href') !== '');

  if (buttons.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {buttons.map((entry) => (
        <Button key={entry.name} asChild variant={entry.name === 'primary' ? 'primary' : 'secondary'}>
          <OutsideLink href={plain(entry.value, 'href')}>{read(text(entry.value, 'label'))}</OutsideLink>
        </Button>
      ))}
    </div>
  );
}

// ---- image -----------------------------------------------------------------------------------

/**
 * A picture drawn the whole width it is given. How much of its column that is — `widthPercent`, or the `width` of an
 * older body — is the renderer's wrapper, like its alignment (`BlockRegistration.resizable`, design of the editor's
 * phase 3, §5.3): the block draws neither.
 */
export function ImageBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const read = useLocalized();
  const id = media(props, 'mediaId');
  const caption = read(text(props, 'caption'));
  // Empty is a decorative picture, and a decorative picture is one a screen reader skips.
  // Anything else would be reading a file name aloud (design M1 §1.2, decision of 6 Sep 2026).
  const alt = read(text(props, 'alt'));

  if (id === null) {
    return null;
  }

  const picture = (
    <img
      src={mediaFileUrl(id)}
      alt={alt}
      className={`w-full ${flag(props, 'rounded', true) ? 'rounded-lg' : ''}`}
      loading="lazy"
    />
  );

  const src = mediaFileUrl(id);

  return (
    <figure className="flex w-full flex-col gap-2">
      {flag(props, 'fullscreen', true) ? (
        <FullScreenPicture pictures={[{ src, alt, caption }]} start={0}>
          {picture}
        </FullScreenPicture>
      ) : (
        picture
      )}
      {caption === '' ? null : <figcaption className="text-muted-foreground text-sm">{caption}</figcaption>}
    </figure>
  );
}

/** A picture as the blocks hand it to the full screen: its file, and its words already in the language on screen. */
interface ShownPicture {
  readonly src: string;
  /** Empty is decoration. */
  readonly alt: string;
  readonly caption: string;
}

/**
 * A picture that opens at the size of the window when it is clicked (design of the editor's phase 3, §5.3): the core's
 * `Dialog` of the closed list, named by the alternative text, closed by its «X» or by Esc. Written once among the
 * blocks, for the picture block and for the gallery (§5.2, PR 3.11), which hands it every picture it has and the one
 * that was clicked: with more than one, two arrows in the bar of the window — and the arrow keys — go through the others,
 * round from the last to the first, and the window takes the name of the picture it shows.
 *
 * The page's picture is the trigger, a button around it: a button and not a link, so the draft opened in a tab of its
 * own (§4.7), where links are stopped, still opens it. While a page is composed the click picks the block instead,
 * taken in the capture phase before it gets here (`BlockView`). Each picture of a gallery is a trigger of its own, so
 * that closing the window puts the focus back on the one that opened it, as a dialog should.
 *
 * The button's name says what it does and keeps the alternative text in it, which its own name would otherwise
 * replace; a decorative picture has none, and the window is named by the caption, or by the block's name.
 */
function FullScreenPicture({
  pictures,
  start,
  children,
}: {
  pictures: readonly ShownPicture[];
  /** The picture the trigger shows, where the window opens. */
  start: number;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(start);
  const many = pictures.length > 1;
  const opened = pictures[start] ?? { src: '', alt: '', caption: '' };
  const shown = pictures[at] ?? opened;

  const count = pictures.length;
  // Round, both ways: past the last picture comes the first again, as in every window of pictures a reader has met.
  const step = (by: -1 | 1) => setAt((current) => (current + by + count) % count);

  // The arrow keys anywhere in the window, not only on its arrows: the focus may be on the «X». A modal window keeps the
  // focus inside it, so nothing else on the page hears them while it is open.
  useEffect(() => {
    if (!open || count < 2) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const by = event.key === 'ArrowLeft' ? -1 : 1;
        setAt((current) => (current + by + count) % count);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, count]);

  return (
    <Dialog
      size="screen"
      open={open}
      onOpenChange={(next) => {
        // Every time it opens, it opens on the picture that was clicked.
        if (next) {
          setAt(start);
        }
        setOpen(next);
      }}
      title={shown.alt || shown.caption || t(many ? 'blocks.gallery.label' : 'blocks.image.label')}
      trigger={
        <button
          type="button"
          aria-label={
            opened.alt === ''
              ? t('blocks.image.enlarge')
              : t('blocks.image.enlargeNamed', { name: opened.alt })
          }
          className="focus-visible:ring-ring block w-full cursor-zoom-in rounded-lg focus-visible:ring-2 focus-visible:outline-hidden"
        >
          {children}
        </button>
      }
    >
      {/* With arrows, the window is at least as wide as its bar, however small the picture: the bar is out of the flow,
          and the window takes its width from what is in it. */}
      <div className={`grid gap-3 ${many ? 'min-w-[min(15rem,calc(100vw-3.5rem))]' : ''}`}>
        {/* The limits in the window's units, not in percent of the dialog: the dialog takes its width from the picture,
            and a picture limited by the height has to say so to the width it gives. A picture smaller than the window
            keeps its own size: stretched, it would be blurred. */}
        <img
          src={shown.src}
          alt={shown.alt}
          className="mx-auto max-h-[calc(100dvh-8rem)] max-w-[calc(100vw-3.5rem)] object-contain"
        />
        {shown.caption === '' ? null : (
          <p className="text-muted-foreground text-center text-sm">{shown.caption}</p>
        )}
      </div>
      {many ? (
        // In the bar above the picture, across from the «X»: the picture keeps the whole room it had alone, and the
        // arrows never sit on it.
        <div className="absolute top-2 left-3 flex items-center gap-2">
          <Button variant="outline" size="icon" className="size-8 rounded-full" onClick={() => step(-1)}>
            <ChevronLeft aria-hidden className="size-4" />
            <span className="sr-only">{t('blocks.gallery.previous')}</span>
          </Button>
          {/* Said when it changes: the window's name changes with the picture, and a name is not read again. */}
          <span aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
            {t('blocks.gallery.position', { index: at + 1, count: pictures.length })}
          </span>
          <Button variant="outline" size="icon" className="size-8 rounded-full" onClick={() => step(1)}>
            <ChevronRight aria-hidden className="size-4" />
            <span className="sr-only">{t('blocks.gallery.next')}</span>
          </Button>
        </div>
      ) : null}
    </Dialog>
  );
}

// ---- video -----------------------------------------------------------------------------------

const ASPECT = {
  '16x9': 'aspect-video',
  '4x3': 'aspect-[4/3]',
  '1x1': 'aspect-square',
} as const;

export function VideoBlock({ props }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const aspect = ASPECT[choice(props, 'aspect', ['16x9', '4x3', '1x1'] as const, '16x9')];
  const caption = read(text(props, 'caption'));
  const address = plain(props, 'url');

  // An address plays in a frame, and only on a host the allow list knows how to build one for
  // (design M1 §1.2). There is no file of the library to play: the library takes no video, and a
  // video lives on its host (#359, Carmine, 28 October 2026). A body written before that with a
  // `mediaId` here pointed at a picture, the only thing the picker could offer, and shows nothing.
  const framed = address === '' ? null : embedSource(address);

  const player =
    framed !== null ? (
      <iframe
        src={framed}
        title={caption === '' ? t('blocks.video.label') : caption}
        allowFullScreen
        className={`w-full rounded-lg border-0 ${aspect}`}
      />
    ) : (
      <p className="border-border text-muted-foreground rounded-md border border-dashed p-4 text-sm">
        {t('blocks.video.notAllowed')}
      </p>
    );

  return (
    <figure className="flex flex-col gap-2">
      {player}
      {caption === '' ? null : <figcaption className="text-muted-foreground text-sm">{caption}</figcaption>}
    </figure>
  );
}

// ---- embed -----------------------------------------------------------------------------------

export function EmbedBlock({ props }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const framed = embedSource(plain(props, 'url'));
  const title = read(text(props, 'title'));

  if (framed === null) {
    return (
      <p className="border-border text-muted-foreground rounded-md border border-dashed p-4 text-sm">
        {t('blocks.embed.notAllowed')}
      </p>
    );
  }

  return (
    <iframe
      src={framed}
      // The name of the frame, and the reason `title` is not optional: without it somebody reading
      // with a keyboard finds a box with nothing to say what is inside.
      title={title}
      allowFullScreen
      style={{ height: `${Math.max(120, Math.min(count(props, 'height', 480), 2000))}px` }}
      className="w-full rounded-lg border-0"
    />
  );
}

// ---- interactive -----------------------------------------------------------------------------

/** The most a frame is given, however tall it says it is. Past this it scrolls (Carmine, 5 November 2026). */
const TALLEST_FRAME = 2000;

/** A bar coming back this soon after it went is the answer to its going, and not somebody's choice. */
const A_BAR_BACK_AT_ONCE = 1000;

interface FrameBar {
  readonly on: boolean;
  /** When it last went. */
  readonly wentAt: number;
  /** The width of the frame at which it came back at once: there it stays. */
  readonly staysAt: number | null;
}

const NO_BAR: FrameBar = { on: false, wentAt: Number.NEGATIVE_INFINITY, staysAt: null };

/**
 * The scroll bar of a frame, after it asked for this height.
 *
 * ⚠️ A bar takes width, a drawing scaled by its `viewBox` is then shorter, and what it says with the bar
 * is less than what it would need without it. That is the fault this exists for, in both directions: left
 * to the browser below the limit, the bar stays for good on any drawing taller than the room it was first
 * given (the guidelines' own example did it, at every width); taken at its word around the limit, a
 * drawing of 2005 px would say 1977 with the bar, lose the bar, say 2005, and so on for ever.
 *
 * So the bar goes whenever what the frame says fits, and only what comes next tells whether that was
 * true: back at once means it did not fit without it, and at that width the bar stays. This knows nothing
 * about how wide a bar is (a fragment can style its own, and the browser's zoom changes it) nor about how
 * the content scales.
 */
function barAfter(bar: FrameBar, asked: number, width: number, now: number): FrameBar {
  if (asked > TALLEST_FRAME) {
    return bar.on
      ? bar
      : { ...bar, on: true, staysAt: now - bar.wentAt < A_BAR_BACK_AT_ONCE ? width : bar.staysAt };
  }

  return !bar.on || bar.staysAt === width ? bar : { ...bar, on: false, wentAt: now };
}

/**
 * An animation, or a small thing with choices in it, written by somebody and run **in a frame that
 * can do nothing** (12 September 2026, `decisions/2026-09-12-il-blocco-interattivo.md`).
 *
 * What makes it safe is not this component: it is the frame's own origin. `sandbox` without
 * `allow-same-origin` puts the document in an opaque origin — no cookies, no access to this page,
 * no request to our API that carries anybody's session — and the endpoint that serves it sends
 * `default-src 'none'`, so it has no network at all. This component only draws the box.
 *
 * ⚠️ Three things it is careful about, and each has a reason a test would not find on its own:
 * the address comes from the **embedding context**, because a block does not know which page or
 * which version it is part of; the height arrives as a message from that one frame and is clamped,
 * because a frame is allowed to say how tall it is and nothing else; and printing draws **nothing**
 * — the description stays, the frame folds away, because a rectangle nobody can touch is not worth
 * the paper (Carmine, 12 September: "un banner non serve a nulla").
 */
export function InteractiveBlock({ id, staff = false, props }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const embedding = useEmbedding();
  const printing = usePrinting();
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(() => count(props, 'minHeight', 320));
  const [refused, setRefused] = useState<{ kind: string; detail: string } | null>(null);
  const [bar, setBar] = useState(NO_BAR);

  const title = read(text(props, 'title'));
  const description = read(text(props, 'description'));
  const address = id === undefined || embedding === null ? null : embedding.frameUrl(id);

  // The height, and the theme, which are the only two things that cross the boundary. Both are
  // written here rather than in the frame: what arrives is one number from one window, and what
  // leaves is one flag.
  useEffect(() => {
    const element = frame.current;
    if (element === null) {
      return;
    }

    const tellTheTheme = () =>
      element.contentWindow?.postMessage(
        { hub: 'embed-theme', dark: element.closest('.dark') !== null },
        '*',
      );

    const onMessage = (event: MessageEvent) => {
      // ⚠️ From **this** frame and nothing else: `event.source` is the window that sent it, and a
      // message from any other one is somebody else's business. Then a number, clamped: the frame
      // says how tall it is, and cannot say anything that makes a page scroll for ever.
      if (event.source !== element.contentWindow) {
        return;
      }

      const message = event.data as {
        hub?: string;
        height?: unknown;
        kind?: unknown;
        detail?: unknown;
      };

      // What the browser refused inside the frame, or what threw in there. Neither reaches this page
      // on its own — a refusal lands in the frame's own console and dies — so the frame says it, and
      // this is where it is heard. Two strings, drawn as text and never run.
      if (message?.hub === 'embed-refused' && typeof message.kind === 'string') {
        setRefused({
          kind: message.kind,
          detail: typeof message.detail === 'string' ? message.detail.slice(0, 120) : '',
        });
        return;
      }

      if (message?.hub !== 'embed-height' || typeof message.height !== 'number') {
        return;
      }

      const asked = Math.round(message.height);
      setHeight(Math.min(Math.max(asked, 80), TALLEST_FRAME));
      const now = performance.now();
      setBar((was) => barAfter(was, asked, element.clientWidth, now));
    };

    window.addEventListener('message', onMessage);
    element.addEventListener('load', tellTheTheme);

    // The theme can change under a frame that is already there, and a dark section can hold one.
    const theme = new MutationObserver(tellTheTheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.removeEventListener('message', onMessage);
      element.removeEventListener('load', tellTheTheme);
      theme.disconnect();
    };
    // ⚠️ `printing` because the frame is taken out of the page and what comes back is a new one, and a
    // cancelled print does it too: listening to the old one, the page would never hear it again.
  }, [address, printing]);

  const caption = description === '' ? null : <p className="text-muted-foreground text-sm">{description}</p>;

  /**
   * ⚠️ Only the staff, like the badge on a captured data block and the notice on a block of a type
   * nobody registered. A visitor reading an operational document is not the person who can fix an
   * animation that tried to open the network, and telling them would be noise on a page they came to
   * read. Whoever composes sees it in the editor, which is the moment it is worth knowing.
   */
  const refusal =
    !staff || refused === null ? null : (
      <p className="text-destructive text-sm">
        {t(refused.kind === 'policy' ? 'blocks.interactive.refused' : 'blocks.interactive.threw', {
          detail: refused.detail,
        })}
      </p>
    );

  // On paper the frame is a white rectangle nobody can press, so it goes; what the author wrote
  // about it is prose of the document and stays.
  if (printing) {
    return caption;
  }

  if (address === null) {
    // The same discipline as an unknown block: a visitor is shown nothing, and whoever is composing
    // is told why rather than left looking at a gap. It happens in the gallery, and on a preview of
    // a body that has never been saved — there is no row to ask the server about yet.
    return (
      <p className="border-border text-muted-foreground rounded-md border border-dashed p-4 text-sm">
        {t('blocks.interactive.unavailable')}
      </p>
    );
  }

  return (
    <figure className="flex flex-col gap-2">
      <iframe
        ref={frame}
        src={address}
        title={title === '' ? t('blocks.interactive.label') : title}
        // ⚠️ `allow-scripts` and **nothing else**. Adding `allow-same-origin` here would put the
        // frame back in our origin and hand a pasted script the reader's session: it is the single
        // line that the whole design rests on, and `blocks.test.tsx` fails if it changes.
        sandbox="allow-scripts"
        // ⚠️ Here and not in the shell, for two reasons. The limit is this page's, and it is the page that
        // has it in one place. And the frame of a public page is kept for a year: a version already in
        // somebody's cache has the shell it was published with, and it obeys this all the same. An old
        // attribute, and every engine applies a change to it on a frame already loaded (5 November 2026).
        scrolling={bar.on ? 'auto' : 'no'}
        loading="lazy"
        // ⚠️ `print:hidden` as well as the context above, and the two are not the same thing. The
        // context is how a **document** prints — `PrintContext` takes the frame out of the page
        // before the paper is drawn, the way it unfolds tabs and accordions (G14). This class is for
        // everywhere else: a page printed from a browser's own menu fires no event this application
        // hears, and a rectangle nobody can press is not worth the paper wherever it appears.
        className="w-full border-0 print:hidden"
        style={{ height: `${height}px` }}
      />
      {caption}
      {refusal}
    </figure>
  );
}

// ---- timeline --------------------------------------------------------------------------------

export function TimelineBlock({ props }: BlockComponentProps) {
  const moment = useMoment();
  const read = useLocalized();
  const steps = choice(props, 'variant', ['steps', 'timeline'] as const, 'steps') === 'steps';
  const items = entries(props, 'items');
  const accent = accentOf(props);

  // The month in words, in the language: a step of a timeline is read, not compared (note 2026-10-31-il-formato-della-data).
  const day = (value: unknown): string => moment(value, { dateStyle: 'long', time: false });

  return (
    <ol
      className={steps ? `grid grid-cols-1 gap-6 ${gridOf(Math.min(items.length || 1, 3))}` : 'flex flex-col'}
    >
      {items.map((item, index) => {
        const when = day(item.date);
        const body = read(text(item, 'text'));

        return (
          <li
            key={index}
            className={
              steps
                ? 'flex flex-col gap-2'
                : // The spine of a timeline is a graphic, so it takes the accent; on `steps` there is
                  // no line to take it and the icon carries it alone.
                  `flex flex-col gap-2 border-l pb-6 pl-6 last:pb-0 ${ACCENT_EDGE[accent]}`
            }
          >
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              {typeof item.icon === 'string' ? (
                <ChosenIcon name={item.icon} className={`size-4 ${ACCENT_GLYPH[accent]}`} />
              ) : (
                // The number is what says "step three of five" when no icon was chosen; on a
                // timeline it is the marker on the line.
                //
                // ⚠️ `text-foreground` and not the secondary grey it was until 12 September 2026:
                // 12px on the pill's own ground measured **4.15 : 1** on a dark ground and 3.96 : 1
                // on the tinted one, where AA asks 4.5. Found by adding a timeline to the grounds
                // that `e2e/contrast.spec.ts` measures, which is the only reason anybody looked: the
                // number was never secondary text, it is the marker of the step.
                <span className="bg-muted text-foreground flex size-6 items-center justify-center rounded-full text-xs tabular-nums">
                  {index + 1}
                </span>
              )}
              {when === '' ? null : <time className="tabular-nums">{when}</time>}
            </div>
            <H4>
              <Written field={`items.${String(index)}.title`} as="line">
                {read(text(item, 'title'))}
              </Written>
            </H4>
            {body === '' ? null : (
              <p className="text-muted-foreground">
                <Written field={`items.${String(index)}.text`} as="plain">
                  {body}
                </Written>
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// ---- table -----------------------------------------------------------------------------------

const CELL_ALIGN = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

/**
 * How the rows are told apart (`rowStyle`, PR 3.12). Atmosphere draws a line under every row, which is `lines`; the other
 * two take it away. The band of `striped` is the colour of the text, faint: it reads on every one of the eight
 * backgrounds and in both themes, where a colour of its own would have had to be measured against each (the rule of no
 * free colour, `docs/UI-GUIDELINES.md`). The heading keeps its line in all three: it is not one of the rows.
 */
const ROW_STYLE = {
  lines: undefined,
  striped: 'border-b-0 even:bg-current/5',
  plain: 'border-b-0',
} as const;

export function TableBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const columns = entries(props, 'columns');
  const caption = read(text(props, 'caption'));
  const rowClass = ROW_STYLE[choice(props, 'rowStyle', TABLE_ROW_STYLES, 'lines')];

  const alignOf = (index: number) =>
    CELL_ALIGN[choice(columns[index] ?? {}, 'align', ['left', 'center', 'right'] as const, 'left')];

  return (
    // No wrapper of our own: Atmosphere's table already puts itself in a box that scrolls
    // (`relative w-full overflow-auto`), which is exactly what a table wider than its column needs.
    // Measured rather than assumed — a second wrapper here passed the e2e that measures the page
    // just as happily with it removed, which is how it was found to be a copy of something that
    // already existed (CLAUDE.md §2).
    <>
      <Table
        {...(caption === '' ? {} : { caption })}
        columns={columns.map((column, index) => ({
          label: read(text(column, 'label')),
          className: alignOf(index),
        }))}
        rows={entries(props, 'rows').map((row) => ({
          ...(rowClass === undefined ? {} : { className: rowClass }),
          columns: entries(row, 'cells').map((cell, index) => ({
            value: read(text(cell, 'text')),
            className: alignOf(index),
          })),
        }))}
      />
    </>
  );
}

// ---- frequencyTable (G14) --------------------------------------------------------------------

/**
 * The frequencies of a SOP, as a table whose headings are the block's own words and not the
 * editor's: the columns are fixed, so a coordinator fills rows and never draws a table.
 */
export function FrequencyTableBlock({ props }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const caption = read(text(props, 'caption'));
  const column = (name: string) => t(`blocks.frequencyTable.columns.${name}`);
  const stations = entries(props, 'stations');
  // The name said on the frequency, copied from IVAO's position since PR 3.14 (design §5.8): a table
  // written before, or one whose rows have none, draws the columns it always had.
  const named = stations.some((station) => plain(station, 'name').trim() !== '');

  return (
    <Table
      {...(caption === '' ? {} : { caption })}
      columns={[
        { label: column('callsign') },
        ...(named ? [{ label: column('name') }] : []),
        { label: column('frequency') },
        { label: column('kind') },
        { label: column('cpdlc') },
        { label: column('minimumRating') },
        { label: column('note') },
      ]}
      rows={stations.map((station) => ({
        columns: [
          { value: plain(station, 'callsign'), className: 'font-mono' },
          ...(named ? [{ value: plain(station, 'name') }] : []),
          { value: plain(station, 'frequency'), className: 'font-mono tabular-nums' },
          {
            value: t(
              `blocks.frequencyTable.options.stations.kind.${choice(station, 'kind', STATION_KINDS, 'TWR')}`,
            ),
          },
          {
            value: t(
              flag(station, 'cpdlc', false) ? 'blocks.frequencyTable.yes' : 'blocks.frequencyTable.no',
            ),
          },
          { value: plain(station, 'minimumRating') },
          { value: read(text(station, 'note')) },
        ],
      }))}
    />
  );
}

// ---- coordination (G14) ----------------------------------------------------------------------

/** The agreements of a LoA, one row each: who hands what to whom, where, at which level. */
export function CoordinationBlock({ props }: BlockComponentProps) {
  const { t } = useTranslation();
  const read = useLocalized();
  const caption = read(text(props, 'caption'));
  const column = (name: string) => t(`blocks.coordination.columns.${name}`);

  return (
    <Table
      {...(caption === '' ? {} : { caption })}
      columns={[
        { label: column('from') },
        { label: column('to') },
        { label: column('point') },
        { label: column('level') },
        { label: column('direction') },
        { label: column('note') },
      ]}
      rows={entries(props, 'agreements').map((agreement) => ({
        columns: [
          { value: plain(agreement, 'from'), className: 'font-mono' },
          { value: plain(agreement, 'to'), className: 'font-mono' },
          { value: plain(agreement, 'point'), className: 'font-mono' },
          { value: plain(agreement, 'level'), className: 'tabular-nums' },
          {
            value: t(
              `blocks.coordination.options.agreements.direction.${choice(agreement, 'direction', COORDINATION_DIRECTIONS, 'both')}`,
            ),
          },
          { value: read(text(agreement, 'note')) },
        ],
      }))}
    />
  );
}

// ---- cardGrid --------------------------------------------------------------------------------

export function CardGridBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const read = useLocalized();
  const accent = accentOf(props);

  return (
    <div className={`grid grid-cols-1 gap-6 ${gridOf(count(props, 'columns', 3))}`}>
      {entries(props, 'cards').map((card, index) => {
        const picture = media(card, 'mediaId');
        const body = read(text(card, 'text'));
        const href = plain(card, 'href');

        const inside = (
          // The rule above a card is the accent of this grid: a card of `bg-card` on a page of
          // `bg-body` is two greys one step apart, so the edge is what gives it an edge.
          <CardRoot className={`flex h-full flex-col overflow-hidden border-t-2 ${ACCENT_TOP[accent]}`}>
            {picture === null ? null : (
              <img src={mediaFileUrl(picture)} alt="" className="h-40 w-full object-cover" loading="lazy" />
            )}
            <CardContent className="flex flex-col gap-2 p-5">
              {typeof card.icon === 'string' ? (
                <ChosenIcon name={card.icon} className={`size-6 ${ACCENT_GLYPH[accent]}`} />
              ) : null}
              <H4>
                <Written field={`cards.${String(index)}.title`} as="line">
                  {read(text(card, 'title'))}
                </Written>
              </H4>
              {body === '' ? null : (
                <p className="text-muted-foreground">
                  <Written field={`cards.${String(index)}.text`} as="plain">
                    {body}
                  </Written>
                </p>
              )}
            </CardContent>
          </CardRoot>
        );

        return (
          <div key={index} className="h-full">
            {href === '' ? (
              inside
            ) : (
              <OutsideLink
                href={href}
                className="focus-visible:ring-ring block h-full rounded-lg focus-visible:ring-2 focus-visible:outline-none"
              >
                {inside}
              </OutsideLink>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---- iconGrid --------------------------------------------------------------------------------

export function IconGridBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const accent = accentOf(props);

  return (
    <div className={`grid grid-cols-1 gap-6 ${gridOf(count(props, 'columns', 3))}`}>
      {entries(props, 'items').map((item, index) => {
        const body = read(text(item, 'text'));

        return (
          <div key={index} className="flex flex-col gap-2">
            {/* `text-primary` was the only colour any of these blocks had; now it is one of four,
                and it is still the one they start with. The icon stands on a disc of its own colour
                (issue #363): a line drawing alone carried too little of it to tell the four apart.
                `bg-current/15` is the accent's own colour, so the disc follows the pair into a dark
                ground with no second table, and the icon keeps its 3 : 1 on the tint. */}
            <span
              className={`inline-flex size-14 items-center justify-center rounded-full bg-current/15 ${ACCENT_GLYPH[accent]}`}
            >
              <ChosenIcon name={plain(item, 'icon')} className="size-7" />
            </span>
            <H4>
              <Written field={`items.${String(index)}.title`} as="line">
                {read(text(item, 'title'))}
              </Written>
            </H4>
            {body === '' ? null : (
              <p className="text-muted-foreground">
                <Written field={`items.${String(index)}.text`} as="plain">
                  {body}
                </Written>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---- gallery ---------------------------------------------------------------------------------

/**
 * Pictures of the library three ways (design of the editor's phase 3, §5.2): the grid, with its columns; Atmosphere's
 * carousel, one picture at a time; a strip that scrolls sideways and stops on a picture. Each picture says what it shows
 * and may carry a caption; a click opens it at full screen with the arrows to the others (`FullScreenPicture`). On
 * paper the carousel and the strip are the grid: nothing scrolls there, and every picture is printed.
 *
 * A body written before PR 3.11 has no `layout` and is the grid it was, with its columns; its pictures, without words,
 * are decoration as they always were.
 */
export function GalleryBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const read = useLocalized();
  const printing = usePrinting();
  const lightbox = flag(props, 'lightbox', true);
  const layout = printing ? 'grid' : choice(props, 'layout', GALLERY_LAYOUTS, 'grid');

  const pictures: ShownPicture[] = entries(props, 'images').flatMap((image) => {
    const id = media(image, 'mediaId');
    return id === null
      ? []
      : [{ src: mediaFileUrl(id), alt: read(text(image, 'alt')), caption: read(text(image, 'caption')) }];
  });

  if (pictures.length === 0) {
    return null;
  }

  // The picture as each way draws it, in the frame that way gives it: a crop of the same shape for every picture, so
  // that the rows and the slides line up whatever was uploaded. The whole picture is the full screen's.
  const drawn = (picture: ShownPicture, index: number, frame: string) => {
    const shown = (
      <img
        src={picture.src}
        alt={picture.alt}
        className={`w-full rounded-md object-cover ${frame}`}
        loading="lazy"
      />
    );

    return (
      <figure className="flex flex-col gap-1">
        {lightbox ? (
          <FullScreenPicture pictures={pictures} start={index}>
            {shown}
          </FullScreenPicture>
        ) : (
          shown
        )}
        {picture.caption === '' ? null : (
          <figcaption className="text-muted-foreground text-sm">{picture.caption}</figcaption>
        )}
      </figure>
    );
  };

  if (layout === 'carousel') {
    return <GalleryCarousel pictures={pictures} drawn={drawn} />;
  }

  if (layout === 'strip') {
    return <GalleryStrip pictures={pictures} drawn={drawn} />;
  }

  return (
    <ul className={`grid grid-cols-2 gap-3 ${gridOf(count(props, 'columns', 3))}`}>
      {pictures.map((picture, index) => (
        <li key={index}>{drawn(picture, index, 'aspect-square')}</li>
      ))}
    </ul>
  );
}

interface GalleryWay {
  readonly pictures: readonly ShownPicture[];
  readonly drawn: (picture: ShownPicture, index: number, frame: string) => ReactNode;
}

/**
 * One picture at a time, with Atmosphere's two arrows on its sides — inside the block, where Atmosphere puts them
 * outside the carousel, past the edge of a column — and a swipe on a touch screen. Each slide is named by where it is.
 *
 * ⚠️ The arrow keys are handled here and not by Atmosphere: its handler is on the carousel in the capture phase, and
 * for React the full screen window opened from a slide is inside the carousel even though the browser draws it
 * elsewhere (a portal). Left to it, the arrows of the window would turn the carousel behind the window too.
 */
function GalleryCarousel({ pictures, drawn }: GalleryWay) {
  const { t } = useTranslation();
  const [api, setApi] = useState<CarouselApi>();

  return (
    <CarouselRoot
      setApi={setApi}
      aria-label={t('blocks.gallery.label')}
      onKeyDownCapture={(event) => {
        if (!(event.target instanceof Node) || !event.currentTarget.contains(event.target)) {
          return;
        }

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          api?.scrollPrev();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          api?.scrollNext();
        }
      }}
    >
      <CarouselContent>
        {pictures.map((picture, index) => (
          <CarouselItem
            key={index}
            aria-label={t('blocks.gallery.position', { index: index + 1, count: pictures.length })}
          >
            {drawn(picture, index, 'aspect-video')}
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* Their names in the language on screen: Atmosphere's are English words written into the library, and a name
          given to a button is the one read. On a disc of the page's own ground: Atmosphere's outline arrow is
          transparent, and over a photograph it was as readable as the photograph let it be. */}
      <CarouselPrevious aria-label={t('blocks.gallery.previous')} className="bg-background/90 left-2" />
      <CarouselNext aria-label={t('blocks.gallery.next')} className="bg-background/90 right-2" />
    </CarouselRoot>
  );
}

/**
 * As many pictures as fit, the next one showing its edge so that a reader knows there is more, scrolled sideways and
 * stopping on a picture: CSS alone (`scroll-snap`). The strip takes the focus itself, so that a keyboard scrolls it even
 * when its pictures do not open.
 */
function GalleryStrip({ pictures, drawn }: GalleryWay) {
  const { t } = useTranslation();

  return (
    <div
      role="region"
      aria-label={t('blocks.gallery.label')}
      tabIndex={0}
      className="focus-visible:ring-ring snap-x snap-mandatory overflow-x-auto rounded-md pb-2 focus-visible:ring-2 focus-visible:outline-hidden"
    >
      <ul className="flex gap-3">
        {pictures.map((picture, index) => (
          <li key={index} className="w-[min(80%,18rem)] shrink-0 snap-start">
            {drawn(picture, index, 'aspect-[4/3]')}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- logoGrid --------------------------------------------------------------------------------

export function LogoGridBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  return (
    <ul className={`grid grid-cols-2 items-center gap-6 ${gridOf(count(props, 'columns', 4))}`}>
      {entries(props, 'items').map((item, index) => {
        const id = media(item, 'mediaId');
        if (id === null) {
          return null;
        }

        // The name is the alternative text: a reader who cannot see the logo is told whose it is,
        // which is the only thing the picture was saying.
        const logo = (
          <img
            src={mediaFileUrl(id)}
            alt={plain(item, 'name')}
            className="h-12 w-full object-contain"
            loading="lazy"
          />
        );

        const href = plain(item, 'href');

        return <li key={index}>{href === '' ? logo : <OutsideLink href={href}>{logo}</OutsideLink>}</li>;
      })}
    </ul>
  );
}

// ---- tabs ------------------------------------------------------------------------------------

export function TabsBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const printing = usePrinting();
  const items = entries(props, 'tabs');

  if (items.length === 0) {
    return null;
  }

  // On paper there is nothing to click, so every panel is drawn under its own heading (G14).
  if (printing) {
    return (
      <div className="flex flex-col gap-4">
        {items.map((tab, index) => (
          <section key={index}>
            <H3>{read(text(tab, 'label'))}</H3>
            <MarkdownContent source={read(text(tab, 'body'))} />
          </section>
        ))}
      </div>
    );
  }

  const tabs = Object.fromEntries(
    items.map((tab, index) => [
      String(index),
      {
        trigger: (
          <Written field={`tabs.${String(index)}.label`} as="line">
            {read(text(tab, 'label'))}
          </Written>
        ),
        // Markdown per entry, never blocks: the same sanitized renderer as `text` (design §1.5).
        content: (
          <div className="pt-4">
            <MarkdownContent source={read(text(tab, 'body'))} />
          </div>
        ),
      },
    ]),
  );

  // ⚠️ `w-full` is not decoration: Atmosphere pins `Tabs` to `w-[400px]` (HANDOFF §13).
  return <Tabs className="w-full" tabs={tabs} defaultValue="0" />;
}

// ---- accordion -------------------------------------------------------------------------------

/**
 * ⚠️ The question written in the page (phase 7.2), in the editor only. Atmosphere's trigger is a row that pushes its
 * children apart (`justify-between`), and the text `Written` wraps there is a line as wide as its line: beside the number it
 * stood in the middle of the row. It takes the room left by the number and the chevron, from the start. Only an element
 * that says which field it is (`[data-written]`) is touched, and a visitor's page has none: for a visitor the row is what it
 * was. The space after the number, at the end of its own piece of the row, would be swallowed: it is given back as padding.
 */
const WRITTEN_QUESTION = '[&>[data-written]]:flex-1 [&>[data-written]]:text-start';
const WRITTEN_QUESTION_NUMBERED = `${WRITTEN_QUESTION} [&>[data-written]]:ps-[0.25em]`;

/**
 * Questions and answers (design of the editor's phase 3, §5.4): a title above them when it is written, the questions
 * numbered when `numbered` says so, and `initially` deciding which answers the page opens with.
 */
export function AccordionBlock({ props }: BlockComponentProps) {
  const read = useLocalized();
  const printing = usePrinting();
  const title = read(text(props, 'title')).trim();
  const numbered = flag(props, 'numbered', false);
  const initially = choice(props, 'initially', ACCORDION_OPENINGS, 'closed');
  const all = entries(props, 'items');

  // The number is part of the question's words, so a screen reader says it with them and paper prints it.
  const question = (item: Record<string, unknown>, index: number) => {
    const words = read(text(item, 'question'));

    return numbered ? `${String(index + 1)}. ${words}` : words;
  };
  // A level above the questions, which Atmosphere's accordion sets as `h3`: the title stands where a heading block added
  // by hand would, at the level a page's own headings start from.
  const heading =
    title === '' ? null : (
      <H2>
        <Written field="title" as="line">
          {title}
        </Written>
      </H2>
    );

  // Unfolded for paper, question and answer one under the other, for the reason `tabs` is (G14).
  if (printing) {
    return (
      <div className="flex flex-col gap-4">
        {heading}
        {all.map((item, index) => (
          <section key={index}>
            <H3>{question(item, index)}</H3>
            <MarkdownContent source={read(text(item, 'answer'))} />
          </section>
        ))}
      </div>
    );
  }

  // The words of a question written in the page, and its number beside them and not in them: the number is the block's,
  // not the writer's. For a visitor the two are one text, as before (`Written` draws its children and nothing else).
  const written = (item: Record<string, unknown>, index: number) => {
    const words = (
      <Written field={`items.${String(index)}.question`} as="line">
        {read(text(item, 'question'))}
      </Written>
    );

    return numbered ? (
      <>
        {`${String(index + 1)}. `}
        {words}
      </>
    ) : (
      words
    );
  };

  const items = all.map((item, index) => (
    <AccordionItem key={index} value={String(index)}>
      <AccordionTrigger className={numbered ? WRITTEN_QUESTION_NUMBERED : WRITTEN_QUESTION}>
        {written(item, index)}
      </AccordionTrigger>
      <AccordionContent>
        <Written field={`items.${String(index)}.answer`} as="prose">
          <MarkdownContent source={read(text(item, 'answer'))} />
        </Written>
      </AccordionContent>
    </AccordionItem>
  ));
  const opened =
    initially === 'all' ? all.map((_, index) => String(index)) : initially === 'first' ? ['0'] : [];

  // Two calls rather than a computed `type`: the two shapes of the underlying component take different properties, and
  // one of them may only be collapsed when it is on its own. Every answer open is several open at once.
  //
  // ⚠️ The `key`: what is open at first is read once, when the accordion mounts. Without it, a choice changed in the
  // editor would show only after the page is opened again.
  const accordion =
    initially === 'all' || flag(props, 'allowMultiple', false) ? (
      <AccordionRoot
        key={`${initially}:${String(all.length)}`}
        type="multiple"
        defaultValue={opened}
        className="w-full"
      >
        {items}
      </AccordionRoot>
    ) : (
      <AccordionRoot
        key={initially}
        type="single"
        collapsible
        {...(opened[0] === undefined ? {} : { defaultValue: opened[0] })}
        className="w-full"
      >
        {items}
      </AccordionRoot>
    );

  return heading === null ? (
    accordion
  ) : (
    <div className="flex flex-col gap-2">
      {heading}
      {accordion}
    </div>
  );
}

// ---- testimonial -----------------------------------------------------------------------------

export function TestimonialBlock({ props }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const read = useLocalized();
  const portrait = media(props, 'mediaId');
  const role = read(text(props, 'role'));

  return (
    <figure className="bg-muted flex flex-col gap-4 rounded-lg p-6">
      <BlockQuote className="text-lg">
        <Written field="quote" as="plain">
          {read(text(props, 'quote'))}
        </Written>
      </BlockQuote>
      {/* A row, like the buttons of a group: it follows the block's alignment through the wrapper (PR 3.9). */}
      <figcaption data-align-row="" className="flex items-center gap-3">
        {portrait === null ? null : (
          <img
            src={mediaFileUrl(portrait)}
            alt=""
            className="size-10 rounded-full object-cover"
            loading="lazy"
          />
        )}
        <span className="flex flex-col">
          <span className="font-semibold">{plain(props, 'author')}</span>
          {role === '' ? null : (
            <span className="text-muted-foreground text-sm">
              <Written field="role" as="line">
                {role}
              </Written>
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

// ---- buttonGroup -----------------------------------------------------------------------------

const BUTTON_VARIANT = {
  primary: 'primary',
  secondary: 'secondary',
  ghost: 'ghost',
} as const;

export function ButtonGroupBlock({ props }: BlockComponentProps) {
  const read = useLocalized();

  // Where the row stands is the block's envelope, drawn by the renderer's wrapper (PR 3.9): this row only says it is
  // one, since a row laid out by flex follows neither the alignment of the text nor a margin.
  return (
    <div data-align-row="" className="flex flex-wrap gap-3">
      {entries(props, 'buttons').map((button, index) => (
        <Button
          key={index}
          asChild
          variant={
            BUTTON_VARIANT[choice(button, 'variant', ['primary', 'secondary', 'ghost'] as const, 'primary')]
          }
        >
          <OutsideLink href={plain(button, 'href')}>{read(text(button, 'label'))}</OutsideLink>
        </Button>
      ))}
    </div>
  );
}

// ---- spacer ----------------------------------------------------------------------------------

const SPACER_HEIGHT = {
  sm: 'h-4',
  md: 'h-8',
  lg: 'h-16',
  xl: 'h-24',
} as const;

export function SpacerBlock({ props }: BlockComponentProps) {
  return (
    <div
      aria-hidden
      className={SPACER_HEIGHT[choice(props, 'size', ['sm', 'md', 'lg', 'xl'] as const, 'md')]}
    />
  );
}

// ---- divider ---------------------------------------------------------------------------------

const DIVIDER_SPACE = {
  sm: 'py-2',
  md: 'py-4',
  lg: 'py-8',
} as const;

export function DividerBlock({ props }: BlockComponentProps) {
  const space = DIVIDER_SPACE[choice(props, 'spacing', ['sm', 'md', 'lg'] as const, 'md')];

  if (choice(props, 'variant', ['line', 'dots'] as const, 'line') === 'dots') {
    return (
      <div className={`flex items-center justify-center gap-2 ${space}`} aria-hidden>
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="bg-muted-foreground size-1.5 rounded-full" />
        ))}
      </div>
    );
  }

  return (
    <div className={space}>
      <Separator />
    </div>
  );
}

// ---- stats (data) ----------------------------------------------------------------------------

/** What `StatsProvider` answers with: the metrics that were asked for, in the order they were. */
interface StatsData {
  metrics?: { metric?: string; value?: number }[];
}

/**
 * The word an editor wrote under a figure, in place of the hub's (design of the editor's phase 3, §5.7). The server
 * answers each figure once, in the order asked, so the first entry asking for it is the one whose word it takes; an
 * empty word is no word, and the hub's stands.
 */
function useFigureLabel(props: Record<string, unknown>, list: string, key: string) {
  const read = useLocalized();

  return (figure: string | undefined): string | null => {
    const entry = entries(props, list).find((candidate) => candidate[key] === figure);
    const written = entry === undefined ? '' : read(text(entry, 'label')).trim();

    return written === '' ? null : written;
  };
}

export function StatsBlock({ props, data }: BlockComponentProps) {
  const { t } = useTranslation();
  const labelOf = useFigureLabel(props, 'metrics', 'metric');
  const metrics = (data as StatsData | null | undefined)?.metrics;

  if (metrics === undefined || metrics.length === 0) {
    return <NoRows pending={metrics === undefined} empty={t('blocks.stats.empty')} />;
  }

  return (
    <div className={`grid grid-cols-2 gap-6 ${gridOf(count(props, 'columns', 3))}`}>
      {metrics.map((metric) => (
        <Figure
          key={metric.metric}
          value={metric.value ?? 0}
          // The caption is the hub's unless the editor wrote one: the set of metrics is closed, so what each one is
          // called is a translation, and the field is one nobody has to fill in.
          caption={labelOf(metric.metric) ?? t(`blocks.stats.captions.${metric.metric}`)}
        />
      ))}
    </div>
  );
}

// ---- networkStats (data) ---------------------------------------------------------------------

/**
 * What `NetworkStatsProvider` answers with. `updatedAt` of null is the one that matters: it says
 * the network could not be reached at all, which is a different thing from nobody being connected
 * — and drawing four zeroes for it would be the block telling a lie quietly.
 */
interface NetworkStatsData {
  updatedAt?: string | null;
  figures?: { figure?: string; value?: number }[];
  positions?: { callsign?: string; station?: string; frequency?: string | null }[];
}

export function NetworkStatsBlock({ props, data }: BlockComponentProps) {
  const { t } = useTranslation();
  const labelOf = useFigureLabel(props, 'figures', 'figure');
  const answer = data as NetworkStatsData | null | undefined;

  if (answer === undefined || answer === null) {
    return <NoRows pending={answer === undefined} empty={t('blocks.networkStats.unavailable')} />;
  }

  if (answer.updatedAt === null || answer.updatedAt === undefined) {
    return <p className="text-muted-foreground text-sm">{t('blocks.networkStats.unavailable')}</p>;
  }

  const figures = answer.figures ?? [];
  const positions = answer.positions ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div className={`grid grid-cols-2 gap-6 ${gridOf(Math.min(Math.max(figures.length, 1), 4))}`}>
        {figures.map((figure) => (
          <Figure
            key={figure.figure}
            value={figure.value ?? 0}
            caption={labelOf(figure.figure) ?? t(`blocks.networkStats.captions.${figure.figure}`)}
          />
        ))}
      </div>

      {positions.length === 0 ? null : (
        <ul className="flex flex-wrap gap-2">
          {positions.map((position) => (
            <li
              key={position.callsign}
              className="border-border flex items-baseline gap-2 rounded-md border px-3 py-1 text-sm"
            >
              <span className="font-semibold">{position.callsign}</span>
              {position.frequency == null ? null : (
                <span className="text-muted-foreground tabular-nums">{position.frequency}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---- calendar (data) -------------------------------------------------------------------------

/** What `CalendarBlockProvider` answers with. */
interface CalendarData {
  items?: CalendarItem[];
}

/**
 * The calendar inside a page, which is the same `CalendarView` the public `/calendar` mounts — the
 * two screens that earn it its place in the closed list of components (docs/UI-GUIDELINES.md §3).
 *
 * `view` arrives in G6 with the component, as design M1 §1.2 said it would: in G4 the block was the
 * agenda and only the agenda, and a select with one option would have been a control that does
 * nothing. A section inside a page does not navigate months — there is no `onAnchorChange` — because
 * a page is read on a day nobody knew when it was written.
 */
export function CalendarBlock({ props, data }: BlockComponentProps) {
  const { t } = useTranslation();
  const { data: bootstrap } = useQuery(bootstrapQuery);
  const items = (data as CalendarData | null | undefined)?.items;

  if (items === undefined) {
    return <NoRows pending empty={t('blocks.calendar.empty')} />;
  }

  return (
    <CalendarView
      items={items}
      view={choice(props, 'view', CALENDAR_VIEWS, 'agenda')}
      // UTC is what the network runs on and what the hub stores; the division's own time is shown
      // next to it and never instead of it (plan §9.5). The zone comes from `/api/me`, never a
      // constant — a hub that assumed one would be a hub only one division can fork.
      timezone={bootstrap?.division.timezone ?? 'UTC'}
      // The words and the colours of the division's vocabulary, from the same bootstrap: a chip
      // says what the kind is called in the language on screen, not the key an entry stores.
      kinds={bootstrap?.calendarKinds ?? []}
      empty={t('blocks.calendar.empty')}
    />
  );
}

// ---- newsList and documentList (data) --------------------------------------------------------

export function NewsListBlock({ props, data }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const { t } = useTranslation();
  const read = useLocalized();
  const moment = useMoment();
  const items = (data as ContentListData | null | undefined)?.items;

  if (items === undefined || items.length === 0) {
    return <NoRows pending={items === undefined} empty={t('blocks.newsList.empty')} />;
  }

  const cards = choice(props, 'layout', ['list', 'cards'] as const, 'cards') === 'cards';

  return (
    <div className={cards ? `grid grid-cols-1 gap-6 ${gridOf(3)}` : 'flex flex-col divide-y'}>
      {items.map((item) => {
        const summary = read(item.summary);
        const when = moment(item.publishedAt, { time: false });
        const shelf = categoryLabel(
          data as ContentListData | null | undefined,
          shelfOf(item, plain(props, 'category')),
          read,
        );
        const title = <H4>{read(item.title)}</H4>;

        const inside = (
          <>
            {cards && item.coverMediaId != null ? (
              <img
                src={mediaFileUrl(item.coverMediaId)}
                alt=""
                className="h-40 w-full object-cover"
                loading="lazy"
              />
            ) : null}
            <div className={cards ? 'flex flex-col gap-2 p-5' : 'flex flex-col gap-1 py-3'}>
              <span className="text-muted-foreground flex items-center gap-2 text-sm">
                {item.pinned === true ? (
                  <Badge variant="flat" color="gray" text={t('blocks.newsList.pinned')} />
                ) : null}
                {when === '' ? null : <time className="tabular-nums">{when}</time>}
                {shelf === '' ? null : <span>{shelf}</span>}
              </span>
              {title}
              {summary === '' ? null : <p className="text-muted-foreground">{summary}</p>}
            </div>
          </>
        );

        return (
          <article key={item.id} className={cards ? 'h-full' : ''}>
            <a href={item.url ?? '#'} className="block h-full">
              {cards ? (
                <CardRoot className="flex h-full flex-col overflow-hidden">{inside}</CardRoot>
              ) : (
                inside
              )}
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function DocumentListBlock({ props, data }: BlockComponentProps) {
  const mediaFileUrl = useMediaFileUrl();
  const { t } = useTranslation();
  const read = useLocalized();
  const items = (data as ContentListData | null | undefined)?.items;

  if (items === undefined || items.length === 0) {
    return <NoRows pending={items === undefined} empty={t('blocks.documentList.empty')} />;
  }

  // Grouped by the collection each row is shown under (G20): a row filed in several appears once,
  // under the one the block lists or its first. Grouping is a drawing and stays here.
  const grouped = flag(props, 'groupByCategory', true);
  const listed = plain(props, 'category');
  const categories = grouped ? [...new Set(items.map((item) => shelfOf(item, listed)))] : [''];
  const groups = categories.map((category) => ({
    category,
    rows: grouped ? items.filter((item) => shelfOf(item, listed) === category) : items,
  }));

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={group.category} className="flex flex-col gap-2">
          {grouped && group.category !== '' ? (
            <H4>{categoryLabel(data as ContentListData | null | undefined, group.category, read)}</H4>
          ) : null}
          <ul className="flex flex-col divide-y">
            {group.rows.map((item) => {
              const summary = read(item.summary);

              return (
                <li key={item.id} className="flex items-start justify-between gap-4 py-3">
                  <span className="flex flex-col">
                    <a href={item.url ?? '#'} className="text-primary underline underline-offset-2">
                      {read(item.title)}
                    </a>
                    {summary === '' ? null : <span className="text-muted-foreground text-sm">{summary}</span>}
                  </span>
                  {/* A document with a file is a card with a download; one without is read in the
                      browser like any other page (design M1 §3). */}
                  {item.fileMediaId == null ? null : (
                    <a
                      href={mediaFileUrl(item.fileMediaId)}
                      className="text-muted-foreground shrink-0 text-sm underline underline-offset-2"
                    >
                      {t('blocks.documentList.download')}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

// ---- staffList (data) ------------------------------------------------------------------------

/** What `StaffListProvider` answers with: departments first, then the FIR teams. */
interface StaffListData {
  groups?: {
    department?: string | null;
    fir?: string | null;
    members?: { vid?: number; name?: string; position?: string; level?: string | null }[];
  }[];
}

export function StaffListBlock({ props, data }: BlockComponentProps) {
  const { t } = useTranslation();
  const groups = (data as StaffListData | null | undefined)?.groups;

  if (groups === undefined || groups.length === 0) {
    return <NoRows pending={groups === undefined} empty={t('blocks.staffList.empty')} />;
  }

  const cards = choice(props, 'layout', ['list', 'cards'] as const, 'cards') === 'cards';

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={`${group.department ?? ''}-${group.fir ?? ''}`} className="flex flex-col gap-3">
          <H4>{group.fir ?? t(`departments.${group.department}`)}</H4>
          <ul className={cards ? `grid grid-cols-1 gap-4 ${gridOf(3)}` : 'flex flex-col divide-y'}>
            {(group.members ?? []).map((member) => (
              <li key={`${member.vid}-${member.position}`} className={cards ? '' : 'py-2'}>
                <div className={cards ? 'border-border flex flex-col gap-1 rounded-lg border p-4' : ''}>
                  {/* Name, position, and a way to the official profile. Nothing else: there is no
                      public member profile in this hub and there will not be one (plan §9.7). */}
                  <OutsideLink
                    href={t('blocks.staffList.profileUrl', { vid: member.vid })}
                    className="font-semibold underline-offset-2 hover:underline"
                  >
                    {member.name}
                  </OutsideLink>
                  <span className="text-muted-foreground text-sm">{member.position}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-muted-foreground text-xs">{t('blocks.staffList.rosterNote')}</p>
    </div>
  );
}

// ---- siteMap (data) --------------------------------------------------------------------------

/** One level of the map: a list inside the line of its mother, in the style of a list of the prose. */
function SiteMapBranch({ nodes }: { nodes: readonly SiteMapNode[] }) {
  return (
    <ul className="list-disc pl-6">
      {nodes.map((node) => (
        <li key={node.href}>
          <a href={node.href} className="text-primary underline underline-offset-2">
            {node.name}
          </a>
          {node.children.length === 0 ? null : <SiteMapBranch nodes={node.children} />}
        </li>
      ))}
    </ul>
  );
}

/**
 * The map of the site (design 13 §5.1): the answer of `SiteMapProvider`, which is what whoever is reading may open, nested
 * under the pages it sits under. A screen is named by its key, a page by its title, both in the language on screen.
 */
export function SiteMapBlock({ props, data }: BlockComponentProps) {
  const { t, i18n } = useTranslation();
  const read = useLocalized();
  const locale = usePreviewLocale() ?? i18n.language;
  const items = (data as SiteMapData | null | undefined)?.items;
  const title = read(text(props, 'title'));
  const heading = title === '' ? null : <H2>{title}</H2>;

  if (items === undefined || items.length === 0) {
    return (
      <div className="flex flex-col gap-3">
        {heading}
        <NoRows pending={items === undefined} empty={t('blocks.siteMap.empty')} />
      </div>
    );
  }

  const tree = siteMapTree(
    items,
    (entry) => (entry.titleKey ? t(entry.titleKey) : read(entry.title)),
    locale,
  );

  return (
    <nav className="flex flex-col gap-3" aria-label={title === '' ? t('blocks.siteMap.label') : title}>
      {heading}
      <SiteMapBranch nodes={tree} />
    </nav>
  );
}
