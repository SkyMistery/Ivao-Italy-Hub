using IvaoHub.Core.Auth;
using IvaoHub.Core.Auth.Permissions;
using IvaoHub.Core.Content;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Modules;
using IvaoHub.Core.Services;
using IvaoHub.Core.Translation;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace IvaoHub.Web.Endpoints;

/// <summary>
/// The single bootstrap endpoint. Everything the single page application needs in order to draw
/// itself comes from here: nothing about the division, the menus, the modules, the permissions or
/// the registries is ever hardcoded in the client (plan section 16.7).
/// </summary>
internal static class MeEndpoints
{
    /// <summary>
    /// The way into the back office, for whoever has one. It is the last entry the code still
    /// writes: the public menu is a table now, and the home of the site is a row of it like every
    /// other entry (design M1 section 8.1).
    /// </summary>
    private static readonly NavItem Staff = new(Key: "nav.staff", Path: "/staff", Label: null, Icon: null, Children: []);

    public static void MapMeEndpoints(this WebApplication app)
    {
        app.MapGet("/api/me", async (
            ICurrentUser user,
            IOptions<DivisionOptions> division,
            ModuleRegistry modules,
            BlockRegistry blocks,
            PermissionCatalog catalogue,
            TokenAudienceCatalog audiences,
            HubDbContext database,
            BuildInfo build,
            IOptionsMonitor<TranslatorOptions> translator,
            CancellationToken cancellationToken) =>
        {
            var options = division.Value;

            var moduleStates = new List<BootstrapModule>(modules.All.Count);
            foreach (var module in modules.All)
            {
                var enabled = modules.EnabledKeys.Contains(module.Key);

                moduleStates.Add(new BootstrapModule(
                    module.Key,
                    enabled,
                    enabled && await modules.IsInMaintenanceAsync(module.Key, cancellationToken)));
            }

            // Typed rather than IResult so that the shape reaches the OpenAPI document, and from
            // there the generated client: the payload of the bootstrap is written once.
            return TypedResults.Ok(new BootstrapResponse(
                User: user.IsAuthenticated
                    ? new BootstrapUser(
                        user.Vid,
                        user.FirstName,
                        user.LastName,
                        user.Positions,
                        user.IsStaff,
                        user.IsSuperadmin,
                        user.HasAllDepartments,
                        user.Locale,
                        [.. user.Departments.Select(department => department.ToString())],
                        [.. user.Firs],
                        audiences.AvailableTo(user))
                    : null,
                Permissions: [.. user.Permissions.Select(permission =>
                    new BootstrapPermission(
                        permission.Name,
                        permission.Department?.ToString(),
                        permission.ResourceScope,
                        permission.Fir,
                        permission.FromOutside))],
                Division: new BootstrapDivision(
                    options.Code,
                    options.Name,
                    options.Locales,
                    options.DefaultLocale,
                    options.Timezone,
                    options.DateFormat,
                    options.LogoUrl,
                    options.FaviconUrl,
                    options.FirStaffScope.ToString().ToLowerInvariant(),
                    SiteOwnership.Department.ToString(),
                    options.ContentApproval,
                    options.Tagline,
                    [.. options.BuiltBy.Select(builder => new BootstrapBuilder(builder.Name, builder.Vid, IvaoMemberProfile.Url(builder.Vid)))]),
                Modules: moduleStates,
                Navigation: new BootstrapNavigation(
                    Public: await MenuAsync(database, MenuScope.Public, modules.PublicNavigation, user, cancellationToken),
                    Footer: await MenuAsync(database, MenuScope.Footer, [], user, cancellationToken),
                    // Each module's entries say which module they are, so that the back office draws a
                    // section per module rather than one pile (M2, note
                    // 2026-09-13-moduli-non-subordinati-ai-dipartimenti §3.1).
                    Staff: user.IsStaff || user.IsSuperadmin
                        ? [Staff, .. modules.Enabled.SelectMany(module =>
                            Visible(module.StaffNavigation, user).Select(entry => entry with { Module = module.Key }))]
                        : []),
                // What the server knows how to talk about. The client checks it has a component for
                // each one and warns the staff in the ui-kit when it does not: a page built on a
                // block this browser cannot draw is better said out loud than drawn as a gap.
                Registries: new BootstrapRegistries(
                    [.. blocks.All.Select(block => new BootstrapBlock(
                        block.Type,
                        block.Version,
                        block.Kind,
                        block.AlwaysLive,
                        block.Audience))],
                    [.. catalogue.All.Select(permission =>
                        new BootstrapPermissionName(
                            permission.Name,
                            permission.IsGlobal,
                            permission.IsGlobal && permission.GrantableAlthoughGlobal))],
                    // The pages of the site written in code, the core's and the enabled modules' (design 13 §3.1): declared
                    // once on the server, so the browser has no copy of its own to keep agreeing with.
                    [.. SiteDestinations.Of(modules).Select(screen =>
                        new BootstrapScreen(screen.Path, screen.TitleKey, screen.Visibility))]),
                // The one vocabulary the division decides centrally, and the only one so far. It
                // travels with the bootstrap because a chip on a public calendar needs the word and
                // the colour, and a visitor may not read `/api/calendar-kinds` — which is behind
                // `Calendar.View`, like every other back office resource.
                CalendarKinds: [.. await database.CalendarKinds
                    .AsNoTracking()
                    .Where(kind => kind.IsActive)
                    .OrderBy(kind => kind.Sort)
                    .ThenBy(kind => kind.Key)
                    .Select(kind => new BootstrapCalendarKind(kind.Key, kind.Label, kind.Colour, kind.Blocks))
                    .ToListAsync(cancellationToken)],
                // Whether this installation has a translation service (design 14-design-fase-7 §4.2): without a key the browser draws
                // no «Translate» button. Who may press it is Content.Translate, in the permissions above.
                Translation: translator.CurrentValue.IsConfigured,
                Version: build.Version,
                Commit: build.ShortCommit));
        });
    }

    /// <summary>
    /// One menu of the site: the entries the staff wrote, then the ones the modules registered.
    /// <para>Two kinds of entry meet here and they stay two kinds. An editorial row carries its
    /// <b>text</b>, already translated, because the person who typed it cannot be asked to invent a
    /// translation key; a module row carries a <b>key</b>, because a module cannot know which
    /// language this browser is reading. They are two fields and never one string that is sometimes
    /// a key (design M1 section 8.1).</para>
    /// <para>Which rows come back is not decided here: the global query filter has already dropped
    /// the ones this reader may not see, which is how an entry pointing at a members' page stays
    /// off a visitor's screen without a line of its own.</para>
    /// <para>Depth is one. A row naming a parent hangs under it; a row naming a parent that is not
    /// in this scope has nowhere to hang and is left at the top rather than dropped, because a menu
    /// entry disappearing without a trace is the worse of the two failures.</para>
    /// </summary>
    private static async Task<IReadOnlyList<NavItem>> MenuAsync(
        HubDbContext database,
        MenuScope scope,
        IEnumerable<NavItemDescriptor> fromModules,
        ICurrentUser user,
        CancellationToken cancellationToken)
    {
        var rows = await database.MenuItems
            .AsNoTracking()
            .Where(item => item.Scope == scope && item.IsActive)
            .OrderBy(item => item.Sort)
            .ThenBy(item => item.Id)
            .ToListAsync(cancellationToken);

        var present = rows.Select(row => row.Id).ToHashSet();

        var children = rows
            .Where(row => row.ParentId is { } parent && present.Contains(parent))
            .GroupBy(row => row.ParentId!.Value)
            .ToDictionary(group => group.Key, group => (IReadOnlyList<MenuItem>)[.. group]);

        var editorial = rows
            .Where(row => row.ParentId is not { } parent || !present.Contains(parent))
            .Select(row => Editorial(row, children.GetValueOrDefault(row.Id, [])))
            .ToList();

        // A module entry whose address the staff has already put in the menu would appear twice,
        // and the editorial one wins: it is the one somebody chose the wording and the place of.
        var taken = editorial.Select(entry => entry.Path).ToHashSet(StringComparer.OrdinalIgnoreCase);

        return [.. editorial, .. Visible(fromModules, user).Where(entry => !taken.Contains(entry.Path))];
    }

    private static NavItem Editorial(MenuItem row, IReadOnlyList<MenuItem> children) => new(
        Key: null,
        Path: row.Path,
        Label: row.Label,
        Icon: row.Icon,
        Children: [.. children.Select(child => Editorial(child, []))]);

    /// <summary>
    /// The entries this person may actually follow. A menu entry that leads to a 403 is a menu
    /// entry that teaches people to ignore the menu, so the permission a module declares on one is
    /// checked here rather than left to the screen behind it.
    /// <para>Held anywhere, as a list asks before a row is in hand; or held without a resource scope, for an entry that says so
    /// (M4, E10u): a register a grant on one row does not open.</para>
    /// </summary>
    private static IEnumerable<NavItem> Visible(IEnumerable<NavItemDescriptor> entries, ICurrentUser user) =>
        entries
            .Where(entry => entry.Permission is null
                || (entry.Unscoped ? user.HasUnscoped(entry.Permission) : user.HasAny(entry.Permission)))
            .Select(entry => new NavItem(entry.Key, entry.Path, Label: null, Icon: null, Children: []));
}

/// <summary>
/// The bootstrap payload. Menu entries are translation keys, never text: the server does not know
/// which language the browser is showing.
/// </summary>
internal sealed record BootstrapResponse(
    BootstrapUser? User,
    IReadOnlyList<BootstrapPermission> Permissions,
    BootstrapDivision Division,
    IReadOnlyList<BootstrapModule> Modules,
    BootstrapNavigation Navigation,
    BootstrapRegistries Registries,
    IReadOnlyList<BootstrapCalendarKind> CalendarKinds,
    // Whether the installation offers translation on request: a key of the service in secrets/ (design 14-design-fase-7 §4.2).
    bool Translation,
    // The stamp the footer of every page shows, "0.2.0 · 51f946b": the number of this build (three
    // numbers, Directory.Build.props) and seven characters of its commit, null for a build made outside
    // a git checkout. From the server's stamp and not baked into the client: the server is the one
    // that knows which code is running (note 2026-09-27-la-versione-del-sito).
    string Version,
    string? Commit);

/// <summary>
/// One word of the division's calendar vocabulary, as everybody who draws a chip needs it: the key
/// an entry carries, what to call it in each language, and the colour somebody chose for it.
/// <para>It is here rather than behind its own public endpoint because the client needs it before
/// it draws anything with a calendar in it, and "everything the SPA needs in order to draw itself"
/// is the whole job of this endpoint (plan §16.7). The back office reads the full rows — sort
/// order, retired words, who changed them — from `/api/calendar-kinds`.</para>
/// </summary>
internal sealed record BootstrapCalendarKind(
    string Key,
    IReadOnlyDictionary<string, string> Label,
    string Colour,
    // Whether its entries take their hours from the date picker (note 2026-11-18-il-calendario-libero-e-occupato): the legend
    // says it next to the colour.
    bool Blocks);

internal sealed record BootstrapUser(
    int Vid,
    string FirstName,
    string LastName,
    IReadOnlyList<string> Positions,
    bool IsStaff,
    bool IsSuperadmin,
    // The director, the web team and a super administrator reach every department, so the staff
    // sidebar has to list all of them rather than the ones the positions name. It is stated here
    // because the client must not guess it from the shape of the permission list, for the same
    // reason the server does not (design M0 section 3.3).
    bool HasAllDepartments,
    string Locale,
    IReadOnlyList<string> Departments,
    IReadOnlyList<string> Firs,
    // What this member may create a personal token for (M2, T19a): the audiences whose permission they hold. Empty for
    // almost everybody, and then /me/tokens is not offered.
    IReadOnlyList<string> TokenAudiences);

/// <summary>A department of null means the permission is held on every department.</summary>
/// <param name="Name">The permission, as the catalogue names it.</param>
/// <param name="Department">The department it is held on; absent means every one of them.</param>
/// <param name="ResourceScope">
/// Set when the permission is held on one row only, so that the screen can offer the action there
/// and nowhere else — "Take" on the tours a validator is enabled on (M2, T3).
/// </param>
/// <param name="Fir">
/// Set when the permission is held on the rows of one FIR only, by the team of that FIR (M3, A11a): the screen offers it on
/// those rows and no other, as the single handler answers (issue #319, item 7).
/// </param>
/// <param name="FromOutside">
/// True when it is held from outside its department — a grant to a position of another department, a FIR team's under
/// <c>firStaffScope: all</c>, a grantable global permission (plan 1.28): the permission on that department's rows, and not the
/// department; the cookie says it the same way.
/// </param>
internal sealed record BootstrapPermission(string Name, string? Department, string? ResourceScope, string? Fir, bool FromOutside);

/// <summary>
/// <paramref name="SiteDepartment"/> is the department the site itself belongs to: its menu, its
/// system templates and the pages the installation was born with. The client needs it in order to
/// know where the menu screen lives, and it arrives here rather than being written into the client,
/// which is the whole rule of this endpoint (CLAUDE.md §2).
/// </summary>
internal sealed record BootstrapDivision(
    string Code,
    IReadOnlyDictionary<string, string> Name,
    IReadOnlyList<string> Locales,
    string DefaultLocale,
    string Timezone,
    // How a date is written in numbers (note 2026-10-31-il-formato-della-data): `formatMoment` reads it, the mails write the same.
    string DateFormat,
    string? LogoUrl,
    string? FaviconUrl,
    string FirStaffScope,
    string SiteDepartment,
    // The kinds a department marks ready and somebody with Content.Approve publishes (G19): the
    // editor offers "mark ready" instead of "publish" for these, and the server decides anyway.
    IReadOnlyList<string> ContentApproval,
    // The footer's line under the name and its "Built by" (note 2026-10-17-il-motto-e-chi-ha-costruito-il-sito): both empty
    // for a division that writes neither, and then the footer draws neither.
    IReadOnlyDictionary<string, string> Tagline,
    IReadOnlyList<BootstrapBuilder> BuiltBy);

/// <summary>
/// One person the footer credits. <paramref name="ProfileUrl"/> is built by the core's IVAO half, so the client links to it
/// without knowing whose network it is.
/// </summary>
internal sealed record BootstrapBuilder(string Name, int Vid, string ProfileUrl);

/// <summary>
/// One module of this build. <paramref name="Enabled"/> is false for an optional module the
/// division switched off: it is compiled in and silent, and saying so is what lets the
/// administration screen show it as something that can be switched back on.
/// </summary>
internal sealed record BootstrapModule(string Key, bool Enabled, bool Maintenance);

internal sealed record BootstrapNavigation(
    IReadOnlyList<NavItem> Public,
    IReadOnlyList<NavItem> Footer,
    IReadOnlyList<NavItem> Staff);

/// <summary>
/// One entry of a menu. Exactly one of the two names is set: <paramref name="Key"/> is a
/// translation key such as <c>nav.staff</c>, which is what a module registers because it cannot
/// know the language of the browser; <paramref name="Label"/> is the text itself in every language
/// of the division, which is what an editorial row carries because the person who wrote it typed
/// words and not a key.
/// </summary>
/// <param name="Key">Translation key of a module's entry, null for an editorial one.</param>
/// <param name="Path">Where the entry leads: a path of this site, or an address of somewhere else.</param>
/// <param name="Label">The text of an editorial entry, null for a module's one.</param>
/// <param name="Icon">Name of an icon from the client's allow list, or null for an entry drawn as
/// words. The server carries the name and never resolves it.</param>
/// <param name="Children">Sub entries, one level deep and never more.</param>
/// <param name="Module">The module a staff entry belongs to, which is the section it is drawn in;
/// null for an entry of the core or of the editorial menu.</param>
internal sealed record NavItem(
    string? Key,
    string Path,
    Localized<string>? Label,
    string? Icon,
    IReadOnlyList<NavItem> Children,
    string? Module = null);

internal sealed record BootstrapRegistries(
    IReadOnlyList<BootstrapBlock> Blocks,
    IReadOnlyList<BootstrapPermissionName> Permissions,
    IReadOnlyList<BootstrapScreen> Screens);

/// <summary>
/// One page of the site written in code (<see cref="SiteScreen"/>): where it is, the key of its name and who it is for. The
/// browser shows these in the tree of the site and offers them wherever an address of the site is chosen (design 13 §3.1).
/// <para>Not sensitive: the list is in the source of every fork, minus the modules this division switched off.</para>
/// </summary>
internal sealed record BootstrapScreen(string Path, string TitleKey, Visibility Visibility);

/// <summary>
/// One permission of the catalogue: core plus whatever the installed modules declare. It is here so
/// that the screen which hands a permission out can offer the ones that exist rather than a text
/// box — the set is not knowable at compile time, because it depends on which modules were built in.
/// <para>Not sensitive: the catalogue is in the source of every fork. What is sensitive is who
/// holds what, and that is <c>Permissions</c> above, which only ever describes the caller.</para>
/// </summary>
/// <param name="Name">The permission, as the catalogue names it.</param>
/// <param name="IsGlobal">True when it has no department to be scoped to.</param>
/// <param name="GrantableAlthoughGlobal">
/// True for a global permission a grant may still confer — who assigns the awards (M4, E10f). The screen offers a permission
/// of a department, or a global one that says this; a permission of a department says false, because a grant confers it anyway.
/// </param>
internal sealed record BootstrapPermissionName(string Name, bool IsGlobal, bool GrantableAlthoughGlobal);

/// <summary>
/// One block, as the server declares it. What it looks like and what its properties mean live in
/// TypeScript and nowhere else (CLAUDE.md section 2); this is the envelope side of it.
/// <para><paramref name="Audience"/> is the widest page the block makes sense on, which the palette greys it out beyond
/// (note 2026-10-28-il-pubblico-di-un-blocco).</para>
/// </summary>
internal sealed record BootstrapBlock(string Type, int Version, BlockKind Kind, bool AlwaysLive, Visibility Audience);

