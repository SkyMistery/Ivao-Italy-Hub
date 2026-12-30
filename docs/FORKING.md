# Forking this hub for another division

The code knows nothing about any particular division. There is no ICAO code, no FIR name, no staff
position and no URL hardcoded anywhere: a fork is a matter of configuration and content, not of
editing sources.

> **Status, 17 October 2026: M0, M1, M2, M3 and M4 are on `main`.** Releases are
> tags `v<version>`, each with its package on the GitHub release ([`DELIVERING.md`](DELIVERING.md)).
> M0 is the foundations and the generic backbone: configuration, sign-in, permissions, the CRUD
> engine, the generated back office screens, the module boundary. M1 is the public site around them:
> pages from templates, navigation, news, documents, media, search, the calendar, contacts and
> notifications. M2 is the first module, **the tours** (`flightops`): tours and their legs, the
> pilots' reports against the network's tracker, automatic checks, validation, disputes and awards.
> M3 is the second, **the training** (`training`): a member's request for the next rating, the
> trainers, the dates of the sessions, the reports, and the exams in the calendar. M4 is the third,
> **the events** (`events`): the events, their slots and the pilots' bookings, and the export a gate
> manager reads; the controllers' roster, its publication and the reliability of whoever controls; what
> happens after an event — the checks, the statistics, the reports of support and their awards —; and
> the events people come to in person. Everything below holds for `main`.

## Forking it, start to finish

Ten minutes, and none of it is editing a source file.

**First, take the two copies you are going to fill in.**

```bash
git clone https://github.com/<you>/<your-fork>.git
cd <your-fork>

cp config/division.example.json config/division.json     # versioned: it is behaviour, not a secret
cp config/ivao-oauth.example.json config/ivao-oauth.json # never committed
```

Copy the examples rather than editing the Italian `division.json` that comes with the repository:
the example is the file that explains every field, one comment per key.

**Then fill them in, before the first start.** The application validates both and refuses to come up
if either is incomplete, which is deliberate: an application that cannot behave like your division
should not start and behave like somebody else's.

1. **`config/division.json`.** `code` and `countryId` are yours, `locales` is the languages you
   publish in, `defaultLocale` is the one a reader gets when theirs is not among them, `timezone`
   decides when the nightly jobs run, `dateFormat` (`dd/mm/yyyy` when left out, or `mm/dd/yyyy` or
   `yyyy/mm/dd`) is how every date is written in numbers, on the pages and in the mails, whatever the
   reader's language, `awardDigestTime` (07:00 when left out) is when, in that
   time zone, whoever may assign the awards gets the day's mail about the new signals of the award
   queue, `tagline` and `builtBy` (both optional) are the line in italics under your name in the
   footer and the people the footer credits with a link to their profile, `icaoPrefixes` is validated at start up so a typo is not
   silent, and **`superAdmins` must be your own VIDs** — see the warning further down. Naming an
   optional module you do not have is a warning at every start rather than an error, so you can keep
   the key for a module you have not merged yet.
2. **`config/ivao-oauth.json`.** The OAuth client of your division, from
   <https://api.ivao.aero>. `LoginUrl` and `RedirectUri` must match, character for character, what
   IVAO has registered for that client — locally `http://localhost:5173/auth/login` and
   `http://localhost:5173/auth/callback`. If the file is incomplete the application names the
   missing field without printing a secret.
3. **Your language, if it is neither English nor Italian.** Copy `locales/en/` to
   `locales/<lang>/`, translate the values, and list `<lang>` in `division.json`. `pnpm i18n:check`
   fails if the key sets have drifted. A language listed with no directory yet does not stop
   anything — readers get the default language until you translate it.

**Now start it.**

```bash
docker compose up -d                    # MariaDB and a fake SMTP server, for development
dotnet run --project src/IvaoHub.Web    # validates, migrates, seeds the templates, pulls your airspace
cd web && pnpm install && pnpm dev      # the single page application
```

**And finish from the browser, not from an editor.**

4. **Sign in for the first time**, at <http://localhost:5173>. Your VID becomes a row in `hub_users`,
   your IVAO positions become departments and levels, and if the table held no super administrator
   at all, the VIDs in `superAdmins` become one. That list is read **once**: after that the database
   is the truth and editing the file achieves nothing. `positionGrants` — permissions your division
   gives to a department at some of its levels — is read **grant by grant**: each one is applied once,
   at the first start that finds it, and a grant you delete from the permissions screen does not come
   back. A grant you add to the file later — because a new module expects it — is applied at the next
   start. The example file carries the grants the tours module expects for its base department.
   On a department that is **not the position's own**, a grant gives the permission there and not the
   department: whoever holds the position reaches that department's rows with that permission — in the
   lists that read with it, and row by row — and sees nothing else the department keeps to itself. A
   grant to a single member, written on the permissions screen, also lets them into the department, to
   see what it keeps to itself.
   A grant never gives a **global** permission — who administers the hub is decided by the IVAO staff
   positions — save `Awards.Assign`: who assigns the awards is your division's to choose, and the example
   file gives it to the coordinator and the assistant of the membership department, with no `scope`.
   Like a grant on another department, it takes them into no department.
   A grant can also go to **the team of a FIR** instead of a department: `"firTeam": true` with the
   levels (`Coordinator` is the chief of a FIR, `Assistant` the assistant chief, `Advisor` a FIR
   advisor) and no `department`. It names no FIR — every FIR's team holds it — and it is only taken
   for a permission of an area whose rows say their FIR (the trainings do); anywhere else the start
   skips it with a warning and the permissions screen refuses it.
5. **Translate the seeded templates and pages, or replace them.** `seed/content-templates/*.json`
   and `seed/content-pages/*.json` carry `{ "$t": "seed…" }` rather than sentences, resolved at seed
   time into the languages you listed — so a division that publishes only in Polish gets no English
   text. Each file is applied **once**, remembered by a key in `hub_division_settings`; to change
   what a fresh installation starts with, edit the file before the first start, or edit the page in
   the back office afterwards.

   Your installation therefore comes up with a site rather than with nothing: a home, `/start`,
   `/pilots`, `/atc` and `/about`, published, with filler prose that names no division in
   particular — and one **dashboard per department**, which is the page a department opens its own
   back office on and arranges as it likes.

   The words of the calendar come the same way, from `seed/calendar-kinds/kinds.json`: `event` and
   the four kinds of the events module (`rfe`, `rfo`, `mse`, `online-day`), `training`, `exam`,
   `tour`, `meeting` and `deadline`, each remembered one key at a time. Rename, recolour or retire
   them at `/staff/admin/calendar-kinds`; a word you wrote there before a release seeds the same key
   is left as you wrote it.
   No kind **blocks the hours** until you say so there: an entry of a kind that does takes its hours from
   whoever chooses a date on the free and busy calendar of a form, and the server refuses them.
6. **Write your pages.** `/staff/<department>/content` — new from a template, edit, publish. Nothing
   about a page is in the code.
7. **Put them in the menu.** `/staff/<web department>/menu` is the navigation of your site: a row
   per entry, one level of sub entries, shown to everybody or to members or to staff. Take a row out
   and it leaves the site on the next request — there is nothing to rebuild, because the menu was
   never in the code either.

What you do **not** do at any point: edit a `.cs` or `.tsx` file, add a translations table, write a
screen, or look for the place where the division is hardcoded. There isn't one.

## The three customisation points

1. **`config/division.json`** — behaviour of the division: code, name, languages, default language,
   time zone, whether staff scope follows the FIR, which optional modules are enabled, and the VIDs
   that bootstrap the first super administrators. It is validated before anything touches the
   database: an application that cannot behave like your division refuses to start and says which
   field is wrong, rather than starting and behaving like somebody else's.

   Staff positions need no mapping table of yours either. They are matched as `^{code}-` and read
   with the department codes IVAO itself uses (`HQ`, `SOD`, `FOD`, `AOD`, `TD`, `MD`, `ED`, `PRD`,
   `WD`), so `XX-EC` is the events coordinator of division `XX` the same way `IT-EC` is of `IT`.
   The positions of a FIR team are matched as `^{fir}-` for every FIR of your airspace (`XXXX-CH`,
   `XXXX-ACH`, `XXXX-CHA1`); they belong to no department, and hold only what a grant to the team of
   a FIR gives them.
   The super administrator list is read once, when the database holds none: after that the database
   is the truth and editing the file on the server achieves nothing.

   `firStaffScope` says how far such a grant reaches. With `own`, each chief holds it **on the rows of
   their own FIR** and on nothing else: not another FIR's rows, and not rows with no FIR. With `all` —
   the default — the team holds it on the whole department, like a grant to a position of another
   department: the permission, and not the department. The staff of your departments is never held to a
   FIR, whichever you choose. ⚠️ Before this rule existed, `own` also stopped the department staff on
   every row with a FIR; a division that was already on `own` sees them reach every FIR again. And with
   `all` the team — like whoever held a grant to a position on another department — was let in to see
   what that department keeps to itself; it no longer is, and a division that relied on it gives those
   people a grant by name. A change of `firStaffScope`, or of this rule, reaches each of them at their
   next sign in.
2. **`locales/{lang}/*.json`** — every string a user ever sees. Add a language directory, keep the
   same keys as the others, and list the language in `division.json`. `pnpm i18n:check` fails when
   the sets diverge. There is one set for the whole product: the browser loads it, and so does the
   server for the few messages it writes itself, such as the title of a validation answer. The API
   never sends prose to the front end — a field that failed validation comes back as the key
   `errors.localized.missing`, and the browser resolves it in the language it is drawing.

   A language listed in `division.json` with no directory yet does not stop the application: the
   reader gets the default language until you translate it.
3. **The database** — every page, news item, document and link is content, created through the back
   office, never through a code change.

The airspace of the division (FIRs and airports) is not configuration either: it is synchronised
from the IVAO API into the `ref_` tables, from your `countryId`, nightly and at the first start.
It needs the OAuth client of your division; while you do not have one, the fixtures under
`tests/fixtures/ivao/` stand in during development (`Ivao:UseFixtures=true`, refused outside it).
If the API is unreachable the last snapshot is kept as it is: a snapshot a day old beats a site
that will not come up.

Since the tours module the snapshot is wider than your own country, because a tour flies anywhere:
the airports of the **world** (about 45 000 rows, with their coordinates), the aircraft types, and
the runways of the airports your tours and reports actually touch, fetched one airport at a time.
Whatever means "the airspace of this division" still reads your `countryId`, so nothing else
changes for you.

Since the training module the snapshot also holds IVAO's **ATC positions** of the world — the
positions of the airports and the sectors of the FIRs, about 13 000 rows. Which of them are your
division's is read the same way: the positions of the airports of your `countryId`, and the sectors
of your FIRs.

Since the events module it holds your division's **FRAs** too — the lowest rating IVAO lets connect
to each of your positions, by day and hour or for one date — asked for your `countryId`, and only
the rows of a position: the exceptions your staff give one member stay on IVAO. The roster of an
event proposes nobody below them. A night IVAO does not answer keeps the ones the hub has; a night it
answers with none — your division has lifted them all — clears them, and the message of the run says
which of the two it was.

Who comes **first** on a kind of position when an event's roster is proposed is your division's own
rule, not IVAO's: `preferredAtcRatings` in `division.json`, a map from the kind of position (`DEL`,
`GND`, `TWR`, `APP`, `DEP`, `ATIS`, `CTR`, `FSS`) to the short name of an ATC rating (`AS1` … `CAI`). A
kind you leave out has nobody first, and the hub does not start on a kind or a rating it does not
know. The example file explains it and carries a map to start from.

Three more things are fetched from outside IVAO's API, all optional and each named in one folder of the
core:

- **The weather** (`Core/Weather/`): observations and forecasts for the airports of open tours, and
  for the airports a report touches. No key, no account.
- **The outlines of the flight information regions** (`Core/Airspace/`): a weekly job fills
  `ref_firs` from the VATSpy data project, which is published under **CC BY-SA 4.0**. The file is
  never committed and never served on; what the hub publishes is an answer derived from it, and the
  attribution has to be shown where that answer is shown. If you do not run the job, the table stays
  empty and the feature that uses it degrades to naming airports only, which is a supported state.
  If your fork is commercial, check the licence before switching it on.
- **The stands of your airports** (`Core/Ivao/`): IVAO's API has none, and your division's **sector file
  for Aurora** does — one `.gts` file per airport, with the name and the position of each stand. To point
  the hub at yours, write the address of those files in `division.json`, with `{icao}` where the code of
  the airport goes:

  ```json
  "standData": { "url": "https://example.org/sector/{icao}.gts" }
  ```

  It must be `https` and readable by anybody, without a password; the code goes there in **lower case**, so
  the files are named that way. The start refuses an address it could not read and says what is wrong with
  it; it cannot tell a wrong folder, which answers «there is no file» for every airport, so open the
  address of one airport in a browser first. The hub reads a file when it is asked for an airport and never
  copies it into the repository; a line it cannot use — another airport's code, a position that is not one,
  a name given twice — is left out and said, and is corrected in the sector file. **Look at the licence of
  the sector file before you point the hub at it**, and ask whoever writes it when it declares none.

  Without `standData` — the example file has none — there is no source, nothing is called, and everything
  else works the same: the stands are written by hand, or pasted from a table. The page that uses it is
  `/staff/events/stands` of the events module: whoever holds `EventGates.Edit` there reads the file of one
  airport, sees what would change, and confirms. An update writes the positions and never the sizes and
  the rules the staff wrote; a stand the file no longer has stays, marked.

## Adding a module

A module is not a plugin loaded at run time: it is added to the monorepo and the application is
recompiled. The boundary is drawn as if it were one anyway, so that nothing in the core ever names
a module and the day it has to become a real plugin the perimeter to extract is already there.

Four things, and the first two are where all of the module's own code lives:

1. **`src/IvaoHub.Modules.<Name>/`** — a project that references `IvaoHub.Core` and nothing else.
   One class implementing `IModule` (start from `ModuleBase`, which makes everything optional):

   ```csharp
   public sealed class RosterModule : ModuleBase
   {
       public const string ModuleKey = "roster";

       public override string Key => ModuleKey;

       public override IReadOnlyList<PermissionDescriptor> Permissions =>
           [new("Roster.View", IsGlobal: false), new("Roster.Edit", IsGlobal: false)];

       public override IReadOnlyList<NavItemDescriptor> PublicNavigation =>
           [new NavItemDescriptor("nav.roster", "/roster")];

       public override void ConfigureServices(IServiceCollection services, IConfiguration configuration) =>
           services.AddModuleDbContext<RosterDbContext>(ModuleKey);

       public override IEnumerable<Type> DbContextTypes => [typeof(RosterDbContext)];

       public override void MapEndpoints(IEndpointRouteBuilder endpoints) =>
           endpoints.MapCrud<Controller, ControllerListDto, ControllerDetailDto, ControllerWriteDto>(
               $"/api/{ModuleKey}/controllers",
               options => { /* … */ });
   }
   ```

   Its permissions join the one catalogue and become policies like the core's; its blocks join the
   one block registry — there is no separate registry of dashboard tiles: a tile of a module is a
   Data block that answers for whoever is looking, placed on `/me`, `/staff` or a department's
   dashboard with the editor; its endpoints live under
   `/api/{Key}` and nowhere else. A context of its own derives from `ModuleDbContext` and is
   registered with `AddModuleDbContext<T>`, which gives it its own `__EFMigrationsHistory_<key>` table
   and attaches the save changes interceptor — audit, the department write guard, the projections and
   the global query filter of who reads what are not something a module opts into. There is never a
   foreign key between two contexts, and never a second authorization handler.

   A module whose department changes something from the interface — a limit, a window — declares
   **settings**: a record with its defaults, a FluentValidation validator and the permission that
   manages them, `Settings => ModuleSettingsDescriptor.Create<RosterSettings, RosterSettingsValidator>("Roster.ManageSettings", new())`.
   The core keeps them in `hub_division_settings` (audited), serves them at
   `/api/modules/{key}/settings` behind that permission on the module's base department, and the
   module's own code reads them with `ModuleSettingsStore.GetAsync<RosterSettings>(key)`. A setting
   added in a later release starts at its default on an installation that saved the others long ago.
   Preferences of a member (the order of a queue) are declared the same way, in `Preferences`.

   A module does not belong to a department. A row of it can be **in the care of several**: it
   implements `IOwnedByDepartment` and declares `public int OwnerDepartmentMask { get; set; }`, which
   becomes its column (`DepartmentMask` turns departments into bits). A permission held on any one of
   those departments is held on the row — to read it, change it, find it in a list — and whoever
   creates one has to include a department they hold the permission on. The division can name a
   **base department** every row of the module always has (below).

2. **`web/src/modules/<key>/`** — all of the module's React code, and no other folder holds any of
   it. `index.ts` exports exactly one `ModuleManifest`: its blocks, its routes and the
   i18n namespaces it brings. A route is public by default; `area: 'staff'` hangs it inside the back
   office, behind the staff guard and the `permission` the route names — with `unscoped: true`, held
   without a row scope, for a register a grant on one row does not open; `area: 'member'` puts it behind
   the sign in, with the public frame (a form only a signed in member sends, such as a pilot's report);
   and `validateSearch` gives a list its typed search parameters. Its language files live in `web/src/modules/<key>/locales/{lang}/`;
   `pnpm i18n:sync` copies them into `locales/`, which is the one set the browser, the back end and
   `pnpm i18n:check` all read, and CI fails if the copies are stale.

   A component a module needs for its own screens — the tours' table of legs is the only one so far —
   lives in the module too, and the manifest declares it in `components` with a sample drawn from
   example data. The gallery of the back office (`/staff/admin/ui-kit`) shows it next to the core's,
   which it cannot import. Like a component of the core it is a decision, not a side effect of a
   screen: a test in the gallery writes out the names of all of them.

3. **One line in `src/IvaoHub.Web/Modules.cs`** and **one in `web/src/modules/index.ts`**. Those two
   lists are the only places a module is named. Nothing is scanned: which modules a build has is a
   question you answer by opening a file.

4. **`config/division.json`**, when there is something to say: an optional module
   (`IsOptional => true`) is switched off with `"modules": { "roster": { "enabled": false } }`, and
   `"baseDepartment": "AOD"` makes every row of the module always in the care of that department,
   whoever else collaborates on it. Silence means on and no base department, so a release that adds
   a module works without every division editing its configuration first. A department module is
   not optional and cannot be switched off.

ESLint keeps the boundary drawn on the front end: nothing under `blocks/`, `features/`, `routes/` or
`shared/` may import from `src/modules`, `app/` may read the list of manifests but not a module's own
files, and no module may import from another. On the back end an architecture test reads the project
files and fails if a module references anything but `IvaoHub.Core`.

A module can be closed for changes without a deploy: `PUT /api/admin/modules/{key}/maintenance`,
behind `Modules.Manage` and with a screen at `/staff/admin/modules`. Reads keep working — a
department reorganising its data wants nobody to change anything, not its pages to go blank — and
every other verb under `/api/{key}` answers 503. A job of the module asks `IsInMaintenanceAsync` at
the top of its run for the same reason.

## The tours module

The tours (`flightops`) are the first module and every build has them: a division with no tours simply
publishes none. What a fork decides about them is configuration and data, in five places.

### Who manages them

A module belongs to no department; `division.json` gives it a **base department**
(`"modules": { "flightops": { "baseDepartment": "FOD" } }`), and `positionGrants` gives that department's
positions the module's permissions — the example file carries the set the module expects, from `Tours.View`
to `Tours.ManageSettings`. Change the levels there, not in code. A validator of some tours only is a
grant given to a VID from `/staff/tours/validators`.

### Its settings

The department changes them from `/staff/tours/settings`, and each one starts at a default that assumes
nothing about your division: daily limits, the report and dispute windows, the tolerances of the checks,
how long tracks and closed tours are kept (13 months, 25 for a tour that lasts more than a year). Two of
them name countries, and are worth a look on day one:

- **`northSouthLevelCountries`** — where semicircular levels go north and south instead of east and west.
  Empty: a country in the code would be a country in the code.
- **`routeProcedurePrefixes`** — the ICAO prefixes of the countries whose publications want the SID and the
  STAR written in the route. It starts with `ED` and `LO`, because that is a fact of those countries'
  publications and not of any division; add or remove as your tours fly.

### The base map

The tours module draws the legs of a tour on a map, and the map underneath it is **a file of your
installation, not of this repository**: one PMTiles archive of the world, about 180 MB, which this
server serves itself at `/tiles/basemap.pmtiles`. No tile provider, no API key, no quota, and nobody
outside your host learns who is reading a tour page.

```bash
node tools/basemap.mjs
```

That prints the two commands: get the `pmtiles` extractor (one binary, from the Protomaps releases),
and run `pmtiles extract https://build.protomaps.com/<YYYYMMDD>.pmtiles tiles/basemap.pmtiles
--maxzoom=7`. It reads what it needs out of a 130 GB public build over HTTP and writes about 180 MB.
Then put that file in `tiles/` next to the application — in development it is in the repository and
git ignores it; in production it goes over FTP, next to `media/`, and a deployment never overwrites
it. Protomaps keeps roughly a week of daily builds, so pass a recent date.

**You can also skip it.** Without the archive the maps still draw: the legs, the airports and their
codes, on a plain ground — no error, no empty box, no countries. Upload it when you want the world
underneath.

The data is OpenStreetMap's, under the ODbL, and the maps carry the attribution the licence asks for.

### What it reads from outside

- **The tracker of the network**, through the one IVAO client of the core: a pilot's sessions, every
  revision of their flight plans, and the track. A report is always about a flight the tracker has.
- **The weather and the outlines of the FIRs**, the two optional sources above. Without the outlines,
  the controllers a pilot contacted are proposed by airport only.
- **An archive of ATC sessions**, optional and off by default: `"atcData": { "source": "none" }`. With
  `none` the report says the list is not available and the pilot writes it alone. The one source the
  hub knows today, `vipi`, is a read-only database view of another application of the division
  (`v_share_atc_sessions`, reached with `ConnectionStrings:AtcData` in `secrets/` and a user that can only
  `SELECT` on it). The module never names it: the core does.

### The validator's agent

Some checks need navigation data the hub does not have and may not redistribute — where a fix is, which
airway a route follows. A validator can run them on their own computer with an **agent** that reads a
report with a **personal token** (`/me/tokens`, audience `flightops.agent`) and sends back only the
outcome. Nothing is needed on your server to allow it, and the hub works without one: those checks
then show as "not available" and the validator judges them by eye. If somebody in your division wants
to write one, [`docs/agent-contract.md`](agent-contract.md) is the whole contract, with `curl` examples.

## The training module

The training (`training`) is the second module, and every build has it too: a division that trains
nobody simply receives no requests. It follows a member from a request to a report:

- a member asks for the training of the rating after their own, as a controller or as a pilot — a
  controller on one of the division's positions —, and the hub applies the rules by itself: one
  request at a time on each path, the waiting after the last training, the connection hours, a ban;
- the training department accepts or refuses the request, and assigns a trainer rated at least as
  high as the rating trained;
- the trainer proposes dates, warned of what the calendar already holds on those days; the trainee
  chooses one, and the session enters the one calendar of the hub;
- after the session the trainer reschedules it, marks a no-show, or fills in the evaluation sheet of
  the rating and publishes the report, which the trainee reads without the notes the staff keeps for
  itself; a report can mark the trainee ready for a mock exam, or for the exam;
- the exams go into the calendar too, and every step writes to whoever it concerns.

What a fork decides about it is, again, configuration and data.

### Who manages it

`division.json` gives the module its base department (`"modules": { "training": { "baseDepartment":
"TD" } }`), and the positions of the training department are read like any other: `XX-TC` is its
coordinator, `XX-TAC` the assistant, `XX-TA1` to `XX-TA9` its advisors, and `XX-T01` to `XX-T99` its
trainers, who are members of the department. `positionGrants` in the example file gives them what the
module expects:

| Permission | What it allows | Coordinator, assistant | Advisors | Trainers |
| --- | --- | --- | --- | --- |
| `Training.View` | every training in the back office, the notes of the staff included | ✓ | ✓ | ✓ |
| `Training.Approve` | accept or refuse a request, close a training | ✓ | ✓ | |
| `Training.Assign` | choose the trainer, and change them | ✓ | | |
| `Training.Conduct` | the dates, the session, the report | ✓ | ✓ | ✓ |
| `Training.Edit` | everything, on every training | ✓ | | |
| `Training.ManageSheets` | the evaluation sheets | ✓ | | |
| `Training.ManageExams` | the exams in the calendar | ✓ | ✓ | |
| `Training.Ban` | ban a member from asking for trainings, and lift the ban | ✓ | | |
| `Training.ManageSettings` | the settings below | ✓ | | |

`Training.Conduct` reaches **only the trainings assigned to whoever holds it**; on any other it counts
as `Training.Edit`. So a trainer conducts their own trainings and nobody else's, and assigning or
changing a trainer writes no grant and signs nobody out. Nobody approves, assigns or conducts their
own training, nor bans themselves — the super administrator included. The trainers offered for a
training are the staff of the training — the department and the direction — who have signed in to the
hub at least once, with a rating on its path at least the one trained. Change the levels in the file,
not in code.

The last two grants of the example go to **the team of a FIR**: its chief and its assistant chief see
and assign the trainings on the positions of their own FIR, and nothing else of the training, with the
`firStaffScope: own` the example sets. A division whose FIRs have no such staff leaves the two out.

### Its settings

The department changes them from `/staff/training/settings`, and none of them assumes anything about
your division:

| Setting | Default | What it does |
| --- | --- | --- |
| `minimumHours` | none | the connection hours a request needs, per path and rating |
| `cooldownDays` | 5 | days to wait after a training before the next on the same path, unless the trainer took the waiting away |
| `noShowCooldownDays` | 14 | the same, after a session the trainee did not come to |
| `maxResponseDays` | none | days a trainee has to choose a date before the training closes by itself; none means never |
| `responseReminderDays` | 3 | days without a choice before the trainer's queue shows the training as waiting |
| `conflictPolicy` | `Warn` | a proposed date that conflicts with another calendar entry: warned and confirmed, refused (`Block`), or not checked (`None`) |
| `conflictKinds` | `event` | the kinds of calendar entry a date is checked against |
| `reminderLeadHours` | 24 | how long before a session its reminder leaves |
| `hiddenPositions` | none | the positions of the division your department does not train on |
| `theoryExamUrl` | none | where the theory exam is taken |
| `theoryExamHint` | none | what to do on that site to book the exam, in every language of the division |

**`theoryExamUrl`** is the one to set on day one. The network's API does not say whether a member has
passed the theory exam of a rating, so the hub asks them: before a request is sent, the trainee answers
whether they have. A "no" is recorded as a request the hub refused by itself, and nobody is written to;
a "yes" goes to the department, and whoever approves the request is reminded to check it on the
network. The address is the link beside that question, beside the refusal the trainee reads and beside
that reminder — empty, none of them says where the exam is taken. It must be an absolute `http` or
`https` address.

**`theoryExamHint`** is what the trainee reads under that link: what to do on the site to book the
exam — which page, which button. It is yours to write, like the address, because the site is the
network's and the hub names none of its pages; it is written in every language of the division or in
none, and empty it adds nothing under the link.

### Ratings, positions and hours

None of them is configuration. Which ratings the network has, in which order, which of them have a
practical training and on which kind of position, are the network's rules: they live in the core's
vocabulary of ratings (`Core/Ivao/`), and the module only asks it. A member's ratings and connection
hours come from their IVAO profile, at every sign in. The positions a request offers are the
division's positions of the snapshot above that train the rating, less `hiddenPositions`.

### Pages, blocks and mails

- **The pages**: `/training`, public, with the sessions and the exams to come — rating, position and
  time, and nobody's name or VID until the reader signs in —; `/training/sessions/{id}`, where an entry
  of the calendar points; `/training/request` and `/training/mine` for a member; `/staff/training` and
  the pages under it for the department. The module reserves the first segment of an address,
  `training`: no page of yours can be called that.
- **Four Data blocks**, placed with the editor like any other: `training.upcomingSessions` on a public
  page, `training.myTraining` on `/me`, `training.trainerQueue` and `training.approvalQueue` on
  `/staff` or on the department's dashboard. The hub places none of them for you.
- **The mails**, ten kinds, each of which a member can switch off from their profile: a request
  received, accepted or refused; a trainer assigned; the dates proposed; a date fixed; the reminder
  before a session; a report published; a training closed without one; a ban. They go through the
  core's notifications, like every mail of the hub. The module has two jobs: the reminders, every
  quarter of an hour, and, when `maxResponseDays` is set, the nightly closing of the trainings whose
  trainee chose no date.

### What it keeps

The register stays: requests, states, sessions, sheets, reports and bans are the history of a member's
path, and a department goes back to it years later. Only the dates a trainer proposed go, once a date is
fixed or the training is closed. When the super administrator erases the data of a person, the trainings
they finished stay in the register under a pseudonym and without the texts about them; the ones still
open, and the exams where they are the candidate, are deleted; a ban still in force stays with their
VID until it is over. What they did as staff — the trainings they conducted, their decisions — stays
under the pseudonym, and a training still open that was assigned to them goes back among those to
assign.

### What it does not do

- **Import the history of an earlier training system.** A division that has one starts from an empty
  register.
- **Give the trainers a calendar feed.** The hub has no iCal feed yet.
- **Group trainings, GCAs and flight briefings.**
- **The exam itself**, which is booked, held and graded on the network. The hub puts it in the calendar,
  and keeps only the VIDs of the candidate and of the examiner.

## The events module

The events (`events`) are the third module, and every build has them. Its first part follows an event
from its draft to the evening it is flown:

- the events department writes an event — its kind, its words and its description, its banner, its
  airports with their capacity — and publishes it, at once or from a date; the flight operations write
  its routes; it is in the calendar and in the search while it can be seen, and nowhere once it is over;
- the **public slots** are pasted from a spreadsheet, or loaded from a CSV file, with their rotations;
  the **private slots** are generated from the capacity of each airport, around the public ones;
- from the opening of the bookings, a member books a public slot, or a whole rotation, or a private slot
  with the flight they fly — an arrival with its departure from the same gate —, and withdraws it until
  its off block; the staff take a booking away with a reason;
- a gate manager reads the bookings with a personal token, and every step writes to whoever it concerns;
- **«Duplicate»** copies an event onto a new date as a draft: last year's RFE, with its airports, routes,
  ATC positions with their hours, rules of award, questions and activities and, if you choose, its public
  slots, every time moved by as much — and nothing of its members, nor of its roster.

An event with an **ATC roster** opens its positions — chosen among the positions of your division, each with
its FIR from IVAO's data — and its controllers give their availability from its page, in windows of hours,
until a few days before it; the staff read, on each position, who is available. When the availabilities close,
the hub **proposes the roster** once — every position in shifts, each given to a controller with the reason why:
the preferred rating of your division for its kind of position, the positions they opened most (when you have an
archive of ATC sessions), fewer no-shows, fewer shifts —, and the staff correct it: they add anybody who signed in
once, move and take away shifts, and a shift outside the rules is a warning, never a refusal. Beside it the staff
read **who booked the same positions on IVAO** — the controller of the shift, or somebody else for a training or an
exam —, fresh at every opening, and «not available» when IVAO does not answer. A few days before the event the
roster **is published**, at a date and without a button: each controller is told their shifts, the roster has a
page of its own, and every change after it is told at once; a controller asks to **hand a shift over**, and the
staff decide.

**After the event** the hub checks, against the network, which bookings were flown and which shifts were
controlled, proposes a **no-show** where nobody was on the position, and writes the event's **statistics**. The
staff confirm or excuse a no-show, and two **registers** follow from them: the reliability of each controller,
which weighs on the next rosters and counts for good, and the pilots who book and do not fly, who past a
threshold book fewer slots for a while. A member sends a **report of support** — their flights, or their shifts
— which the hub checks item by item and the membership validates; an accepted report meets the event's **rules of
award** and points the member out to whoever assigns the awards, who decides. A member who asks for it has their
report written by the hub.

An event **in person** — a switch of its own, with a venue — asks its questions to whoever registers (a yes or
no, one choice or several, a number, a text), and the staff read the registrations and the sums of the
answers; its **parallel activities** — a flight simulator, a visit of the tower — have turns of a few minutes
and a few seats each, which a registered member takes from the event's page and gives back until it starts.

What a fork decides about it is, again, configuration and data.

### Who manages it

`division.json` gives the module its base department (`"modules": { "events": { "baseDepartment":
"ED" } }`): every event is in its care, whoever else works on it. The positions of the events department
are read like any other — `XX-EC` its coordinator, `XX-EAC` the assistant, `XX-EA1` to `XX-EA9` its
advisors —, and `positionGrants` in the example file gives them what the module expects:

| Permission | What it allows | Coordinator, assistant | Advisors |
| --- | --- | --- | --- |
| `Events.View` | every event in the back office, drafts and past ones included | ✓ | ✓ |
| `Events.Edit` | create, change, publish, cancel and duplicate an event; its airports and their capacity | ✓ | ✓ |
| `Events.Delete` | delete an event nobody took part in | ✓ | |
| `Events.ManageSettings` | the settings below | ✓ | |
| `EventRoutes.View`, `.Edit` | the routes of an event | ✓ | ✓ |
| `EventBookings.View` | the slots and the bookings, the registrations of an event in person, its activities and their seats, with the members' VIDs; the export a gate manager reads | ✓ | ✓ |
| `EventBookings.Edit` | load and correct the slots, generate the private ones, write the activities, take a booking or a registration away | ✓ | ✓ |
| `EventAtc.View`, `.Edit` | the ATC of an event: its positions, who is available, the roster and the bookings on IVAO beside it, correcting it, handing a shift over, how each shift went; the register of the controllers | ✓ | ✓ |
| `EventReports.View` | the reports of support | ✓ | ✓ |
| `EventGates.View`, `.Edit` | the stands of the airports with their sizes and their rules, and the sizes of the aircraft; the gates given to the flights of an event and the stands closed for it, without who booked. A grant on one event reaches that event's gates and closures, and not the stands, which are the airports' | ✓ | ✓ |

`EventBookings.View` opens the register of the pilots, and `EventAtc.View` the one of the controllers, only when
it is held on the department and not on one event alone. `EventReports.Edit` — validating a report — the
example file gives to the membership, below.

Other departments collaborate on a part of every event, and the example file gives them that part **on
the events department**, at every level — the permission, and not the department, so they never delete
an event nor read the rest of what the department keeps:

| Who | What they hold |
| --- | --- |
| The ATC operations (`AOD`) | `Events.View`, `EventAtc.View`, `EventAtc.Edit` |
| The flight operations (`FOD`) | `Events.View`, `EventRoutes.View`, `EventRoutes.Edit`: they write the routes |
| The membership (`MD`) | `Events.View`, `EventReports.View`, `EventReports.Edit`: they validate the reports of support |
| The team of each FIR (`"firTeam": true`) | `EventAtc.View`, `EventAtc.Edit` on the positions of their own FIR, once the events have ATC positions; `EventGates.View`, `EventGates.Edit` on the stands and on the gates of the airports of their own FIR. IVAO gives some airports no FIR: theirs are the events department's |

Change the levels in the file, not in code; a division whose departments are organised otherwise moves the
rows. A member outside these positions is given a permission by name on the permissions screen.

### Its settings

The department changes them from `/staff/events/settings`, and none of them assumes anything about your
division:

| Setting | Default | What it does |
| --- | --- | --- |
| `kindPresets` | none | the kinds an event chooses from, each with the switches a new event of that kind starts with |
| `bookingGapMinutes` | 10 | the least minutes between two bookings of one pilot in the same event, one way or the other |
| `maxBookingsPerEvent` | 5 | the most bookings any member makes in one event, from 1 to 200: a whole rotation is one, whatever its legs; a private arrival and its linked departure are two |
| `reminderLeadHours` | 24 | how long before the off block of a booking its pilot is reminded of it |
| `pilotRetentionMonths` | 24 | how long after an event the bookings and the reports of support of its pilots are kept, and how far back the register of the pilots counts |
| `inPersonRetentionMonths` | 3 | how long after an event in person its registrations and the seats in its activities are kept; the sums of the answers and the seats taken stay in its statistics |
| `shiftMinutes` | 60 | the length of a shift of an event's roster, when the event does not say its own |
| `minimumAtcRating` | none | the least ATC rating a member gives their availability with, chosen among the core's; none, any member |
| `applicationsCloseDays` | 3 | how many days before an event its controllers' availabilities close |
| `rosterPublishDays` | 2 | how many days before an event its roster is published — never more than the days of the close |
| `maxConsecutiveShifts`, `breakShifts` | 2, 1 | at most so many shifts in a row for a controller, then so many of break (read by the roster) |
| `experienceMonths` | 12 | how far back the positions a controller opened count when the roster is proposed |
| `attendanceMinimumMinutes` | 30 | the minutes a controller must be on the position in a shift to have controlled it |
| `noShowWeight` | 1 | how much a no-show weighs on the next rosters: weight × no-shows ÷ (shifts controlled + no-shows + 2) |
| `unflownThreshold` | 3 | the bookings not flown from which a pilot books with the limits below |
| `restrictedWindowHours`, `restrictedMaxPerWindow`, `restrictedMaxPerEvent` | 2, 1, 2 | the limits: at most so many bookings in each band of so many hours, and in the whole event; an event may say its own |
| `reportDays` | 14 | how many days after an event a member sends, and corrects, a report of support |
| `minimumFlightMinutes` | 10 | the least minutes a session of the network must last for a flight of a report of support to be found: a connection of a few minutes meets no rule of award |

**`kindPresets`** is the one to write on day one. The kinds of an event are words of the calendar — the
seed brings `rfe`, `rfo`, `mse` and `online-day`, which you rename or retire at
`/staff/admin/calendar-kinds` like any other kind —, and the behaviour of an event is in five switches,
not in its kind: public slots, private slots, an ATC roster, the whole division instead of its own
airports, an event in person. A row of `kindPresets` says which switches a kind turns on when the staff
choose it, and the staff can still change them on the event. With no row at all, an event chooses from
every kind of the calendar, with every switch off; once there is one, it chooses from the kinds that have
a row. The repository's own division writes, for instance, an RFE with public slots, an RFO with public
and private slots, an MSE with private slots only, and an online day about the whole division.

### Pages, blocks and mails

- **The pages**: `/events`, public, with the events to come and in progress and the calendar under them;
  `/events/{slug}`, the page of one event, with its slots — free or taken, never by whom —, and, for a
  member, the bookings and the availability as a controller; `/events/{slug}/roster`, the roster once it is
  published, with the names only to a signed in reader; `/events/mine` for a member's own — bookings,
  registrations, ATC shifts with «hand over», availabilities, the reports of support with the switch «report my
  participation automatically», and their own record as a pilot and as a controller; `/staff/events`
  and the pages under it for the department — an event's tabs, its statistics once it is over, the reports to
  validate —, the two registers at `/staff/events/controllers` and `/staff/events/pilots`, and
  `/staff/events/atc` for whoever works on the ATC of the events without the rest of them — the staff of a FIR.
  The module reserves the first segment of an address, `events`, and no event takes the address `mine`.
- **Four Data blocks**, placed with the editor like any other: `events.eventList` on a public page,
  `events.myEvents`, a member's bookings still to fly and ATC shifts still to come, on `/me`;
  `events.atcCoverage`, the rosters of the next days that need somebody, and `events.staffQueue`, what waits
  for the reader — no-shows to decide, shifts still to mark, requests to hand a shift over, reports to validate —,
  on `/staff` or a dashboard of the staff. The hub places none for you.
- **The mails**, each of which a member can switch off from their profile: an event they booked, registered
  to or hold a shift in cancelled, or its times changed; a booking taken away by the staff, or its flight
  corrected; the reminder before a flight; a registration to an event in person received or changed — its
  answers and the turns of the activities —, or taken away; their ATC shifts when the roster is published,
  and a shift added, moved or taken away after it; a request to hand a shift over decided; a report of support
  decided; and, once a day, to whoever validates them, the reports waiting. A signal of award reaches whoever
  assigns the awards by the core's own mail. The module has six jobs: three every quarter of an hour — the one
  that projects an event again when it is seen and when it ends (`events-release`), the reminders
  (`events-reminders`), and the one that proposes the roster at the close and publishes it at its date
  (`events-roster`) —, the checks after an event every hour (`events-after`), all in UTC; the daily digest of
  the reports to validate at 07:15 in the division's time zone (`events-digest`); and once a month, in UTC, the
  retention (`events-retention`).

### What it reads from the network

- **The tracker**, through the core: after an event, which bookings were flown and which shifts were controlled,
  how many flew to the event's airports without booking — a number, never who —, and the items of a report of
  support. When the tracker does not answer, nothing is guessed: the check waits for the next run, and an item says
  it could not be asked.
- **The ATC bookings of the network**, through the core, beside the roster: read when a page asks, never copied,
  at most a week at a time.
- **An archive of ATC sessions**, optional — the same `atcData` as the tours (above) —: the positions a controller
  opened, for the experience when a roster is proposed, and who covered a position a no-show left. With
  `"source": "none"` the roster is proposed without the experience, and its reasons say so.

### The gate manager

The gates of an event are given by a program of your division, outside the hub. It reads the bookings with
a **personal token** that whoever reads the bookings makes at `/me/tokens`, with the audience
`events.bookings`: no shared key, and the token's permissions are those of the person, read again at every
request. [`docs/events-bookings-export.md`](events-bookings-export.md) is the whole contract, with its
versions and `curl` examples. Nothing is needed on your server to allow it, and the hub works without one:
the stands of the public slots are written by the staff, and the private ones have none.

### What it keeps

The events, their airports, routes, slots, rules of award and statistics stay, for the staff. A pilot's bookings
and reports of support stay after the event for `pilotRetentionMonths`, and are then deleted by `events-retention`;
the numbers stay in the event's statistics, and the register of the pilots counts the same months. A controller's
availabilities are deleted once the event is over, their number kept in the statistics. The shifts and how they went
— the register of reliability —, the controllers' reports of support and the requests to hand a shift over stay for
good. Whatever is deleted leaves nothing of the member in the audit log either. When the super administrator erases the data of a person, their bookings of an
event still to end are deleted, and the slots are free again; the ones of an event that ended stay under a
pseudonym, without the flight they wrote for a private slot, the note the staff wrote about it and the
session of the network it was found in. Their availability as a controller is treated the same way: deleted
for an event still to end, kept under the pseudonym and without their note for one that ended; and their shifts
in a roster, deleted for an event still to end, kept for one that ended without the staff's note on how it went and
without the reason of the proposal — so the register counts them the same, under nobody's name; their requests to
hand a shift over the same way, without the notes; their reports of support under the pseudonym, without the
validator's note and without the callsigns and the sessions that tie them to the person on the network. What they did
as staff — an event cancelled, a flight excused, a report validated — stays under the pseudonym.

The registrations to an event in person and the seats in its activities say who comes and with what, so they
are kept for `inPersonRetentionMonths` after the event and then deleted; the numbers stay in the event's
statistics. An erasure deletes them for an event still to end, and for one that ended keeps the registration
under the pseudonym with only the answers the sums count, and the seats under the pseudonym.

### What it does not do

- **The stands of the private slots**, which the gate manager gives; the hub keeps the pair of an arrival
  and its departure, for one gate.
- **Booking a position on IVAO for a controller**: the hub reads the bookings beside the roster, and a
  controller books on IVAO themselves.
- **Assigning an award**: a rule met points the member out, and a person assigns.

## What a division never has to touch

The rules that decide who may read and write what are generic, and none of them names a division:
a row belongs to a department, has a visibility, and is filtered and authorised by one mechanism
each. Adding a permission is a name in a catalogue and a line in a matrix; it is never a new
authorization handler, and never a check written again inside a screen.

## Before it goes live

Two settings are about your server rather than your division, so they live in `secrets/*.json` or in
environment variables, and the application refuses to start in production without them:

- **`AllowedHosts`** — your real host names, `;` separated, without `*`.
- **`ForwardedHeaders:TrustedNetworks`** — the CIDR networks of whatever sits in front of the
  application. Only those senders are believed when they say, through `X-Forwarded-For`, which
  address a request came from; and that address is what the rate limiting on the login counts and
  what the audit log records. Behind Cloudflare, use the ranges Cloudflare publishes; behind a
  reverse proxy on the same machine, `127.0.0.1/32`.

A third file is about your server too, but it ships filled in and enabled: **`config/security.json`**,
the headers every response carries — a content security policy plus `nosniff`, `Referrer-Policy`,
`X-Frame-Options`, `Cross-Origin-Opener-Policy` and a `Permissions-Policy` that turns off camera, microphone,
location, payment and USB for every page and frame. Two reasons to touch it, and only two. If your
division frames a host this repository does not know — you added one to the embed allow list in
`web/src/blocks/allowlist.ts` — add its player origin to `frame-src`, or the block will say "allowed"
and the browser will show an empty box; a Vitest fails when those two disagree. And if a policy turns
out to break something on your installation, `contentSecurityPolicy.enabled: false` switches it off by
editing a file, because production is reached by FTP and there is no shell there. Everything else in
it is measured against this application: `web/e2e/security.spec.ts` walks the screens under the real
policy and fails on a single refusal, which is the test to run if you change a directive.

A last one is optional: **`Discord`**, also in `secrets/*.json`. With it, a member can connect their
Discord account on `/me` and sees their username there; nobody else does. Without it, the section does
not exist and nothing else changes. Create an application in the Discord developer portal, register
`https://<host>/auth/discord/callback` as its redirect, and fill in all three keys or none: a section
filled in halfway stops the application at the start. See `docs/DEPLOYING.md`.

Another is optional too: **`Translator`**, in `secrets/*.json` (`Key` and `Region` of an Azure AI Translator
resource of yours). With it, whoever holds `Content.Translate` — the staff that writes, from their position, and anybody
else with a grant — can press «Translate from …» under a translated field, and the text of that field is sent by the
server to Microsoft Translator and comes back into the field, to be read before saving. The languages are those of
`division.json → locales`, sent as they are written there, so they must be codes Translator knows (`it`, `en`, `pt`,
`zh-Hans`): a code it does not know, such as `pt-BR`, makes every translation answer «not available». Nothing else leaves: no VID, no name of whoever asks, no identifier of the row; but the text
is what the author wrote, names included, so say it on your privacy page if your division uses it. Without the section,
or with only one of its two keys, the button does not exist and nothing else changes. See `docs/DEPLOYING.md`.

One more thing to change before the first start, and it is easy to miss because it is not a secret:
**`superAdmins` in `config/division.json` still holds the VIDs of the division this repository was
written for**. That list is read once, when the database holds no super administrator at all — so
whoever is in it on your very first start becomes the person who can do everything on your hub. Put
your own VIDs there, or empty the list and add yourself later from the database.

## What stays yours

The OAuth client credentials of your division, your database, your uploads and your Data Protection
keys. None of them belong in the repository.

## The licence

[Apache License 2.0](../LICENSE). You may fork this and run it for your division without asking
anybody; keep the copyright notice and the licence, and say which files you changed. What you write
for your own division — your content, your translations, your modules — is yours.

Keep the [`NOTICE`](../NOTICE) file too, and add your own division under the notices already in it
rather than replacing them: that file is the one thing the licence asks you to carry forward
verbatim, and it stays short for exactly that reason.
