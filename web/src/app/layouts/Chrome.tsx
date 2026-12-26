import {
  Button,
  DarkModeToggle,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  IVAOLogo,
  NavbarContainer,
  NavigationMenu,
  type NavigationMenuProps,
  Separator,
  useTheme,
} from '@ivao/atmosphere-react';
import { Link, useLocation } from '@tanstack/react-router';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { Fragment, type ReactNode, type RefObject, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLogout } from '../../features/me/queries';
import type { Bootstrap } from '../../shared/api/bootstrap';
import { loginHref } from '../../shared/api/client';
import { iconGlyph } from '../../shared/icons/glyphs';
import { navLabel, resolveLocalized } from '../../shared/i18n/localized';
import { LocaleSwitcher, useLocaleChoice } from '../../shared/ui';

import { RouterAnchor } from './RouterAnchor';

/**
 * The parts every layout shares: the bar at the top and the legal footer at the bottom. The three
 * layouts differ in what they put between them and in who they let in, never in their frame
 * (design M0 §7.2).
 *
 * Nothing here is written in the code. The name of the division, the menu and the languages come
 * from `GET /api/me`; the footer links come from `locales/`, so a fork changes them by translating
 * a file rather than by editing a component.
 */

/** One entry of the footer menu, as the bootstrap carries it. */
type FooterItem = Bootstrap['navigation']['footer'][number];

/** One legal link of the footer, as the language files carry it. */
interface LegalLink {
  readonly label: string;
  readonly href: string;
}

export function AppHeader({ bootstrap }: { bootstrap: Bootstrap }) {
  const { t, i18n } = useTranslation();
  const logout = useLogout();
  // The router's address and not the window's: it is the one that changes with the page, and it
  // carries the query and the hash.
  const here = useLocation({ select: (location) => location.href });

  const user = bootstrap.user;
  const title = resolveLocalized(bootstrap.division.name, i18n.language, bootstrap.division.defaultLocale);

  // The menu is a table now, and this is where that becomes visible: an entry taken out of
  // `cms_menu_items` leaves the site on the next request, with nothing recompiled (design M1 §8.1).
  const sections: NavigationMenuProps['sections'] = bootstrap.navigation.public.map((item) => {
    const label = navLabel(item, t, i18n.language, bootstrap.division.defaultLocale);

    if (item.children.length === 0) {
      return { title: label, href: item.path };
    }

    // Atmosphere draws a section with `links` as a drop down, and a drop down has no address of
    // its own — so the entry itself becomes the first of its own children rather than a heading
    // that leads nowhere. Depth stops here: the server never sends a third level.
    return {
      title: label,
      links: [item, ...item.children].map((entry) => ({
        title: navLabel(entry, t, i18n.language, bootstrap.division.defaultLocale),
        href: entry.path,
        description: '',
      })),
    };
  });

  // Whether the bar shows the way into the back office. The same question the route guard asks,
  // and asked here so that nobody has to remember the address: a member of staff who lands on the
  // public site had to type `/staff` to get back to work.
  const staff = user !== null && (user.isStaff || user.isSuperadmin);
  const name = user === null ? null : displayName(user.firstName, user.lastName, user.vid);

  // ⚠️ Two forms of one bar (note 2026-10-24-il-menu-del-sito-sul-telefono, Carmine's «si, A» on #381): the row, and
  // where the row does not fit, the mark and a «Menu» that holds the same things. Measured, never a width written here:
  // what the row needs is the staff's menu in the reader's language, 1347 px in Italian on the day the issue was opened.
  const bar = useRef<HTMLElement>(null);
  const folded = useFoldsWhenTheRowDoesNotFit(
    bar,
    JSON.stringify([i18n.language, sections, name, staff, bootstrap.division.locales]),
  );

  return (
    // ⚠️ One row and not two (Carmine, 10 September 2026: the menu can live where the IVAO banner
    // is, and save the space). The menu, the tools and the account all ride in `Navbar`'s own
    // children slot, which it draws at the far end of the same line as the logo and the division's
    // name — so the height of the site's frame is the height of the banner, and nothing else.
    // ⚠️ The typeface of va.ivao.aero (asked for by IVAO's PR department, 11 September 2026): Poppins
    // for what the bar says, Nunito Sans at its heaviest for the division's name. Atmosphere's own
    // `font-head` and `font-sans` utilities, which point at exactly those two, so nothing here names a
    // font. The footer below does the same.
    // `print:hidden`: a bar of links is a picture of a menu on paper (G14, `styles/index.css`).
    <header ref={bar} className="border-border font-head border-b print:hidden">
      {/* ⚠️ `NavbarContainer` and not `Navbar`, and the brand block written out here.
          `Navbar` puts its children in a box of their own at the far end of the line, which cannot
          be made to grow — so the menu could only ever be pushed against the tools on the right.
          Three zones with a middle that grows is the only way to centre it (Carmine, 10 September
          2026), and the price is these eight lines: the logo, the diagonal and the name, which are
          Atmosphere's own `IVAOLogo` and its own colours. */}
      {/* The icon of the browser tab, hoisted into the document head by React 19 like the `<title>`
          of `PageMetadata`. From `config/division.json` like the mark itself, and a separate file
          because a white mark made for this blue bar would vanish on a light tab bar. Nothing is
          rendered when the division has none, so the browser keeps its own. */}
      {bootstrap.division.faviconUrl ? (
        <link rel="icon" type="image/svg+xml" href={bootstrap.division.faviconUrl} />
      ) : null}

      <NavbarContainer className="gap-4">
        {/* Folded, the mark and the name are all the bar holds beside «Menu», and a long name gives way to it rather
            than pushing the page sideways again. Unfolded they keep their width: the row is measured with them whole. */}
        <div className={`flex items-center gap-3 ${folded ? 'min-w-0' : 'shrink-0'}`}>
          {/* ⚠️ The division's own mark where there is one, and IVAO's where there is not
              (Carmine, 10 September 2026). The mark of a division **is** the IVAO circle with the
              division's badge on it, so drawing both side by side would be the same circle twice.
              The word "IVAO" is not lost: the division's name beside it already begins with it. */}
          {bootstrap.division.logoUrl ? (
            <DivisionMark bootstrap={bootstrap} className="h-9" />
          ) : (
            <>
              <div className="block md:hidden">
                <IVAOLogo color="white" onlyIcon />
              </div>
              <div className="hidden md:block">
                <IVAOLogo color="white" />
              </div>
            </>
          )}
          <div className="bg-ocean-400 dark:bg-fuselage-400 h-8 w-0.5 shrink-0" />
          <h1 className={`font-sans text-lg font-extrabold text-white ${folded ? 'truncate' : ''}`}>
            {title}
          </h1>
        </div>

        {folded ? (
          <SiteMenu
            bootstrap={bootstrap}
            sections={sections}
            name={name}
            staff={staff}
            onLogout={() => logout.mutate()}
            loggingOut={logout.isPending}
            here={here}
          />
        ) : (
          <>
            {/* ⚠️ White for the entries on the bar, and **not** for the ones in a drop down. The first
            version forced white on every link inside the menu, and a drop down's panel is light: its
            entries were white on white, invisible — found on 11 September 2026 when Carmine asked
            whether the menu could have sub-entries, which it had had all along. The panel is told
            apart by `aria-labelledby`, which Radix puts on it because the content of a menu is
            labelled by the button that opens it: an accessibility contract, so a sturdier handle
            than the shape of the markup. */}
            <div className="flex flex-1 justify-center text-white [&_[aria-labelledby]_a]:text-foreground [&_a]:text-white [&_button]:text-white">
              <NavigationMenu sections={sections} asLink={RouterAnchor} />
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {/* A tool of the frame and not a page of the site, which is why it sits here with the
            language and the theme rather than in the menu: the menu is what the staff writes, and
            a search box is not something anybody should have to remember to add. */}
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 hover:text-white"
                aria-label={t('search.open')}
                title={t('search.open')}
              >
                <Link to="/search" search={{ q: '', page: 1 }}>
                  <Search aria-hidden className="size-4" />
                </Link>
              </Button>

              <LocaleSwitcher locales={bootstrap.division.locales} signedIn={user !== null} />
              {/* `title` is the tooltip, `aria-label` is the accessible name: passing only the second
            leaves the tooltip on Atmosphere's own English, and a tooltip is not something a
            screenshot review notices because it only appears on hover.

            `children` is null because the component demands the prop in its types and then
            overwrites it: it draws a sun or a moon from the current theme. Anything passed here
            is dead markup, so the honest thing to pass is nothing. */}
              <DarkModeToggle title={t('theme.toggle')} aria-label={t('theme.toggle')}>
                {null}
              </DarkModeToggle>

              {staff ? (
                // Only for somebody the guard would let in. A button that leads to `/forbidden` is a
                // button that teaches people to distrust the bar it sits in.
                <Button asChild variant="secondary" size="sm">
                  <Link to="/staff">{t('nav.staff')}</Link>
                </Button>
              ) : null}

              {user === null ? (
                // A full navigation, not a router link: /auth/login is a Kestrel endpoint.
                //
                // It sends the whole address the visitor stands on, query and hash too: with the path
                // alone, signing in on `/tours/<slug>/report?leg=2` came back without the leg.
                //
                // ⚠️ `secondary` and not the primary variant, now that it sits on the banner: the primary
                // button is the same blue as the bar behind it, so the one call to action of the public
                // site was a dark rectangle on a dark rectangle. Measured by looking at it.
                <Button asChild variant="secondary" size="sm">
                  <a href={loginHref(here)}>{t('auth.login')}</a>
                </Button>
              ) : (
                <>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link to="/me">{name}</Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10 hover:text-white"
                    onClick={() => logout.mutate()}
                    disabled={logout.isPending}
                  >
                    {t('auth.logout')}
                  </Button>
                </>
              )}

              {/* No mark at this end of the line any more. It was put here first and then, once the
              division's mark took the place of IVAO's at the start of the bar, it was the same
              circle twice on one line — Carmine had it taken away on 10 September 2026. */}
            </div>
          </>
        )}
      </NavbarContainer>
    </header>
  );
}

/**
 * Whether the bar's one row is wider than the bar, and so folds into «Menu».
 *
 * ⚠️ Measured, not a breakpoint (note 2026-10-24-il-menu-del-sito-sul-telefono §4.A): the width the row needs is the
 * staff's menu, in the reader's language, with or without the account, so a width written here would be wrong for the
 * next fork, the next language or the next entry. A `ResizeObserver` watches the bar and the three zones of its row:
 * - unfolded, the row does not fit when the bar's content is wider than the bar (`scrollWidth > clientWidth`); the width
 *   it asked for is kept, because once folded the row is gone and cannot be measured again;
 * - folded, the row comes back when the bar is at least as wide as that;
 * - when what the row holds changes (`words`: the language, the menu, the account), what was kept is stale and the row
 *   is drawn and measured again. A row that came back too early (its fonts were still loading when it was measured)
 *   overflows and folds again with the right width, so the two forms never chase each other.
 */
function useFoldsWhenTheRowDoesNotFit(header: RefObject<HTMLElement | null>, words: string): boolean {
  const [needs, setNeeds] = useState<{ words: string; width: number } | null>(null);
  const folded = needs !== null && needs.words === words;

  useLayoutEffect(() => {
    // The bar is `NavbarContainer`'s `nav`, the one child of the header: Atmosphere takes no ref on it.
    const row = header.current?.querySelector<HTMLElement>(':scope > nav');
    if (row === null || row === undefined) {
      return;
    }

    const measure = () => {
      if (!folded) {
        if (row.scrollWidth > row.clientWidth) {
          setNeeds({ words, width: row.scrollWidth });
        }
      } else if (row.clientWidth >= needs.width) {
        setNeeds(null);
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    for (const zone of row.children) {
      observer.observe(zone);
    }
    return () => observer.disconnect();
  }, [header, folded, needs, words]);

  return folded;
}

/**
 * The bar folded: one «Menu» that holds what the row held, in its order (note 2026-10-24-il-menu-del-sito-sul-telefono).
 * Atmosphere's `DropdownMenu`, from its pieces rather than its `items` shortcut, because an entry here is a link —
 * the router's, or the full navigation of the sign-in — and the shortcut only knows buttons that run a function.
 * Not `Sheet`: its content writes «Close» in English itself, the defect that made `StaffSidebar` replace `Sidebar`.
 *
 * The menu's entries are the bar's own `sections`, so a parent is a submenu that opens on its own first entry and then
 * its children, exactly as the bar's drop down; then the search, the language and the theme, then the account.
 */
function SiteMenu({
  bootstrap,
  sections,
  name,
  staff,
  onLogout,
  loggingOut,
  here,
}: {
  bootstrap: Bootstrap;
  sections: NavigationMenuProps['sections'];
  name: string | null;
  staff: boolean;
  onLogout: () => void;
  loggingOut: boolean;
  here: string;
}) {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const signedIn = name !== null;
  const language = useLocaleChoice(bootstrap.division.locales, signedIn);

  return (
    <DropdownMenuRoot>
      {/* `h-10`: as tall as the row's language select, so the bar keeps its height when it folds and the page under it
          does not jump by four pixels at the switch. */}
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-10 shrink-0 text-white hover:bg-white/10 hover:text-white"
        >
          <Menu aria-hidden className="size-4" />
          {t('nav.menu')}
        </Button>
      </DropdownMenuTrigger>

      {/* `align="end"`: the button is at the end of the bar, and the panel opens under it towards the page. Scrolls
          inside itself where a phone held sideways is shorter than the menu. */}
      <DropdownMenuContent
        align="end"
        className="font-head max-h-(--radix-dropdown-menu-content-available-height) min-w-56 overflow-y-auto"
      >
        {sections.map((section) =>
          'links' in section ? (
            <DropdownMenuSub key={section.title}>
              <DropdownMenuSubTrigger>{section.title}</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="font-head">
                  {section.links.map((link) => (
                    <DropdownMenuItem key={link.href} asChild>
                      <RouterAnchor href={link.href}>{link.title}</RouterAnchor>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          ) : (
            <DropdownMenuItem key={section.href} asChild>
              <RouterAnchor href={section.href}>{section.title}</RouterAnchor>
            </DropdownMenuItem>
          ),
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link to="/search" search={{ q: '', page: 1 }} className="gap-2">
            <Search aria-hidden className="size-4" />
            {t('search.open')}
          </Link>
        </DropdownMenuItem>

        {/* The bar's codes, with the language's name for a screen reader, as `LocaleSwitcher` says them. */}
        {bootstrap.division.locales.length > 1 ? (
          <DropdownMenuRadioGroup value={language.current ?? ''} onValueChange={language.choose}>
            {bootstrap.division.locales.map((locale) => (
              <DropdownMenuRadioItem key={locale} value={locale} aria-label={language.nameOf(locale)}>
                {locale.toUpperCase()}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        ) : null}

        {/* ⚠️ A function of its own, never `onSelect={toggleTheme}`: Atmosphere's `toggleTheme(theme?)` takes any argument
            as the theme to set, so the menu's select event became the theme («[object CustomEvent]» in `localStorage`, no
            theme class at all). Found on screen, on the real hub, on 19 December 2026. */}
        <DropdownMenuItem onSelect={() => toggleTheme()} className="gap-2">
          {theme === 'dark' ? (
            <Sun aria-hidden className="size-4" />
          ) : (
            <Moon aria-hidden className="size-4" />
          )}
          {t('theme.toggle')}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {staff ? (
          <DropdownMenuItem asChild>
            <Link to="/staff">{t('nav.staff')}</Link>
          </DropdownMenuItem>
        ) : null}

        {signedIn ? (
          <>
            <DropdownMenuItem asChild>
              <Link to="/me">{name}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={onLogout} disabled={loggingOut}>
              {t('auth.logout')}
            </DropdownMenuItem>
          </>
        ) : (
          // A full navigation, as on the row: /auth/login is a Kestrel endpoint, and it comes back to `here`.
          <DropdownMenuItem asChild>
            <a href={loginHref(here)}>{t('auth.login')}</a>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenuRoot>
  );
}

/**
 * The mark of the division, or nothing at all.
 *
 * ⚠️ It carries **no alternative text**, and that is the considered answer rather than an omission:
 * the name of the division is written beside it in both places it appears — on the bar and in the
 * foot of the page — so a reader who cannot see it is told the same thing twice by the same picture.
 * `alt=""` is what says "decorative" to a screen reader; a filled-in `alt` here would be noise.
 */
function DivisionMark({ bootstrap, className }: { bootstrap: Bootstrap; className: string }) {
  const logo = bootstrap.division.logoUrl;

  return logo === null || logo === undefined || logo.length === 0 ? null : (
    <img src={logo} alt="" className={className} />
  );
}

/**
 * The foot of every page (asked for by Carmine on 10 September 2026, with the footer of the UK &
 * Ireland division in front of him): the division on the left, then the columns of links, then one
 * quiet line underneath.
 *
 * ⚠️ **The columns are the footer menu, and nothing here decides what is in them.** A top level
 * entry of `Scope = Footer` is a column and its children are its links, which is a shape
 * `cms_menu_items` has carried since G8 — what was missing was only that an entry could be a
 * *heading*, leading nowhere, and that it could carry a mark. Both are one column of the table
 * each, and both are edited where every other menu entry is edited: the back office of the
 * department that owns the site (design M1 §8.1).
 *
 * ⚠️ And **one rule turns a column into the row of accounts**: a column whose links *all* carry an
 * icon is drawn under the division's own words as a row of marks, rather than as a fourth column of
 * text. It is the one piece of this that is inferred rather than declared, and it is inferred
 * because the alternative was a second field on every menu entry to answer a question only one
 * column in the whole site ever asks.
 */
export function AppFooter({ bootstrap }: { bootstrap: Bootstrap }) {
  const { t, i18n } = useTranslation();

  const division = resolveLocalized(bootstrap.division.name, i18n.language, bootstrap.division.defaultLocale);
  const tagline = resolveLocalized(
    bootstrap.division.tagline,
    i18n.language,
    bootstrap.division.defaultLocale,
  );

  const label = (item: FooterItem) => navLabel(item, t, i18n.language, bootstrap.division.defaultLocale);

  const columns = bootstrap.navigation.footer.filter((item) => item.children.length > 0);
  const loose = bootstrap.navigation.footer.filter((item) => item.children.length === 0);

  const marks = columns.find((column) => column.children.every((child) => child.icon));
  const written = columns.filter((column) => column !== marks);

  // The links of headquarters are content, not code: `locales/{lng}/common.json` carries them, so a
  // division that forks this hub changes them where it changes every other sentence.
  const raw: unknown = t('footer.legal', { returnObjects: true });
  const legal: LegalLink[] = Array.isArray(raw) ? (raw as LegalLink[]) : [];

  return (
    // ⚠️ The same ground as the bar at the top (Carmine, 10 September 2026), which is why the
    // colours inside are written out rather than taken from the theme: `text-muted-foreground` and
    // `Subtle` are dark on light, and on this blue they would be hard to read in the light theme and
    // invisible in the dark one. A band that carries its own background answers for its own
    // contrast — the tokens answer for the page, and this is no longer the page.
    // ⚠️ No `mt-12` any more. That margin was invisible while the footer stood on the page's own
    // background; the day it was given a ground of its own it became a white strip between the two —
    // and in the back office a gap between the bottom of the sidebar and the top of the footer,
    // which is where Carmine saw it. The room the footer needs is its own `pt-10`, inside its band.
    // ⚠️ `pb-4`, not `pb-10`, and `mb-4` under the separator (Carmine, 18 October 2026): the bottom
    // row is two short lines of small print, and with the band's 40 px under it and the separator's
    // 32 px over it, it floated in an empty strip that he circled in red. The columns above keep
    // their room; the small print sits close to its line and to the page's end.
    <footer className="bg-atmos-700 dark:bg-fuselage-800 font-head text-white print:hidden">
      <div className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4">
        {/* ⚠️ Centred rather than pinned to the left edge (Carmine, 10 September 2026), and that is
            why this is a wrapping flex row and not a grid: a grid of four columns holding two leaves
            two empty tracks on the right and the whole band reads as unfinished. A row that centres
            what it actually has looks deliberate whether a division writes one column or four. */}
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-8">
          {/* The division: who this site belongs to, what it is for, and where else to find it. */}
          <div className="flex max-w-xs flex-col items-center gap-4 text-center">
            {/* The mark beside the name, which is the second place Carmine asked for it. Bigger than
                the one on the bar: here it is the thing that says whose site this is, and there it
                is a reminder at the end of a line. */}
            <div className="flex items-center gap-3">
              <DivisionMark bootstrap={bootstrap} className="h-10" />
              <p className="font-sans text-base font-extrabold text-white">{division}</p>
            </div>

            {/* The division's motto, in italics under its name (Carmine, 17 October 2026, as vIPI writes it). It comes
                from `division.json` in every language, as the name does; a division without one draws nothing. */}
            {tagline ? <p className="-mt-2 text-sm text-white/90 italic">{tagline}</p> : null}

            <p data-secondary className="text-sm text-white/70">
              {t('footer.about', { division })}
            </p>

            {/* ⚠️ The notice that this is not real aviation. It used to sit on the line at the
                bottom and was moved here when that line became the copyright: it is a thing worth
                saying about the division, and the alternative to moving it was dropping it. */}
            <p data-secondary className="text-sm text-white/60">
              {t('footer.disclaimer', { division })}
            </p>

            {marks === undefined ? null : (
              <nav aria-label={label(marks)} className="flex flex-wrap items-center gap-2">
                {marks.children.map((child) => (
                  <FooterMark key={child.path} path={child.path} label={label(child)} icon={child.icon} />
                ))}
              </nav>
            )}
          </div>

          {written.map((column) => (
            <nav key={column.path || label(column)} className="flex flex-col items-center gap-3">
              {/* The heading of a column may be a link or may lead nowhere, and both are written the
                  same way in the back office: an entry with an address, or one without. */}
              <p
                data-secondary
                className="font-sans text-xs font-extrabold tracking-wider text-white/60 uppercase"
              >
                {column.path ? <FooterEntry path={column.path} label={label(column)} /> : label(column)}
              </p>

              <ul className="flex flex-col items-center gap-2">
                {column.children.map((child) => (
                  <li key={child.path}>
                    <FooterEntry path={child.path} label={label(child)} icon={child.icon} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* The links of headquarters, which are the same for every division and live in `locales/`
              because they are words and not rows. A column like any other since the line at the
              bottom stopped carrying links — and the heading is a word of the language files, not a
              menu entry, because nobody in a division edits these. */}
          {legal.length === 0 ? null : (
            <nav className="flex flex-col items-center gap-3">
              <p
                data-secondary
                className="font-sans text-xs font-extrabold tracking-wider text-white/60 uppercase"
              >
                {t('footer.legalHeading')}
              </p>

              <ul className="flex flex-col items-center gap-2">
                {legal.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      data-secondary
                      className="text-sm text-white/70 underline-offset-2 hover:text-white hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* An entry with no children and no column to sit in: the shape the footer had before it had
            columns, kept so that a division that upgrades does not lose the links it already wrote. */}
        {loose.length === 0 ? null : (
          <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {loose.map((item) => (
              <FooterEntry key={item.path} path={item.path} label={label(item)} icon={item.icon} />
            ))}
          </nav>
        )}

        {/* ⚠️ `my-0` first, and it is not redundant: Atmosphere's separator carries its own `my-3`, from a stylesheet that
            comes after ours, and `tailwind-merge` takes it away only for another `my-*`. Without it `mt-8 mb-4` lose to it
            and the line sits 12 px from the columns above as well. */}
        <Separator className="my-0 mt-8 mb-4 bg-white/20" />

        {/* ⚠️ Two sentences and nothing else (Carmine, 10 September 2026): who this belongs to and
            which release it is, and what it is part of. **No links** — the ones that used to sit
            here are a column above now. A line at the bottom of a page is where the eye stops, and
            everything put there competes with the two facts that belong there.

            The year is the browser's. A year written into a language file is a year that is wrong
            every January, in every language at once. */}
        <div className="flex flex-col gap-2 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <p data-secondary className="text-sm text-white/60">
            {t('footer.rights', {
              year: new Date().getFullYear(),
              division,
              build: buildStamp(bootstrap),
            })}
          </p>

          {/* ⚠️ Who built the site, under what it is part of (Carmine, 17 October 2026, as vIPI says it): the one
              exception to "no links" above, because a name that does not lead to its person is a name nobody can check.
              The people come from `division.json`, the address of their profile from the core's IVAO half — this screen
              never writes it. */}
          <div className="flex flex-col gap-1 md:items-end md:text-right">
            <p data-secondary className="text-sm text-white/60">
              {t('footer.partOf')}
            </p>
            <BuiltBy builders={bootstrap.division.builtBy} />
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Which package is running, as the footer of every layout says it: "0.2.0 · 51f946b" (Carmine,
 * 27 September 2026, the way vIPI says it). The number is the name we give the build, with the rule
 * of `Directory.Build.props` behind it; the commit is the only thing that says which code it is, and
 * two builds under one number can be two codes. Both come from the server's stamp in the bootstrap,
 * never from the client's own build: the server is the one that knows what is running. A build with
 * no commit shows the number alone rather than a made-up one.
 */
function buildStamp(bootstrap: Bootstrap): string {
  return bootstrap.commit ? `${bootstrap.version} · ${bootstrap.commit}` : bootstrap.version;
}

/**
 * "Built by Andrea (562466) & Carmine (704798)": each person a link to their profile, in a new tab. The words between
 * the names are the language files', so a language that says "and" says it there.
 */
function BuiltBy({ builders }: { builders: Bootstrap['division']['builtBy'] }) {
  const { t } = useTranslation();
  if (builders.length === 0) return null;

  return (
    <p data-secondary className="text-sm text-white/60">
      {t('footer.builtBy')}{' '}
      {builders.map((builder, index) => (
        <Fragment key={builder.vid}>
          {index === 0
            ? null
            : index === builders.length - 1
              ? t('footer.listLastSeparator')
              : t('footer.listSeparator')}
          <a
            href={builder.profileUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="font-semibold text-white underline-offset-2 hover:underline"
          >
            {`${builder.name} (${builder.vid})`}
          </a>
        </Fragment>
      ))}
    </p>
  );
}

/** One account of the division: a mark, with the words it was given as its name. */
function FooterMark({ path, label, icon }: { path: string; label: string; icon: string | null }) {
  const className =
    'flex size-9 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white';

  const glyph = iconGlyph(icon, 'size-4');

  // A name that this release has never heard of draws nothing rather than a wrong picture, which is
  // what `iconGlyph` is for — but the link must survive it, so the words stand in for the mark.
  const inside = glyph ?? label;

  return path.startsWith('/') ? (
    <RouterAnchor href={path} className={className} aria-label={label} title={label}>
      {inside}
    </RouterAnchor>
  ) : (
    <a
      href={path}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
      aria-label={label}
      title={label}
    >
      {inside}
    </a>
  );
}

/**
 * One entry of the footer menu. A path of this site is followed by the router, which keeps the
 * single page application single; anything else is an ordinary link out, and the editor is allowed
 * to write one — `MenuItemWriteDtoValidator` accepts a path or an absolute web address and nothing
 * in between.
 */
function FooterEntry({ path, label, icon = null }: { path: string; label: string; icon?: string | null }) {
  const className =
    'inline-flex items-center gap-2 text-sm text-white/70 underline-offset-2 hover:text-white hover:underline';

  const inside = (
    <>
      {iconGlyph(icon, 'size-4 shrink-0')}
      {label}
    </>
  );

  return path.startsWith('/') ? (
    <RouterAnchor href={path} className={className}>
      {inside}
    </RouterAnchor>
  ) : (
    <a href={path} target="_blank" rel="noreferrer noopener" className={className}>
      {inside}
    </a>
  );
}

/**
 * The frame the three layouts put their content in.
 *
 * `banner` is drawn between the header and the content, edge to edge: it is where something that
 * belongs to the whole window rather than to the reading column goes, and today that is the live
 * strip of the public site. It is a slot and not a component of its own because the frame decides
 * *where*, and the layout decides *what* — the back office has no banner and asks for none.
 *
 * `wide` lets the content take the whole width between header and footer instead of the reading
 * column: a dashboard is not a page (note 2026-09-13-le-dashboard-a-tutto-schermo §3.2). A route asks
 * for it with `staticData: { wide: true }`.
 */
export function Shell({
  bootstrap,
  banner,
  wide = false,
  children,
}: {
  bootstrap: Bootstrap;
  banner?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="bg-body text-foreground flex min-h-screen flex-col">
      <AppHeader bootstrap={bootstrap} />
      {banner}
      {/* `@container`: the widths that lay a block out are measured on the column it stands in
          (`styles/index.css`). A block drawn on a screen of its own — the news list, the gallery —
          has no renderer around it to measure, and without a container here it would never fold
          or unfold at all.
          `has-[[data-bands]]`: a page with side bands (design of phase 7, §5.4) needs room for two columns of 20 rem
          beside the reading one, so the column grows by them — and only for such a page; the renderer keeps the page
          itself at the reading width under the threshold. */}
      <main
        className={`@container mx-auto w-full flex-1 px-4 py-8 ${wide ? '' : 'max-w-6xl has-[[data-bands]]:max-w-[112rem]'}`}
      >
        {children}
      </main>
      <AppFooter bootstrap={bootstrap} />
    </div>
  );
}

function displayName(firstName: string, lastName: string, vid: number): string {
  const full = [firstName, lastName].filter((part) => part.length > 0).join(' ');
  return full.length > 0 ? full : String(vid);
}
