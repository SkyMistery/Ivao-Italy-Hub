# UI guidelines

How screens are built in this hub. Four rules, and each is enforced by something that fails a build
rather than by a reviewer remembering it.

## 1. No user facing string in the code

Every sentence, label and button comes from `locales/{lng}/*.json`, which the SPA and the backend
both read. There is one set of language files, not one per side.

`pnpm i18n:check` fails when the languages of the division do not carry the same keys, and when a
key the code asks for by name does not exist in all of them.

Keys built at runtime — `` t(`${labels}.fields.${path}`) `` in the form generator — cannot be
checked that way. What keeps those honest is a test that renders the component and reads the text
back; if you add a dynamic key, add the test with it.

The server never sends prose in the machine readable part of an answer either: `errors[field]` is a
list of i18n keys, and `useProblemDetails` is the one place that resolves them.

## 2. Icons come from lucide

`lucide-react` ships with Atmosphere, so the set is already there.

`web/src/shared/icons/index.ts` holds `ICONS`, the allow list an editor picks from — see
"Icons a block or an entity can choose" below. Reach for any `lucide` icon you like in a screen you
are writing; the allow list is only about what an *editor* may choose.

If an icon is genuinely missing from `lucide`, draw it in `web/src/shared/icons/<Name>.tsx` — a
24×24 SVG, `stroke-width` 2, `currentColor` — and add it to `ICONS` if editors should be able to
choose it too.

Never inline an `<svg>` in a screen. ESLint refuses one anywhere outside `shared/icons/` and
`blocks/`, where a block may draw its own decoration.

## 3. The custom components are a closed list

It is exactly:

`Hero`, `SectionHeader`, `StatTile`, `PageShell`, `EmptyState`, `LocaleSwitcher`, `LocaleFields`,
`MarkdownContent`, `DataList`, `SchemaForm`, `ProblemAlert`, `DepartmentBadge`, `VisibilityBadge`,
`StatusBadge`, `ConfirmDialog`, `Notice`, `MediaPicker`, `CalendarView`, `ContactForm`,
`LiveStatusStrip`, `StaffSidebar`, `RouteMap`, `MessageThread`, `RatingBadge`, `Dialog`, `Toaster`.

`StaffSidebar` is the navigation of the back office, and it was the first entry on this list that
replaces something Atmosphere ships rather than adding something it lacks. The reason is narrow and
worth knowing before anybody proposes going back: Atmosphere's `Sidebar` draws its own collapse
button, last in the panel, the full width of it, carrying the string `"Close sidebar"` written into
the library — so the button cannot be moved, cannot be made an icon, and **cannot be translated**,
which made rule 1 of this file impossible to keep in the back office of a division that does not
speak English.

What it does *not* replace is as important: the open and closed state is still Atmosphere's
`SidebarProvider` and `SidebarContext`, and every leaf is still its `SidebarItem`. Only the frame
and the group heading are ours, because those are the two pieces the library exports no way to
reach. The provider sits in `StaffLayout`, around the row, so that the page editor can reach the same
state with `useSidebar()`; a second sidebar on a page brings a provider of its own. And it **is** the
`<aside>` — it is not a panel to wrap in a shell of your own. Wrapping the
one it replaced once drew the whole back office inside a 288 pixel column with two collapse
buttons, and `e2e/back-office.spec.ts` measures the geometry so that it cannot happen again.

**Under 768 pixels of window the panel is over the page, not beside it.** The page has the whole width,
and one line above it holds the button "Staff menu" and the search; the button opens the same
`StaffSidebar` in a dialog on the left edge (`StaffMenu` in `StaffLayout`). It closes with Escape, with a
press outside, with its own button and whenever the router goes somewhere, and the focus goes back to
"Staff menu". A screen has nothing to do for this, and must not ask `useSidebar()` whether the menu is
open on a phone: that state is the panel *beside* the page, the one the editor shuts and gives back. The
width is written and not measured, unlike the bar of the site, because the panel is 288 pixels in every
language: at 768 the page beside it still has 480. `e2e/staff-phone.spec.ts` holds all of it.


One department is open at a time, and the entry drawn as current is the **most specific** match,
not every match: a department's dashboard lives at the department's root, which every other
address of it begins with. The search sits at the top of the panel through a `top` slot rather
than an import, because a shared component may never reach into a feature.

`Dialog` is the second, for the same reason. Atmosphere's `Dialog` draws its «X» with
`DialogTopRightClose`, whose screen-reader label is the string `"Close"` written into the library,
under every interface, with no way to give it another word. The hub's `Dialog` takes the same props
(`trigger`, `title`, `description`, `footer`, and `closeButton` for the «X») and is put back together
from the same parts Atmosphere exports — `DialogRoot`, `DialogTrigger`, `DialogContent`,
`DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter` and Radix's `DialogClose` — with
the same classes, so it looks exactly as it did; only the «X» is ours, named with `common.close`.
Draw a dialog with it, never with Atmosphere's `Dialog` or `Sheet` (whose content draws the same
«X»): `shared/ui/Dialog.test.tsx` fails on a screen that imports either, except the events' screens
that are still waiting to move. It is not `ConfirmDialog`, which asks a question and is closed by
its two buttons, and it is not the search palette, which is a bare `DialogContent` closed by Escape.

`Toaster` is the third. Atmosphere's toast says three English words to a screen reader, written into
the library: `"Close"` on the «X» of every toast, `"Notification"` before every toast it announces,
and `"Notifications (F8)"` as the name of the corner they appear in. Unlike the dialog, it exports
neither its parts nor a way to pass the words, and it bundles Radix inside itself, so nothing of ours
can sit inside its provider. The hub's `Toaster` is therefore the provider, the queue and the viewport
written again on `@radix-ui/react-toast` — the version Atmosphere bundles — with Atmosphere's classes
copied as they are (the root and its two variants, the viewport, the «X», the title and the
description), the same five seconds and the same swipe to the right; the three words are
`common.close`, `toast.label` and `toast.region`. `HubProviders` mounts it once, and a screen never
touches it: it says a toast with `useNotice()`. `shared/ui/Toaster.test.tsx` fails on a file that
imports Atmosphere's `Toast`, `ToastProvider` or `useToast`, or that imports Radix's toast anywhere
but in `Toaster.tsx`. When Atmosphere changes its toasts, the classes to bring in step are listed at
the top of `Toaster.tsx`.

`MediaPicker` chooses a file out of the library of a department, and it is on the list because two
very different screens mount it: the library itself, and every block property that names a file. It
looks for a file (a search, a category unless the field asks for one, a next page: the same read of
the library), and where a screen allows it, it takes a new one, through the same call the library
screen makes: by the button at the top or by dragging a file on the grid. A file uploaded there is
chosen, and it says it has no alternative text yet, with the way to its page in the library.

`CalendarView` draws the one calendar of the division as an agenda, a week or a month, and it is on
the list for the same reason: two screens mount it, the public calendar and the `calendar` block
inside a page. Atmosphere has a `Calendar`, and it is a date *picker* — it answers "which day do you
mean", not "what is happening". The component draws and decides nothing else: which entries, and for
which stretch of time, is the caller's business, which is what lets it be a month grid on one screen
and five lines inside a section on another.

⚠️ Its days are **UTC days**. The hub stores UTC and the network runs on it, and a grid whose day
boundaries moved with the reader's browser would put one entry in two different squares for two
people looking at the same page. Every time on it is shown in UTC **and** in the division's own
zone, never one instead of the other, and the zone is handed in from `/api/me` rather than being a
constant anywhere.

The list lives in `web/src/shared/ui/catalog.ts`. Everything else is Atmosphere.

⚠️ **Atmosphere's `Select` throws `aria-label` away.** A select given only that attribute has no
accessible name at all: label it with a real `<label htmlFor>` — visually hidden where there is no
room for one — and give the select the matching `id`, which it does forward. Measured in the DOM
after a test could not find a control by its name.

⚠️ **`hidden sm:block` does nothing here — write `max-sm:hidden`.** Atmosphere's stylesheet is
imported after Tailwind's own utilities and declares `.hidden` again, so the plain class wins over
the one inside the `sm` media query and the element never comes back on a wide screen. Both rules
have the same specificity, so the later sheet decides. Anything that should appear only above a
breakpoint therefore hides itself inside the media query instead. Found in the built bundle, twice
in one hour, after two elements quietly refused to exist.

A screen of a feature — the section tree of the content editor, the template picker — is not on the
list and does not belong on it: the list is the pieces that are meant to be reused, and a component
that only one feature has any use for lives in `features/<x>/` where it can change without anybody
else noticing. The question to ask is "would a second screen mount this?", not "is it a component?".

Adding one is a decision: write it in `docs/internal/decisions/`, add it to the catalogue, add a
section to `/staff/admin/ui-kit`, and add a line to this file saying what it is for. The test next
to the gallery fails until the section exists, so a component cannot quietly stop being shown.

When Atmosphere nearly does what is needed, wrap it rather than replace it — `DataList` is
Atmosphere's `DataTable` in server side mode, with the paging drawn by us because Atmosphere's own
writes "Rows per page" in English; and drawn from the parts of Atmosphere's `Pagination`
(`PaginationRoot`, `PaginationContent`, `PaginationItem`, `PaginationLink`) rather than with it,
because `Pagination` writes "Previous" and "Next" itself and takes no words. A component that does
something genuinely new is a decision.

The pages of a list fit the list, not the window: they are a container query on the list itself, so a
list in a narrow column folds as it does on a phone. Under 28 rem "Previous" and "Next" keep their
chevron and give their word to the screen reader alone; under 20 rem the two "…" go. A test looks for
them by their name, which is there at every width.

⚠️ **A class inside a media or container query loses to Atmosphere's plain one of the same kind** — the
same trap as `hidden` above: `@max-md:px-2` on one of its buttons does nothing against its `.px-4`. Where
a value of the library has to give way at some width only, write it important: `@max-md:px-2!`.

**Tabs that do not fit on one line go on the next.** Atmosphere's `Tabs` keep them on one, as wide as their
words, and on a phone that pushed the whole page sideways; one rule in `styles/index.css`, on the role, folds
every strip of tabs of the application, and breaks a label longer than the strip inside its own tab. A screen
passes `className="w-full"` (the component pins itself to 400 pixels) and nothing about lines.
`e2e/tabs-phone.spec.ts` holds it.

`ContactForm` is on the list since G7: writing to a department is mounted from more than one place —
the contact page, and any section of a department's own page that grows one — and what it adds to a
generated form is the two things a schema has no opinion about, which departments can be written to
with their names in the language on screen, and what a sent message looks like. It contains no
field: the form itself is `SchemaForm` reading `shared/ui/contact.ts`.

`Notice` says one thing to the person using the hub, in one of four tones: something went wrong,
something is worth their attention, something worked, something is worth knowing. It is on the list
because it is mounted from anywhere, in both of its shapes — a panel that stays on the page, and the
same sentence said in the corner of the screen and then gone, which is what `useNotice()` pushes into
the queue of the core's `Toaster`. A confirmation is not something to close: "saved" has been read by the time
the eye is back on the page.

⚠️ It is **not** `ProblemAlert` and does not replace it. That one draws what the server refused,
field by field, out of a `ProblemDetails`; this one is a sentence somebody wrote. The two may be
worth merging one day; doing it touches every screen of the back office, so it is a decision of its
own rather than a tidy-up.

Two of its four tones are Atmosphere's own alert variants, used as they are; the other two are
written in `shared/ui/notices.ts` in the same shape, because the theme ships the `semantic-yellow`
and `semantic-blue` scales and only the component lacks a variant for them. That file is the one
table both shapes read, so a tone cannot be green in one of them and grey in the other.

`LiveStatusStrip` is the band under the header of the public site: who is connected to the network,
refreshed by **polling** and never by a socket — a strip that changes by ones once a minute does not
justify a connection per reader, and the proxy in front of this application is not the place for one.
It has no endpoint of its own either: it asks the `networkStats` data block, which is anonymous and
always live and is already the answer to that question. Given `airports`, a list of ICAO codes, it
counts those airports instead of the division, under a title of its own — what the page of an event
asks on the day of the event; the codes travel with the question and are never saved into a block
(`docs/internal/decisions/2026-10-06-chi-e-online-sugli-scali-nel-nucleo.md`).

⚠️ Two things about it are rules and not taste. It goes in the **`banner` slot of `Shell`**, between
the header and the content, because a strip inside the reading column is not a strip — and there is a
measurement in `web/e2e/live-status.spec.ts` that fails if somebody moves it back. And when the
network could not be asked it draws **nothing**: `updatedAt` of null means "no answer", which is not
the same as nobody being connected, and four zeroes would be the site answering a question it never
got an answer to.

The strip of an airspace **a screen asks about** — the airports of an event, on the days of the event — is the one
exception to the `banner` slot: it sits **inside that page, under its title**, because the slot holds the division's
strip and the layout does not know a page's airports (decided on #240,
`docs/internal/decisions/2026-10-09-le-pagine-delle-prenotazioni.md`). The division's strip stays in the banner.

`MessageThread` draws a conversation of a member with a department: the message, the objects it is
about, the answers in order and the box to answer. It hides nothing itself — for the member who
wrote, the server has already taken the name and the VID off every answer from the department's
side, so "the department" is all there is to draw — and it renders plain text, never markdown.
The back office of the contacts and `/me/contacts/{id}` both mount it.

`RouteMap` draws the legs of a tour on a map: great circle lines, a marker and its code at each
airport, and a colour per state. It can also draw a flight as it was flown (`tracks`), in red over
the legs and without markers — the validation page uses it to put the track over the planned leg.
Three things about it are decisions and not taste.

**The base map is a file of the installation.** One PMTiles archive of the world, served by this hub
at `/tiles/basemap.pmtiles` and read by the browser a few kilobytes at a time with `Range` requests.
No tile provider, no API key, no quota, and nobody outside this host learns who is reading a tour
page. The archive is not in the repository and not in the release package — it is 179 MB that change
with nothing we ship — so a fork makes its own and uploads it: `node tools/basemap.mjs` writes the
two commands, and `FORKING.md` says where the file goes. **Without it the map still draws**: the legs
and the airports on a neutral ground, no error and no empty box.

**No place names.** The archive has them, and drawing them would mean hosting the fonts of every
script the world writes in; the airport codes are HTML markers instead, so a fork uploads one file
rather than a directory of glyphs.

**WebGL2 or a sentence.** MapLibre cannot draw without it, so the component says so in one line and
the page keeps the list of legs underneath — which is the same information in words, and is the
reason the map is `role="img"` with a label rather than something to navigate.

The lines are `shared/ui/greatCircle.ts`, twenty lines of spherical interpolation and no geometry
library. It unwraps longitudes past ±180 on purpose: a flight from Tokyo to Los Angeles crosses the
antimeridian, and a line whose points jump from 179 to −179 is drawn straight back across the whole
world.

`RatingBadge` draws an IVAO rating — a controller's or a pilot's — as **text**, never as one of IVAO's
pictures: the short name is the badge (`ADC`, `PP`, what the staff says out loud, like a department's
code), and the full name is its title and what a screen reader hears, one colour per ladder. It takes
the short name and not IVAO's number, because the numbers, the order and the rules of the ratings are
IVAO knowledge that the core keeps in one place, `Core/Ivao/RatingVocabulary.cs`: the server reads the
short name out of it, and the browser holds no copy. The full names are keys of the core's language
files, `ratings.Atc.ADC`: IVAO's own English names, which the Italian file keeps as they are, as it does
the levels of the staff. A short name the files do not know is still drawn, with itself as its name.

`AirportCard` and `EventTimeline` belong to modules that do not exist yet and are not to be started
early.

### A module's own components

A component only a module has use for lives in the module, and the core — the gallery included —
cannot import it. The module declares it in its manifest, `components: [{ name, sample }]`, and the
gallery shows it under "Components of the modules", named after its module the way a block type is
(`flightops.LegGrid`). The sample is the module's: the component drawn with example data, in a query
client of its own if it reads one, and never with a call to the server — the gallery is not a page of
this installation. Adding one is the same decision as adding one to the list above, and the test next
to the gallery writes out their names, so a manifest cannot quietly grow one.

There are two so far. **`flightops.LegGrid`** is the table of a tour's legs, and it is the **declared
exception** to "screens are configuration" below: every row is edited where it stands and saved by
itself with its version, a refusal lands under its cell, and the distances and times are the server's,
never computed on screen. A second table like it is not a copy of this one: it is a reason to decide
whether the exception has become a mechanism.

**`events.StandBoard`** is the board of the stands of an airport at an event: a line per stand, the hours
across, a block for each time a stand is taken or closed, and the flights without a gate under it. It is
handed its data and calls nothing; the hours, the sizes and the warnings are the server's, and the browser
only places the blocks. A block says its state with a sign and a word, and its colour repeats it; it is a
link, so a click and Enter open the form of its gate, and nothing is dragged. Two things to copy if another
board is ever wanted. What is `sticky` inside a box that scrolls needs `isolate` on that box, or it passes
over the title of the page, which is sticky too. And under 768 pixels the page shows the list instead, with
`max-md:hidden` on an element that has no `flex` or `grid` of its own, for the reason `hidden sm:block`
gives above.

A bar of progress on a card of the tours is **not** a component: it is Atmosphere's `Progress` with a
sentence under it, inside the block that draws the card.

## 4. Colours are tokens, and dark mode is not optional

Use the semantic classes of the Atmosphere theme: `bg-body`, `bg-card`, `text-foreground`,
`text-muted-foreground`, `border-border`, `text-destructive`, `bg-primary`, and the rest of the same
family. Never a hex value, never a raw Tailwind palette colour such as `bg-slate-800`.

Both themes are the same design, so a component is finished when it reads correctly in both. There
is no light-only screen and no dark-only screen.

`DarkModeToggle` sits in the header of every layout; `ThemeProvider` in `main.tsx` is what decides.

**Three things are overridden in Atmosphere, and they are the only three.** All of them live at the
bottom of `src/styles/index.css`, all are measured, and each has a test that fails if the line goes
away.

The first is a **colour**. Atmosphere flips every foreground for the dark theme except
`--muted-foreground`, which stays fuselage-500 in both — a grey that reads well on white and comes
out at 3.14 : 1 on the dark ground, where WCAG AA asks 4.5 : 1 for text at 12 and 14px. It becomes
fuselage-400 for the dark theme only, which is the distance the light theme already keeps from its
own ground.

The second is a **height**, and it is a plain defect rather than a matter of taste: their `Select`
gives its popup the height of its **trigger**, so the list is one row tall whatever it holds —
measured at 46px of viewport for rows of 30. Every option is in the document and reachable from a
keyboard; what a reader sees is a control offering one thing out of four, with no sign there is a
second. The rule gives the popup the height of its own list, capped by what Radix says is available
on screen, so a long list still scrolls. `e2e/select.spec.ts` asserts the geometry, which is the only
thing that would have caught it.

The third is a **colour** again, and it is the one a reader notices first: Atmosphere's base rules
paint `h2`–`h6` in fuselage-400 while body text is fuselage-800, so every section heading of the
public site — and every heading in the back office — is a pale grey at about 3.2 : 1 on white. That
is enough for a large heading and **not** enough for AA at `h5` and `h6`, and it is why a page of
this hub read washed out. Headings take `var(--foreground)`, the same token the body of the text
takes, so they follow the theme and the dark grounds without a second value. One rule instead of a
pass over 72 screens: `H1`…`H4` declare no colour of their own, so the base rule is the only thing
deciding. ⚠️ The price is that an `H3` or `H4` used as a quiet label is now as dark as the text
beside it; the fix for one of those is to say what it is (`text-muted-foreground`), not to give every
heading its grey back.

All three have to sit **after** the Atmosphere imports, because that stylesheet is loaded after
Tailwind's utilities and where a rule goes decides whether it wins — none of the three needs
`!important`: Atmosphere's base rules live in `@layer base` and these are unlayered, and in the
cascade an unlayered rule beats a layered one whatever its specificity. That was verified in a
browser rather than assumed. `e2e/contrast.spec.ts` measures every visible piece of secondary text on
nine screens in the dark theme, and the headings of the public site in the light theme, and fails if
either colour goes back; the colours are read out of a canvas, because some arrive as `oklab()` and a
regular expression over one of those returns something close to black.

If you fork this and change the palette, that is the test that tells you whether your greys are
readable. **Adding a fourth override is a decision, not a tweak**: the point of keeping the list short
is that "Atmosphere as it is" stays true enough to be worth saying.

**The palette is wider than the theme's semantic tokens, and all of it is IVAO's.**
`@ivao/atmosphere-brand` ships ten families — `atmos`, `ocean`, `fuselage`, the four semantic ones and
the `product` accents (`aurora`, `artifice`, `altitude`, `creators`) — and Tailwind makes a utility of
every stop (`bg-ocean-50`, `text-product-aurora-mid`). Reaching for one of those is not leaving the
design system; writing a hex is. Where a colour is what a reader is meant to notice — a section's
ground, a block's accent — it comes from a **closed named set** in the code, never from a picker, for
the reason the grounds give below: a colour chosen by hand can promise nothing about the text on it.

## Screens are configuration, not markup

A back office screen does not contain a table or a form.

A list is a set of column descriptions in `features/<x>/list.ts` (`col.localized('title')`,
`col.date('updatedAt', { sortable: true })`) handed to `DataList`. `sortable` says what the server
declared in `CrudOptions.Sortable`; a column that claims more gets a 400. `col.media` draws a file
of the library as a thumbnail rather than as the number it is stored as; its alternative text is
empty on purpose, because the row's own title is in the cell beside it. `col.file` is the same
identifier drawn as a **link**, for an attachment whose type the row does not carry: a thumbnail
handed a PDF draws a broken image, which reads as a failed upload. An empty cell there means the row
has no file, which is a state and not a gap.

`col.person` draws a person as the server sent it, `{ vid, name }`: the name with the VID, the VID
alone when the hub has no name, and **"Deleted person"** for somebody whose data was erased — the core
writes a negative number in their place, and a list never shows it. It is the sentence a page gets
from `personName` in `shared/ui/people.ts`, with `isErased` to leave out a link to such a person.
A list does not write a person's name inside its query instead: a page of rows is computed where
there is no language, so the pseudonym would stay a number. Like every column, it is `sortable` only
when the server declares it in `CrudOptions.Sortable`, and then it sorts by the name, which is what
the cell shows.

An empty list says the core's sentence under its title, that whatever is added will show up there:
it names nobody who adds, so it is true of every list, a department's or a module's, and to whoever
only reads it. A list that has something more precise to say — when its rows come, where they come
from — says its own with `emptyDescription`, a sentence of its language file; `emptyAction` still
offers what to do next.

A column can be written in place: `col.number('sort', { editable: true })` draws a field in the cell
and `col.badge('visibility', 'content', { editable: ['Public', 'Members', 'Staff'] })` a select — a badge cannot
know its own set, so it is given one. Only those two and a boolean: a translated text or a file needs
the form, and a cell that opens half of one is the second way of writing a row that this whole
mechanism exists to avoid. The control appears only if the screen also handed `DataList` an `onEdit`,
or a list with no way of saving would draw a field that does nothing. A number saves when the field
is left, a select when the choice is made, and a refusal puts the old value back and says why in a
`Notice`.

Two lists that differ only in what they are about are **one screen twice**, not two screens. The
news, the documents and the pages of a department are the same list with a fixed `kind` and a
different set of columns, so what tells them apart is a configuration object and the route file that
owns the address (`features/content/kinds.ts`). If telling two lists apart ever needs a second
screen, that is worth saying out loud in the pull request.

The same holds for **who** a list is about. The pages of Events and the pages of Training are one
screen, not two: a list of the back office holds every department its reader reaches — the server
narrows it to those — and the department is a **filter** in the address, not a segment of it
(`/staff/content?kind=News&department=ED`). A filter is a `ListFilter` in the `toolbar` of
`DataList`: a select with a way back to "everything", because a filter nobody can clear traps
whoever set it. It belongs to `DataList` and is not a component of its own. The screens that are
about one department by nature — its home, its calendar, its contacts — keep it in the address.

A "new" button on a screen of every department has to know where the row goes. It goes to the
department of the filter when the reader may write there, to the only department they write in when
there is one, and otherwise the screen asks, beside the button — never inside the form, which would
redraw itself around a choice somebody made halfway through filling it in.

A form is a zod schema in `features/<x>/schema.ts` mirroring the write DTO, handed to `SchemaForm`.
The schema carries types and what is required, and nothing else: every real rule belongs to the
server, which answers with it anyway.

A field that holds other fields — a translated object, a list, a nested object — is named in the
language files **flat**: `"seo"` for the group and `"seo.title"` beside it, rather than nesting
`title` inside `seo`. i18next resolves a dotted key either way, and a nested `seo` would be an
object where the group's own name has to be a word.

What the schema may say about how a field is drawn:

- `localized()` marks a translated field, which becomes one tab per language;
- `.meta({ multiline: true })` asks for a textarea;
- `.meta({ hidden: true })` keeps a field in the payload and off the screen — `rowVersion`;
- `.meta({ disabled: true })` keeps it in the payload **and** on the screen, greyed out and not
  written in — the distance of a distance tour, on a tour of another kind. Every kind of field is
  greyed the same way, inside a disabled `fieldset`;
- `.meta({ choices: [1, 2, 3] })` on a **number** draws a select. A number and not a `z.enum`
  because every string inside a block's properties is extracted as the text of the page for the
  search index, and a heading level is not text;
- `.meta({ choices: ['Links.Edit', 'Content.Edit'] })` on a **string** draws a select whose options
  are the values themselves, with no i18n key each. It is for a set only known at run time — the
  permission catalogue, whose members depend on which modules are installed — and whose members are
  identifiers rather than prose: `Links.Edit` reads `Links.Edit` in every language, exactly as a VID
  or a department code does;
- `.meta({ choices: [{ value: 'guides', label: 'Guides' }] })` is the same select when the label is
  **not** the value: the category of a news item is stored as a stable key and shown as the word a
  coordinator wrote in another table. The caller resolves the label into the language on screen
  before handing it over — the generator never translates a value it was given — and an **optional**
  one gets the same "nothing chosen" entry an optional `z.enum` does;
- `.default(10)` is read as well, so what a new row or a new block starts with lives next to the
  field rather than in a second place that can drift;
- an **optional** `z.enum` also gets a "nothing chosen" entry, labelled
  `<labels>.options.<path>.none`. A select has no gesture for going back, so without it the first
  choice a coordinator makes would be permanent;
- `.meta({ label: 'T-shirt size' })` gives a field **its own name**, written by the caller already in
  the language on screen, in place of `<labels>.fields.<path>`. It is for a form whose schema is
  built from rows — the questions an event's staff wrote — whose text no language file holds; a
  schema written in the code never carries it, because its names are i18n keys. An **optional**
  select of such a field says "nothing chosen" with the core's word, `form.none`, since there is no
  key beside it to hold its own;
- `.meta({ media: true })` on a **number** is a file of the media library, chosen in `MediaPicker`.
  Never a number to type: a free identifier is how a page ends up pointing at a file somebody
  deleted years ago. The screen hands `SchemaForm` the library to choose from (`mediaLibrary`),
  because which department's files to show is a fact of the screen and not of the schema;
- `.meta({ icon: true })` on a **string** is an icon out of the allow list in `web/src/shared/icons`,
  drawn as a grid of pictures. It is not a select: Atmosphere's takes a plain string per option, so
  a select could only ever list the names — and a name without its picture is the choice nobody can
  make;
- `.meta({ date: true })` is a calendar day and `.meta({ datetime: true })` an instant. **The value
  is always ISO in UTC**, whatever the browser's own time zone is. An instant shows the division's
  local time underneath, which is the rule every list follows; a day does not, because "the same day
  elsewhere" is not a fact a day has, and echoing one is only ever a chance to read the wrong day.
  An optional one has a button beside it that takes it off. Both need `division` on `SchemaForm`;
- `.meta({ datetime: true, calendar: true })` (or `date: true, calendar: true`) is a date chosen on the **free and busy
  calendar** of the division: a box where it is written by hand in the division's order (`31/10/2026 14:05`, UTC) and,
  beside it, a picker — Atmosphere's `Calendar` in a popover — with the free days in green, a dot of each kind's colour on a
  busy day, the legend of the month, and the twenty-four UTC hours of the day chosen; an hour taken by an entry of a kind
  that **blocks** cannot be chosen, and the server refuses it too. Each person sees busy only what they may read in the
  calendar. Only where a date can be busy — the start of an event or of a session, not the opening of the bookings. The
  screen hands `SchemaForm` `calendar`: the kinds of the bootstrap and, when a row is being edited, its own source, so that
  its entry does not occupy its own date. The module's validator asks `CalendarBusy.BlockingAsync` on the same field —
  with `allDay` for a date without a time, which takes its whole day, so its picker switches off a day any blocking entry
  touches;
- `localizedObject({ ... })` is a small object per language: language tabs, and inside each of them
  the generator again. `seo` is the first, and it is how a translated JSON column becomes fields a
  coordinator can fill in rather than JSON they have to write;
- a **list** of objects can be reordered with the up and down buttons beside add and remove. They
  are what a keyboard reaches, and they stay when dragging arrives. An entry is a closed row, its
  number and its title, and a click opens it and closes the one open before; a new entry is born
  open, a list that opens with one entry shows it, and an entry holding an error opens by itself.
  The title is the first text of the entry, in the language on screen — or the first choice, or the
  first date, in a list that has no text — and `.meta({ entryTitle: true })` on another field says
  otherwise. A closed entry stays mounted, hidden: its fields keep doing to their values what a
  drawn field does;
- `.meta({ slugFrom: 'title' })` proposes a field from another one while the other is being typed,
  and stops for ever the moment somebody writes in it. `slugPrefix: '/'` puts the leading slash of a
  menu path in front. An address outlives the page it was made for, so a row that already has one
  never has it moved;
- `.meta({ suggestions: [{ value: '/about', label: 'About us', group: 'Web' }] })` is a box that
  offers what exists while somebody types, grouped by whatever the caller says the group is. It is
  **not** a select: what is typed is the value, and the list is a way of not typing it. Add
  `suggestionsOnly: true` and it becomes the opposite — what is typed is a way of *searching* the
  list, and anything the list did not offer is gone when the field is left. What is typed reaches the
  screen through `onSuggestSearch`, so the list can be a question to the server rather than a page of
  rows already downloaded.

⚠️ `suggestionsOnly` is the only field kind that **decides** rather than offers, so it comes with two
obligations. The first: **the server has to refuse the same set.** The closed field is a convenience,
and a convenience is not a rule (a `PUT` from anywhere else would walk straight past it). The one use
of it is the address of a menu entry, and the pair to read is
`MenuItemWriteDtoValidator.LeadsSomewhereThisSiteOwnsAsync` next to `menuItemSchema`.

⚠️ The second: **the list must be able to grow past one request.** A list endpoint answers at most a
hundred rows, and while a field only suggests that is an inconvenience — whoever does not find their
row types it. A closed field turns it into a row nobody can point at. So hand `SchemaForm` an
`onSuggestSearch` — it is called with the field's path and what is being typed, three hundred
milliseconds after the typing stops — and let the screen ask the server again with `q` (use
`keepPreviousData`, or the list blinks empty and an empty list here reads as "nothing matches").
Filtering in memory is right for a short, fixed list and wrong for anything a database grows.

⚠️ And where that set contains **routes of this client**, the two halves agree **by hand**: a route
is not something the OpenAPI contract can carry. `MenuItemWriteDtoValidator.Screens` and
`SITE_SCREENS` in `web/src/features/content/siteAddresses.ts` are one list written twice. A fork
that adds or removes a screen edits both, and an integration test posting a screen keeps them honest
— the same arrangement the backgrounds of a section already use.

If the generator does not cover a case, extend the generator. Writing the form by hand is what this
whole mechanism exists to avoid, and the reviewer's checklist asks about it.

## A block is a schema, a component and an example

A page is a tree of sections and blocks. What a block *means* exists in exactly one place, and that
place is TypeScript: the server stores `body_json` as an opaque document, checks its envelope — the
identifiers, the depth, the type against the registry — and never reads a property.

So a block is three things, in three files under `web/src/blocks/`:

- a zod schema in `schemas.ts`, which is what `SchemaForm` turns into the property form an editor
  fills in. The annotations are the same ones an entity form uses: `localized()`, `.meta({
  multiline: true })`, `.meta({ hidden: true })`;
- a component in `blocks.tsx`, handed `props` and — for a data block — `data`. It decides nothing
  about the page around it and never takes a language as a prop: `useLocalized()` knows which one is
  on screen;
- a registration in `core.ts` tying the two together with a type, a version, an icon, the i18n key
  of its name, the **drawer of the palette it belongs in**, and `example` properties the gallery
  mounts.

**Where a block appears in the editor is declared on the block, in code.** The bar of components on
the left of the editor is the registry drawn: `group` — one of `content`, `layout`, `interactive`,
`structure`, `data` — and optionally `subgroup`, and the drawers come out in the order those two
lists are written in, not the order the blocks happen to be registered. A module's blocks arrive in
the same bar through its manifest and declare the same field.

There is no table of palette entries and no screen where anybody arranges them, and that is the
point: a palette somebody could rearrange would be a second place where the catalogue lives, and the
two would disagree the first time a block was added. Adding a group or a subgroup means adding it to
those lists and giving it a name in every language (`blocks.groups.<group>`,
`blocks.subgroups.<subgroup>`); `blocks/registry.test.ts` refuses a block whose drawer has no name.
A drawer nothing is in is not drawn, so a fork that registers no data block simply has no Data
drawer.

Three files rather than one because a module that exports components and constants together loses
fast refresh, which is a thing you notice every day.

A **data block** shows something the hub knows rather than something an editor typed. The server
answers for it (`IDataBlockProvider`), and the page decides *when* the question is asked: `live`
means the browser asks as it draws, `frozen` means publication asked once and stored the answer, so
the page keeps saying what it said that day until somebody publishes it again.

It costs two more things than a content block, and both are small. An **`exampleData`** in its
registration, because the gallery is a page about the components: a data block that called the
server there would show whatever this installation happens to hold today, or nothing at all on a
fresh one. And a **provider registered for its type** on the server, which reads through the same
visibility filter as everything else — a provider that filtered by hand is how a staff row ends up
on a public page.

Some data is meaningless once captured — who is on frequency right now. Such a block declares
**`alwaysLive`** on both halves of its registration, and that one flag is the whole rule: the editor
does not offer the choice and publication does not freeze it. Do not write the exception anywhere
else. `networkStats` is the only one in the core, and it is what the flag was added for.

Two rules with something that fails behind them. Every block of the registry has a section in
`/staff/admin/ui-kit`, and its `example` has to satisfy its own schema — the test next to the
gallery is both halves. And every key a block asks for at run time (`blocks.<type>.label`,
`blocks.<type>.fields.<path>`, `blocks.<type>.options.<path>.<value>`) has to exist in every
language: `pnpm i18n:check` cannot see keys built at run time, so `blocks/registry.test.ts` reads
the language files and checks them, which is the test rule 1 tells you to write.

### The conventions every block follows

These were decided with the whole set on the table rather than one block at a time, which is the only
way they could have been decided at all.

**Spacing belongs to the section, never to the block.** A block draws itself and does not touch the
margin around it. The section has `padding` (`none`, `sm`, `md`, `lg`) and the blocks inside a column
are separated by one constant gap. The reason is not tidiness: if two blocks each brought a margin of
their own, the distance between them would depend on *which two they are*, and nobody would know
where to change it. `spacer` exists for the declared exception — air between two blocks that belong
together and two that do not — and not to make up for margins that disagree.

**The background belongs to the section too, and there are eight**: `none`, `muted`, `accent`, the
four dark grounds `brand`, `deep`, `dark` and `aurora`, and `image`, which carries a `mediaId` of the
library. A block has no ground of its own, with three exceptions whose identity *is* their ground —
`hero`, `callout`, `testimonial` — and even those use the semantic tokens of the theme and never a
colour written by hand. Two `muted` sections one after the other simply merge, and that is fine:
alternating is the editor's choice, not a rule.

`accent` is the one ground that is a **colour rather than a grey**: `ocean-50` in the light theme,
`ocean-900` in the dark one. It used to be the theme's `--accent`, which is fuselage-250 — a fourth
grey, and in the dark theme the very same value as `muted`, so two swatches in the strip drew one
colour on the screen. Secondary text on it measures 4.8 : 1, so it needs no grey of its own.

⚠️ **A dark ground is a piece of the page in the dark theme.** `brand`, `deep`, `dark` and `aurora`
carry the class `dark` as well as their colour, so every token inside them — foreground, secondary
text, borders — takes its dark-theme value, and whatever a block draws there reads light by
construction. That is what made them safe to add, and it is why there is still **no free colour**: a
colour chosen by hand can promise nothing about the text on it. They are Atmosphere's own tokens
(`atmos-700`, `atmos-800`, `fuselage-900`, `product-aurora-dark`), measured by
`e2e/contrast.spec.ts`; the brand blue needed a lighter secondary grey to reach AA, which
`.on-brand-ground` gives it. `aurora` is the **dark** stop of that family and not the mid one for the
same reason in reverse: on `aurora-mid` secondary text measures 2.3 : 1 and no grey light enough to
fix it would still read as secondary.

The band of a table's `striped` rows is not a free colour either: it is the colour the text already has, at
5 % (`bg-current/5`), so it reads on all eight grounds and in both themes without being measured against each.

**A word of prose may take one of four colours, and no other.** "No free colour" stays: the text of a
field drawn by `MarkdownContent` takes a colour only from the closed set of the formatting bar — `brand`
(blue), `ocean` (light blue), `aurora` (teal) and `danger` (red, for a warning) — written
`:ocean[a word]`; a name outside the set draws plain text. Each is a pair of tones in
`src/styles/index.css`, and a dark ground takes the second by construction, because it carries `dark`.
Each tone is measured at 4.5 : 1 on every ground in both themes by `e2e/contrast.spec.ts`, which is why
the brand's orange is left out (the numbers are under the accent, below). `image` is measured on the
`muted` it stands on before a picture arrives: nothing can promise a colour over a photograph, which is
one more reason a picture is for a quiet section. ⚠️ A colour never carries a meaning alone: the words
have to say it too. **There is no underline**, because on this site an underlined word reads as a link,
and the alignment belongs to the whole block.

**A block's accent is four names, and it colours graphics only.** `hero`, `cardGrid`, `iconGrid` and
`timeline` carry an `accent` property — `brand`, `ocean`, `aurora`, `artifice` — which draws the icon
of an item, the 2px rule above a card and the short bar above a hero; in an `iconGrid` the icon also
stands on a disc of the same colour at 15 %, because a line drawing alone carried too little of the
colour to tell the four apart (issue #363). The default is `brand`, which is
what those blocks already looked like, so no page changes by itself. ⚠️ **Never a word**: the accent and
the colour of a word are two sets, measured for two thresholds. WCAG asks
3 : 1 of a graphic and 4.5 : 1 of text, and the brand's orange does not reach the second: `artifice-low`
is 4.5 : 1 on white but 3.7 : 1 on the `accent` ground, and `artifice-dark` is 3.2 : 1 on white
already. So a hero's overline stays the secondary grey and the colour becomes a bar beside it. Each
family is a light/dark pair (`text-… dark:text-…`), which is what makes an accent work inside a dark
ground without a second decision.

**The interactive block is the one block whose content is somebody's code**, and its rules are
different in kind rather than in degree. The code lives on the block's **envelope** (`source`), never
in `props`, because the server reads it to serve the frame and the server never reads inside `props`.
It runs in a frame served by `/embed/{content}/{version}/{block}` with a policy of its own —
`default-src 'none'`, `sandbox allow-scripts`, an opaque origin — so it can draw and answer clicks
and can do nothing else: no network, no storage, no access to the page around it. It is as tall as
what it holds and has no scroll bar, up to 2000 px, past which it stops growing and scrolls. Whatever
it tries and is refused, and any error it throws, is drawn under it **for the staff only**. The rules an
author follows — what to write, how it should look, how to see it before publishing — are not in this
file: they are served by the hub at `/embed/guidelines`, generated from the very shell that wraps
the code, beside a local preview at `/embed/preview`. If you fork this and change the shell, those
two change with it; that is the point of generating them.

While a page is being composed, every column of a section is drawn with a dashed outline and an
empty one says where a component would go; choosing it sends the next component of the palette
there. None of it exists for a visitor — it is the picking context of `blocks/picking.ts`, which the
public site never mounts.

A picture behind a section is for a quiet section. The text over it keeps the page's own foreground
colour — there is no veil, because a veil is a colour that is not a token — so a wall of prose over a
photograph is not something this hub can make read well, and should not be attempted.

**The width belongs to the section**, and there are four: `narrow`, `default` (the reading column),
`wide`, `full`. `full` is for `hero`, `gallery` and `image`; a section of text as wide as the screen
is a line nobody finishes. **Inside its column, a picture has a width of its own**, a percentage of the
column (`widthPercent`, from 20 to 100, in steps of 5 from the handle on its edge or the slider of its
panel): never wider than the column, which stays inside the section; never narrower than 10 rem; and
the whole column when the column is narrower than 24 rem — a phone, a third of a page — whatever the
percentage says. The renderer's wrapper draws it, as it draws the alignment, for a block whose
registration declares `resizable`; today only the picture. Where a picture narrower than its column
stands is its alignment. A click opens it at full screen, in the core's `Dialog`, named by its
alternative text (`fullscreen`, on by default). A picture saved before this rule (`width: third | half |
full`) is drawn at 33, 50 and 100 %, and the next write of the editor to the block moves it to
`widthPercent`.

**A block's alignment is on its envelope, and only where it means something.** `align` sits beside
`column` and `span`: `left`, `center` or `right`, and absent means left. A block that can be aligned
says so in its registration (`alignable`): today the heading, the text, the callout, the image, the
video, the buttons and the testimonial. A table or a grid of cards already takes the whole column.
One wrapper of the renderer draws it: the text, a piece narrower than its column, a row laid out by
`flex` that marks itself with `data-align-row`, and the bullet of a list next to its words. An
alignable block never declares an `align` of its own among its props (`blocks/align.test.tsx`).
`hero` keeps its own, because it aligns what is inside its ground, not the block in the column.

**A locked section shows its fields, not its structure.** No "add block", no "move", no "drag", no
"delete":
what an editor sees is the list of blocks the template put there, each with its property form, and a
line at the top saying which template fixes it and who may change that (`Content.ManageTemplates`).
A disabled button with no explanation produces support tickets; a sentence saying "this section is
fixed by the *Policy* template" does not.

**The renderer has an editing mode, and it does not exist for a visitor.** Since 9 September 2026 a
page is composed **on the page**: in the editor's preview you click a block and its fields open
beside it. The same component draws both, so the interactivity is a context (`blocks/picking.ts`)
that is `null` everywhere and that the public path never provides — not a flag that is switched off,
a thing that is not there. A block you write needs to do nothing about it; what you must not do is
make the renderer read a global, an environment variable or a route to decide, because then a
visitor's page and the editor's stop being the same page.

⚠️ A block is wrapped, not replaced: the click is caught in the **capture** phase and stopped there,
so a link or a button inside a block selects the block instead of firing. That is why a call to
action in the preview does not carry the editor away with unsaved changes — and why a section is
picked by its own space rather than by its children.

**An unknown block is shown to the staff only.** If the server declares a type this browser has no
component for, or the other way round, a coordinator gets a dashed box naming the `type`, and a
visitor gets nothing at all. A page does not break because a browser is one release behind.

**Every block declares its own `lucide` icon**, and the type insists on it: it is what the editor
shows in the "add a block" list and in the tree.

**The prose of a block is what is translated, and only that reaches the search index.** The
extractor walks the properties and keeps a string only if the walk passed through a `Localized` map
on its way to it; an alignment, a column count, an icon name, a URL — bare strings, all of them — are
left out. It needs to know nothing about any block's schema, which is the constraint the backend is
held to, and it is why "nothing that is not prose is a free string" is now a property of the
mechanism rather than a rule somebody has to remember. It used to be only the rule, and the rule was
broken by a block in the first set: a snippet read "… four simple steps. `left muted` First of
all…".

⚠️ The corollary, and it bites: **a searchable string that is not translated is not indexed.** A
partner's name in `logoWall` and the author of a `testimonial` are written once because they read the
same in every language, and they are the two that pay for it. If a block of yours carries prose that
does not vary by language and has to be findable, make it `localized()` anyway.

An alignment or a tone is still a `z.enum` and a column count still a number — not because the index
would otherwise eat them, but because a select is the right control for a closed set. The shape of a
video is `16x9` and not `16:9`, because a colon is what i18next reads as a namespace separator.

**And prose loses its Markdown on the way in.** A snippet is read by a person, so the asterisks and
tildes come off, a link keeps its text and loses its address, a colour keeps its words and loses its
name, and a heading or a bullet loses its marker. Underscores stay: `snake_case` is a word.

**Markdown is CommonMark, plus two tildes and the colours.** `MarkdownContent` reads `~~struck~~` and
`:ocean[a word]` and nothing else of GFM or of the directives: a table stays the words it was (a table is
the `table` block), and `10:30` is a time. A field it draws is annotated `.meta({ markdown: true })`, and
that puts the formatting bar above its box, so the annotation and the renderer are written together; the
same annotation makes the text prose where the page writes it (below, "A text is written where the page
draws it").
`hero`, `timeline`, `cardGrid` and `iconGrid` draw their text plain, because they are short lines inside a
drawing; a `callout` is prose, and has the bar.

**A block never contains blocks.** `tabs` and `accordion` carry markdown per entry — the same
sanitized `MarkdownContent` as `text` — and the only nesting in the model is the one sections have
(depth three, enforced by the server). A block that contained blocks would be a second tree, with a
second validator, a second editor and a second way of getting the depth wrong. The 10 % of cases
markdown does not cover is a section with a column layout.

**A frame is only ever pointed at a host on the allow list.** `video` and `embed` read
`web/src/blocks/allowlist.ts`, which turns the address of a *page* — the one in the browser bar — into
the address of a player, built from the identifier it recognised. Nothing typed is ever echoed into
the `src`. The list itself is data, `web/src/blocks/embedHosts.json`: each site's hosts, the shapes of
address it recognises and the player each one becomes. Growing the list is adding an entry there, and
the origin of its player to `frame-src` in `config/security.json` (a test fails until both are done);
pointing an `<iframe>` at whatever an editor typed is not something this hub does.

The server reads the same file: a `video` or an `embed` whose address would not be framed — a host
outside the list, an address of one of its sites that names no video, or no address at all — stops
publication (`errors.content.addressNotFramed`), so a visitor never reads the block's warning in its
place. The block's C# half names the field in `FramedAddress`, and its schema marks it
`.meta({ framed: true })`.

### How a block names a file

A file in the media library is referred to by its identifier, and the property that holds it is
called **`mediaId`** — one file, one key, wherever it sits. A block that shows several holds a list
of small objects each with its own `mediaId` (`images: [{ mediaId }]`), rather than a list of bare
numbers: the form generator draws lists of objects, and the key stays the one the server looks for.
The section's own background picture is a `mediaId` too, for the same reason.

The name is a convention rather than a type because the server cannot read a block schema: it stores
`body_json` as an opaque document. What it does know how to do is ask a JSON column whether it
mentions an identifier, **anywhere at any depth**, under that key — and that is what stands between
deleting a file and breaking a page that has already been published. A block that invented a second
name would have its file deleted out from under it. (`mediaIds`, a bare array, is still understood by
the same query and is what an older body may carry.)

Never draw such a property as a number field. `MediaPicker` is what fills it in, and the reason is
plain: a free numeric field produces pages pointing at files that were deleted years ago.

A file a block cannot do without — `.meta({ media: true })` that is not `.optional()` — is declared
again in the block's C# half, `RequiredMedia: ["images[].mediaId"]`, and a page with one left to choose
is not published. It is the one piece of a schema the server is told, because a key that is not there
cannot be found by walking a document, and a test fails when the two halves disagree.

A component builds the address of a file with `useMediaFileUrl()`, never by hand. On a published page
it carries the fingerprint of the file (`/media/{id}/{fingerprint}/file`), which may be cached for a
year and changes when somebody replaces the file on the same row; elsewhere it is the address of the
identifier alone, which is always right and checked again at each read.

### How a block names an address

An address a block leads to is a property called **`href`**, wherever it sits, annotated
`.meta({ address: true })`. The form offers the addresses of the site there, grouped: the pages, news
items and documents online that the writer can read, the screens of the application and the links of
the library. It is an offer and not a rule: an address of somewhere else is written in full. A block
that called it something else would offer nothing, and neither the import of a file nor publication
would check it.

Publication reads every `href` and every link of a piece of Markdown, without a schema. An address
that starts with `/` has to arrive: a screen, a first segment the application or a module answers for,
or a content online. And it has to arrive for the readers of the page: a page for everybody does not
lead to a page for the staff. Where an address of somewhere else leads is not checked, and a draft is free
to point at a page that comes out later.

What an address may look like is checked earlier, on every save: nothing yet, a path that starts with a
single `/`, an anchor (`#…`), or a whole address `http://`, `https://`, `mailto:` or `tel:`. Anything else
— `javascript:`, `//elsewhere`, a relative `about/team` — is refused next to the field
(`errors.url.unsafe`), and publication refuses it too on a page saved before the rule.

### How a block sits on a dashboard

A dashboard (`ContentKind.Dashboard`) is drawn across the whole width it is given, and every block
of it is a **tile** of a grid of twelve columns: a border, and content that scrolls inside the tile
once it is taller than two fifths of the window, so that the tiles of a row stay the same height. The
width is `span` on the block's envelope — 3, 4, 6, 8, 9 or 12 — and a block that names none takes the
share of the row its column had. A block does nothing special to be a tile; it should simply read
well at a quarter of the row, and say something useful when it has nothing to show.

The two personal dashboards, `/me` and `/staff`, are rows like any other (slugs `me` and `staff`,
seeded from the `personal-dashboard` template) and read the same for everybody: what differs is the
answer. A tile that is about **whoever is looking** — "my drafts", "my bookings" — is a Data block
whose provider reads the current user, is declared `AlwaysLive` (a capture of somebody's work would
be somebody else's by the time it is read), and draws an empty state that says what to do next. There
is no registry of dashboard widgets: a module's tile is a block of its manifest, filed in the palette
under Data, "For whoever is looking".

### How a block sits in a side band

A **page** (and only a page) may have two side bands, one on the left (`region: "start"`) and one on the right
(`region: "end"`): sections of the first level, in the order they stand in the body, drawn beside the page (design of
phase 7, §5). What a band is, for whoever builds a block:

- **Data blocks only.** A band holds what the hub computes — the next events, the tours, the figures — never prose,
  pictures or buttons. The server refuses anything else (`errors.body.bandOnlyData`), the palette disables the others
  with the reason, and the import of a file written with Claude refuses them with the same words.
- **20 rem wide, always.** A band's section is stacked, has no rows and no width to choose (`errors.body.bandShape`):
  its blocks get a column of 18 rem once the section's padding is taken. **Every data block must read well at 18 rem**:
  it lays itself out with container queries on the column it stands in (`@view-sm:`, `@view-md:`, or `@min-[…]` at a
  window's threshold), never with `sm:` or `lg:` on the window — at 1700 pixels of window a grid of cards on `lg:`
  draws three columns of 80 pixels in a band. Check a new data block in the gallery at that width.
- **From 1600 pixels of page.** Under that the bands are not drawn at all, and the page is the one it was; on paper
  neither. The threshold is a container query on the page (`--container-view-bands: 100rem` in `styles/index.css`),
  and the public frame grows past its reading column to make room only for a page that has bands (`Shell`,
  `has-[[data-bands]]`). The middle column keeps its widths — `narrow`, `default`, `wide`, `full` — measured on itself,
  and a `full` section goes from one band to the other.
- **Kept in view.** A band is an `<aside>` named for a screen reader ("Column on the left", "Column on the right"),
  sticky, and scrolls by itself when it is taller than the window. In the document it comes after the page, so the page
  is read first.

### How a list block names a collection

`newsList` and `documentList` list one collection of one department. The property is still called
`category` — it was a category before a row could be filed in several, and saved bodies are never
rewritten — and it is annotated `.meta({ collectionOf: 'News' | 'Document' })`, which the properties
panel turns into suggestions from the collections of every department. A module block that lists a
collection follows the same convention, and its provider declares the collection through
`IDataBlockProvider.Collections` so that "where does this document appear?" can answer.

The alternative text is a property of the **block**, and empty means the picture is decoration: it
renders as `alt=""`, which is what makes a screen reader skip it. It is *not* inherited from the
library — the public renderer is handed a published body and nothing else, and a server that filled
it in would have to read inside `props`, which is the one thing it must not do. The library keeps an
`alt` of its own for the library's own screens. Why it is this way rather than inherited:
`docs/internal/decisions/2026-09-06-alt-delle-immagini.md`.

## Icons a block or an entity can choose

`web/src/shared/icons/index.ts` is the allow list an `.meta({ icon: true })` field offers, and the
place an icon `lucide` genuinely lacks would be drawn by hand. It lives in `shared/` rather than in
`blocks/` because the form generator reads it and `blocks/` already imports the generator: the other
way round would close a circle between the two.

Growing the list is adding a line. It is not a decision, because what it draws from — `lucide` — was
decided once and is not up for discussion.

The five marks in `brands.tsx` are the exception the paragraph above promised, and the only one so
far: `lucide` carried brand icons until version 1 and then dropped every one of them, so Discord, X,
Facebook, Instagram and YouTube are drawn here, on lucide's grid, in `currentColor`. They are
simplified marks and not the brands' own artwork — a division that wants the logotypes puts them in
the media library.

⚠️ **Draw an icon through `iconGlyph(name, classes)`, never by calling `iconByName` in a render.** A
component read out of a map while something renders is one React treats as new on every pass: it
remounts what it draws, and `react-hooks/static-components` refuses it outright. `iconGlyph` hands
back an element, built once per set of classes and kept.

## The top of a back office screen is one line

`PageShell` has two densities, and a screen does not choose: the back office's layout wraps every
screen in `CompactPageShells`, the public site does not.

- **In the back office**, the trail and the title are one line — the title *is* the end of the
  trail, so it is written once — with the screen's actions on the same line to the right, sticky
  while the page scrolls. Before 11 September 2026 the same screen spent about 190 pixels on a
  margin, a trail, a very large title and a sentence before its content began.
- `description` is **not drawn** there: it is the same sentence the sidebar already shows under the
  entry that leads to the screen. It stays as the title's tooltip, and the public site still draws
  it under the title.
- `note` is for what is true of **this** page and must stay visible — how many pages were made from
  a template, the rule a form is filled against. It is drawn in both densities. Choosing between the
  two is the one thing this component asks of a caller: a caption the sidebar repeats is a
  `description`, a fact about the row is a `note`.
- A control built deep inside a screen — the content editor's toolbar, which lives on the editor's
  own state — goes up beside the title through `PageActions`, a portal into the frame's slot, rather
  than by turning the screen inside out to pass it up as `actions`.

## Typefaces

IVAO's two typefaces are **Poppins** and **Nunito Sans**, and Atmosphere asks for both
(`--ivao-font-head`, `--ivao-font-sans`) without shipping either. The hub loads them itself, from
`@fontsource`, in `web/src/main.tsx`: self-hosted, so a visitor's browser asks no third party for
anything, and only the weights the hub draws with. Refer to them through Atmosphere's `font-head`
and `font-sans` utilities, never by name. Before 11 September 2026 they were missing, and every
screen fell back to whatever sans-serif the reader's machine had — the kind of fault nobody notices
on the one machine that happens to have the fonts installed.

The bar and the footer follow the pairing of IVAO's own division sites: Poppins for what they say,
Nunito Sans at its heaviest for the division's name and the column headings.

⚠️ **Nothing that sits on the blue bar may force a colour on the menu's drop downs.** The bar forces
its links white, and a drop down's panel is light: the white has to stop at the panel, which is told
apart by the `aria-labelledby` Radix puts on it. `e2e/smoke.spec.ts` measures the contrast of a
drop-down entry, because "visible" to a test runner only means that an element has a box.

## The frame of every page: one bar, and a footer in columns

**The mark of the division comes from configuration, never from this repository.**
`config/division.json` says where it is served from (`logoUrl`) and the frame draws whatever that
points at, in two places: the start of the bar — in place of IVAO’s own lockup, since a division’s
mark *is* the IVAO circle with the division’s badge on it — and beside the name in the footer. Once
per line: a second copy at the end of the bar was the same circle twice, and was taken away. The tab
icon is a separate key (`faviconUrl`) and a separate file, because a mark drawn white for the blue
bar vanishes on a light tab bar. A division that has
no mark leaves the key out and gets a bar and a footer with one thing fewer on them — which is the
state the tests are written against, because it is the state a fork starts in.

It carries **no alternative text**. The name of the division is written beside it in both places, so
a filled-in `alt` would say the same thing twice to whoever cannot see the picture; `alt=""` is what
says decorative instead.

**The bar at the top is one row.** The menu, the search, the language, the theme, the account and
the way into the back office all ride in `Navbar`'s own children slot, which Atmosphere draws at the
far end of the line that carries the logo and the division's name. Two rows was a second band of
chrome above every page for no gain. Anything put there needs forcing white — it sits on a dark
blue — and the primary button variant is that same blue, so a call to action there is `secondary`
or it is invisible.

Three zones, and the middle one grows: the brand on the left, the **menu centred**, the tools on
the right. That is why the bar is composed from `NavbarContainer` and `IVAOLogo` rather than from
`Navbar` — `Navbar` puts its children in a box of their own at the far end of the line, and a box
that cannot grow cannot hold anything in the middle.

And everything in the right hand zone is **one word wide or less**. The language switcher shows the
code (`EN`, `IT`) and carries the full name as its accessible label: spelled out it took more room
than the search, the theme and the account together, on every page of the site, to say something the
reader already knows.

**Where the row does not fit, the bar folds into one button, "Menu".** The bar has two shapes: the
row above, and the brand on the left with a "Menu" button on the right, which opens Atmosphere's
`DropdownMenu`. The menu holds what the row held, in the same order: the bar's entries (an entry with
children is a submenu, as it is in the row), then the search, the language, the theme, "Staff" when
it applies, and signing in or out. The language is a choice of codes, with the full name as its
accessible label, as in the row. The button is as tall as the language switcher, so the bar keeps
its height when it folds.

It folds **when the row does not fit, measured**, never at a fixed width: the width the row needs
depends on the entries the staff write and on the language, so a breakpoint would be wrong for some
division on some day. A `ResizeObserver` watches the row; the bar folds when its content is wider than
its box, keeps the width the row asked for, and unfolds when the bar is that wide again. When what
the row holds changes (the language, the menu, the account) the bar draws the row again and measures
it anew.

It is a `DropdownMenu` and not a `Sheet`, the drawer a phone usually gets, because `SheetContent`
writes its own "Close" for the screen reader: a word that is not a key, the reason `StaffSidebar`
replaced Atmosphere's `Sidebar`. A drawer would be a new component on the closed list.

Do not hand Atmosphere's `toggleTheme` to an event: it takes any argument as the theme to set, so
`onSelect={toggleTheme}` stores the event as the theme. Call it as `() => toggleTheme()`.

**The footer is the footer menu, drawn in columns.** A top level entry of `Scope = Footer` is a
column and its children are its links; nothing in the component decides what is in them. Three
shapes, and all three are states of the menu table:

- an entry with **no address** is a column heading — "Quick links", "Resources" — and it is the one
  entry in the whole hub allowed to lead nowhere. Only at the top of the footer: a child with no
  address is a line nobody can click, and a heading in the bar at the top is an entry that does
  nothing when pressed;
- a column whose links **all carry an icon** is the row of the division's accounts, and it is drawn
  beside the division's own words rather than as one more column of text. This is the one inference
  in the footer, and it is here rather than in a second field on every menu entry because only one
  column in a whole site ever asks the question;
- an entry with **no children** keeps the shape footers had before columns: a plain link in a row of
  its own. A division that upgrades does not lose what it already wrote.

The sentence under the division's name and the legal links are words, not rows: they live in
`locales/`, so a fork changes them where it changes every other sentence.

The columns are **centred**, not pinned to the left edge: a division may write one or four, and a
row that centres what it has looks deliberate at either count where a four column grid holding two
leaves empty tracks.

**The line under the rule carries two sentences and no links**: who the site belongs to with the
release it is running, and what it is part of. It is where the eye stops, so everything else put
there competes with the only two facts that belong there — the legal links of headquarters are a
column above. The year in it comes from the browser: a year written into a language file is wrong
every January, in every language at once.

## The editor of a page, and what it may not do

Rules settled by using the editor rather than by designing it. They are here because they
are the ones a contributor is most likely to break by improving something.

**Three columns, and the middle one is the only one that changes.** Components on the left, the page
in the middle, the properties of whatever is selected on the right. The middle column opens on the
page itself — the same renderer the public gets, clicked to select — and one press swaps it for the
outline, which is the road for anybody without a mouse. The two side columns do not move when it
does: an editor whose panels jump when you change how you are looking at the page is one you have to
re-find your place in every time.

**Only who drags moves them.** Two thin lines between the columns, from `xl` up: real separators, with
their value for a screen reader, moved by the pointer or the arrow keys, and put back by a double click.
The palette stays between 10 and 20 rem, the properties between 16 and 36, and the page never goes under
24: that one is the grid's to keep, with `minmax` tracks, so a narrower window squeezes the side columns
and never the page. The widths are remembered in the browser, a comfort of whoever is looking and not a
fact to keep on the server. The staff sidebar shuts when the editor opens and is as it was when the editor
closes; whoever opens it by hand while writing keeps it open.

**While composing, the page says what it is made of, and a visitor never reads any of it.** Every
section has a thin dashed outline, solid when it is the one picked, and a label with its number among
its siblings, its name and its background ("2 · Rules · pale blue background"; a row says "Row 2.1").
The name is a section's `title`, which only who writes sees. The way to insert is the bar of what is
picked: "+ section above" and "+ section below", "+ row above" and "+ row below" on a row, which needs
no air and works with a finger. Between two sections, when the pointer or the keyboard reaches the
place, "+ section" does the same as a shortcut, and "+ row" for the rows of a section. A place to insert
stands under what the section holds, so a block is picked up to its edge and the place answers only in
the air: where two sections with no padding touch there is none, and that is what the bar is for. A row
inside a row comes from the row's bar. All of it stands
out of the flow, so nothing on the page moves to make room, and all of it reads the composing context
(`blocks/picking.ts`), which the public site does not mount. Rows are
the only subsections there are: for things side by side there are the columns, and for things grouped
the Tabs and the Questions blocks.

**A text is written where the page draws it: the first click picks, the second writes.** On a block not
picked, a click picks it, with the bar of its commands, as it always did: dragging, moving and removing stay
on that first click. On a block already picked, a click on one of its texts puts the cursor there, at the
point clicked; a click on its air leaves it picked and nothing else. A double click on a text is the two
clicks at once and writes straight away; on the air of a block it still opens the panel on its first field.
The placeholder of a block with nothing written in it is the door to its first text. While somebody writes,
the bar of the block's commands gives way to the formatting bar — the same `FormattingBar` the panel's box
has, so a key added is added in both — over the block's corner and out of the flow; a line (a heading, a
callout's title) has no bar, and Enter leaves it. Escape leaves and keeps the block picked; a click
elsewhere leaves and picks what was clicked; Tab does not leave, and in a list it indents. One writes **in
the language on screen only**: a language still empty starts empty, says what the other one has, and offers
to copy it — never the other language's text taken as this one's. All that is written in one stay in the
field is one step of the page's history; inside the field ⌘Z is the field's. The panel stays Markdown with
its signs (design of phase 7, answer 5), and is drawn again after each write from the page. A component
says which of its texts is which property with `Written` (`blocks/written.tsx`), which without the composing
context draws its children and nothing else, and the schema says how it is written: `.meta({ markdown: true })`
is prose, a translated field without `multiline` is a line (`blocks/written.test.tsx` holds the two
together). The writer is ProseMirror, handed over through `Picking.Writer` like the drop slot, so a visitor's
page never downloads it. A data block, a table's cells, a button's label, an image's alternative text and an
interactive block's code are not written in the page.

**There is one place a block is added from.** The palette is the bar on the left, and adding a block
puts it in the section that is selected — the section itself, or the one holding the selected block.
A block the template forbids there is **disabled and still shown**, with the reason on it, rather
than filtered out: the target changes as you click around the page, and a list that changed shape
each time would be one nobody could learn.

**A side band is composed after the page.** The page in the editor is narrower than the 1600 pixels a band needs, so
the bands are drawn under it, each with its label ("Band on the right — shown from 1600 px") and at the band's own width,
so that what does not fit 20 rem shows while composing. They are added from the page's own panel ("+ band on the left",
"+ band on the right"), only on a page; with a band picked the palette offers data blocks only, the panel of its section
has no layout and no width, and a section added next to one of a band is born in that band. The outline shows three
groups, the band on the left, the page and the band on the right, and a section moves and is dragged among the ones of
its own group. The preview in a tab of its own shows the bands for real, at the width of the window.

**A section is reordered by dragging *and* by two arrows, and the arrows are not decoration.**
Dragging is a pointer and nothing else — no keyboard, no screen reader, no touch worth the name — so
the arrows are the whole of that panel for anybody who cannot use a mouse. A row is dragged by a
**handle**, never by the whole row: the row is made of buttons, and making it all draggable turns
every click on "remove" into a race.

**A template never rewrites a page.** The editor may say a section was added, removed, or no longer
fits — and it applies **one** difference at a time, on a click, never all of them. Some differences
have no action at all: a section whose blocks the template no longer allows is *said*, because
aligning it would mean deleting what somebody wrote. A disabled button is the same trap with a
friendlier face.

**A section a page adds for itself carries no `key`.** A key is the handle back to a section of the
template; a page-only section that claims one is reported as "no longer in the template", and the
action offered for that is *remove*. A seed that gets this wrong is an editor offering to delete a
page's own content — which is why `src/features/content/seeds.test.ts` exists.

**The multi-device preview is a `max-width`, not an emulator.** Three widths of the same page,
rendered by the very same component the public site uses. It must not grow a device frame, a user
agent or touch emulation: the value of one renderer is that "what will this look like" cannot
disagree with "what this looks like".

## Times

**Aviation, not the locale's habit.** Twenty four hours everywhere, `Z` for zulu and `LT` for the
reader's own zone — `14:00Z (16:00 LT)`. A briefing at 14:00 is written 14:00, and "2:00 PM" is a
form nobody on the network uses. It is one line in `formatMoment` (`web/src/shared/i18n/useMoment.ts`),
which is the only place in the client that formats an instant, and that is why it is one line: a
component calls `useMoment`, and what is not a component — a list cell, the line under an instant
field — calls `formatMoment` with the language it was handed. A `new Intl.DateTimeFormat` with a
`timeStyle` of its own is how three formatters once wrote "7:00 PM" in English.

**The day in the division's order, not the language's.** `31/10/2026 14:05`: the day, the month and
the year in numbers, in the order `division.json → dateFormat` says (`dd/mm/yyyy` when it says
nothing, or `mm/dd/yyyy`, `yyyy/mm/dd`), whatever language the reader has chosen — an English reader
of an Italian division must not read 03/11 as the eleventh of March. `formatMoment` takes the order
from the bootstrap once, at the root route, so a caller never passes it. Only a date with its month
in words, `dateStyle: 'long'` ("31 October 2026", the date of a news item, the steps of a timeline),
keeps the language's own order: written that way it cannot be misread. The mails write the same
through the server's `HubDates` (`Core/Division/`). A date a program reads — a sitemap, an address —
stays ISO.

**The date goes only where nothing else has said the day.** A square of a calendar grid and the
heading of a day list have already said it; repeating it is noise on the line a reader actually
reads. The agenda keeps it, because it is a flat list running forward and has neither. An entry that
is a whole day keeps its date wherever it is drawn — and takes **no** `Z`, because a day is not an
instant.

Always in UTC, with the time zone of the division next to it — a hub is read by people flying in one
and organising in the other. `DataList` does that for a `col.date`; anywhere else, use `useMoment`
(UTC unless told otherwise) and again with `timeZone: bootstrap.division.timezone`. Never the time
zone of the browser on its own.

## A page names itself

Every page says its title in the browser tab, followed by the division's name — "Calendar — IVAO
Example" — through `PageMetadata` (`shared/seo/`): a row's page with the row's title, a page that is
not a row (a list, the page that is not there) with its sentence of the language files, the same
words as its heading. The division's name comes from the root of the route tree, which also makes it
the tab of every page that names nothing: a tab never says the product's name. A module's own list
page does the same, in one line.

The default works because of where it stands: React 19 puts a `<title>` it mounts before the ones
already in the head, and the root mounts before any page. A default drawn by a page, or below one,
would take the tab from the pages under it.

## Accessibility, briefly

Every input has a `<label>` bound to it; the generator does this for you. An icon that carries no
meaning is `aria-hidden`; an icon-only button gets an `aria-label`. An error message is
`role="alert"`, so it is announced when it appears rather than only seen.

A generated form tells a screen reader that Enter saves only where it does: from a box of one line.
A form whose boxes are all of several lines — where Enter starts a new line — says nothing, and one
with both kinds says which box it means.
