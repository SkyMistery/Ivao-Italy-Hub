import {
  Button,
  DialogContent,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  SidebarProvider,
} from '@ivao/atmosphere-react';
import { Outlet, useLocation, useRouter } from '@tanstack/react-router';
import { PanelLeftOpen } from 'lucide-react';
import { type ReactNode, useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';

import { SearchPalette } from '../../features/search/SearchPalette';
import type { Bootstrap } from '../../shared/api/bootstrap';
import { CompactPageShells, StaffSidebar, type StaffSidebarGroup } from '../../shared/ui';
import { linkTarget } from '../../shared/ui/linkTarget';

import { AppFooter, AppHeader } from './Chrome';
import { RouterAnchor } from './RouterAnchor';
import { staffDestinations } from './staffDestinations';

/**
 * The back office. One group per department the member may work in — their own, or all of them
 * when the role reaches everywhere — and under each, the resources of that department, plus
 * whatever the modules put in `navigation.staff` and the administration screens (design M0 §7.2).
 *
 * ⚠️ Where those entries come from is `staffDestinations`, and deliberately not this file: the ⌘K
 * palette offers the same places, and two lists is how a screen ends up reachable from one and not
 * from the other.
 */
export function StaffLayout({ bootstrap }: { bootstrap: Bootstrap }) {
  const { t } = useTranslation();
  const location = useLocation();
  const narrow = useNarrowWindow();

  const groups: StaffSidebarGroup[] = staffDestinations(bootstrap, t).map((group) => ({
    title: group.title,
    Icon: group.Icon,
    items: group.items.map((item) => ({
      title: item.title,
      description: item.description,
      Icon: item.Icon,
      href: item.href,
    })),
  }));

  const isActiveCheck = (href: string) => {
    // Since 13 September 2026 an entry may carry a query (`/staff/content?kind=News`): it is
    // this page when the path is its path and the address holds every parameter it names.
    // The list of one department holds the parameters of the list of all of them as well,
    // and the sidebar lights the longer of the two, which is the one that says more.
    const { to, search } = linkTarget(href);
    if (search === undefined) {
      return location.pathname === to || location.pathname.startsWith(`${to}/`);
    }

    const current = location.search as Record<string, unknown>;
    return (
      location.pathname === to &&
      Object.entries(search).every(([key, value]) => String(current[key]) === value)
    );
  };

  return (
    <div className="bg-body text-foreground flex min-h-screen flex-col">
      <AppHeader bootstrap={bootstrap} />

      {/* ⚠️ `StaffSidebar` *is* the `<aside>`, exactly as Atmosphere's own was: it is not a panel to
          wrap in a shell of ours. Wrapping the one it replaced put both the sidebar and this
          `<main>` inside a 288px aside, so every back office screen was drawn in a narrow column
          with the rest of the window empty, and the collapse button appeared twice. The row is
          ours to make; the aside is not.

          Why it is ours since 10 September 2026 rather than the library's: the collapse button had
          to move to the top and lose its label, and neither is reachable from outside. The reasons
          are in the component. */}
      {/* ⚠️ The provider around the row and not inside the sidebar (design of phase 3, §4.2): whether the
          panel is open is still Atmosphere's state, and the page editor, under the `<Outlet />`, reaches
          it with `useSidebar()` to shut the panel while somebody writes. */}
      <SidebarProvider>
        <div className={`flex flex-1 items-stretch ${narrow ? 'flex-col' : ''}`}>
          {narrow ? (
            <StaffMenu search={<SearchPalette bootstrap={bootstrap} />}>
              {(close, title) => (
                <StaffSidebar
                  groups={groups}
                  asLink={RouterAnchor}
                  isActiveCheck={isActiveCheck}
                  top={() => title}
                  onClose={close}
                />
              )}
            </StaffMenu>
          ) : (
            <StaffSidebar
              groups={groups}
              asLink={RouterAnchor}
              isActiveCheck={isActiveCheck}
              // ⚠️ In the sidebar and no longer above the content (Carmine, 11 September 2026). It could not
              // go there while the sidebar was Atmosphere's, which had no slot; it can now that the sidebar
              // is ours, and it sits beside the collapse button. It is still everywhere in the back office,
              // because a palette that only opens on one screen is a palette nobody learns (design M1 §7).
              top={(collapsed) => <SearchPalette bootstrap={bootstrap} compact={collapsed} />}
            />
          )}
          {/* ⚠️ Every screen of the back office in the one-line frame, said here once rather than on
              thirty screens (Carmine, 11 September 2026), and with less room above it: `py-8` was a
              band the width of the window above every title. */}
          {/* `@container` for the same reason the public `<main>` has one (`Chrome.tsx`): a block drawn
              outside a page — the ui-kit gallery — measures this column. */}
          <main className="@container flex min-w-0 flex-1 flex-col gap-6 px-6 py-5">
            <CompactPageShells>
              <Outlet />
            </CompactPageShells>
          </main>
        </div>
      </SidebarProvider>

      <AppFooter bootstrap={bootstrap} />
    </div>
  );
}

/**
 * Below this width the menu is not beside the page but over it (note 2026-12-29-il-menu-dello-staff-sul-telefono).
 *
 * ⚠️ A width written here and not measured, unlike the bar of the site (`Chrome.tsx`): what that bar needs is the staff's
 * menu in the reader's language, and this panel is 288 pixels in every language. At 768, Tailwind's own `md`, the page
 * beside the open panel still has 480; at 640 it would have less than a phone gives it.
 */
const NARROW_WINDOW = '(width < 48rem)';

/** Whether the window is that narrow, read from the browser at every draw: nothing to keep in step, and no first paint on the wrong side. */
function useNarrowWindow(): boolean {
  return useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(NARROW_WINDOW);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => window.matchMedia(NARROW_WINDOW).matches,
  );
}

/**
 * The menu of the back office on a phone: one line at the top of the page, with the button that opens the panel over it
 * and the search beside it (Carmine, 29 December 2026: «D, in cima alla pagina»).
 *
 * Atmosphere's dialog from its parts, so the focus goes in and comes back to the button, Escape and a press outside close
 * it, and the page behind it is out of reach. Not `Sheet`, whose content writes «Close» in English itself.
 *
 * ⚠️ Whether it is open is the dialog's, and **not** the `SidebarProvider` around the page: that one says whether the
 * panel *beside* the page is open, and the page editor shuts it and gives it back. Two different facts, so a window that
 * crosses the width while somebody writes finds the panel as the editor left it, and leaving the editor on a phone does
 * not throw the menu over the page. The provider in here is only what Atmosphere's entries read to draw their words.
 *
 * ⚠️ It closes when the router starts to go somewhere, not when a link is pressed: an entry, the entry of the page one is
 * already on, the browser's «back» — one line for all of them, and an entry opened in another tab leaves it open.
 *
 * The search is here and not in the panel too: each `SearchPalette` listens for ⌘K, and two would open twice.
 */
function StaffMenu({
  search,
  children,
}: {
  search: ReactNode;
  children: (close: () => void, title: ReactNode) => ReactNode;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => router.subscribe('onBeforeNavigate', () => setOpen(false)), [router]);

  return (
    <div className="flex items-center gap-2 px-6 pt-5 print:hidden">
      <DialogRoot open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="shrink-0">
            <PanelLeftOpen aria-hidden className="size-4" />
            {t('nav.sidebar.staff')}
          </Button>
        </DialogTrigger>
        {/* The side of the window and not its middle. ⚠️ `animate-none!`: Atmosphere's dialog comes in from the middle,
            growing, and its classes for that are not ones a `className` replaces. */}
        <DialogContent
          aria-describedby={undefined}
          className="top-0 left-0 block h-dvh w-72 max-w-[85vw] translate-x-0 translate-y-0 animate-none! overflow-y-auto border-0 p-0 sm:rounded-none"
        >
          <SidebarProvider>
            {children(
              () => setOpen(false),
              <DialogTitle className="font-head text-base">{t('nav.sidebar.staff')}</DialogTitle>,
            )}
          </SidebarProvider>
        </DialogContent>
      </DialogRoot>
      <div className="min-w-0 flex-1">{search}</div>
    </div>
  );
}
