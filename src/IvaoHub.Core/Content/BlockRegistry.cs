using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;

namespace IvaoHub.Core.Content;

/// <summary>
/// What a block is made of. A <see cref="Content"/> block draws what an editor typed into it; a
/// <see cref="Data"/> block draws what the hub knows, asked of a provider (design M0 section 5.4).
/// </summary>
public enum BlockKind
{
    Content,
    Data,
}

/// <summary>
/// What the backend knows about a block, which is everything except what the block looks like and
/// what its properties mean. The schema lives in TypeScript and nowhere else: the server checks the
/// envelope, publishes the registry so the client can tell it has a component for every type, and
/// hands <c>props</c> to a provider without reading them (CLAUDE.md section 2).
/// </summary>
public interface IBlockDescriptor
{
    /// <summary>The type as it appears in a body, for example <c>text</c> or <c>events.upcoming</c>.</summary>
    string Type { get; }

    int Version { get; }

    BlockKind Kind { get; }

    /// <summary>
    /// True for a block that is meaningless captured — who is online, right now. Publication never
    /// freezes one and the editor does not offer the choice.
    /// </summary>
    bool AlwaysLive { get; }

    /// <summary>
    /// How long a shared cache in front of the hub (Cloudflare) may keep the <b>anonymous</b> answer of
    /// <c>/api/blocks/data/{type}</c>; null, the default, keeps the rule of every <c>/api</c> answer: <c>no-store</c>.
    /// Only for a block whose answer is the same for every anonymous reader and changes on a clock of its own — who is
    /// online, read once a minute —, so that open tabs stop waking the hub (issue #397, note
    /// 2026-10-26-la-foto-della-rete-oltre-il-processo). A signed-in reader's answer is never shared.
    /// </summary>
    TimeSpan? SharedFor { get; }

    /// <summary>
    /// Which <see cref="IDataBlockProvider"/> answers for it. Null for a content block; for a data
    /// block it defaults to the type, and exists so that two blocks can share one provider.
    /// </summary>
    string? ProviderKey { get; }

    /// <summary>
    /// The widest page the block makes sense on: <see cref="Visibility.Public"/>, the default, for any page, and
    /// <see cref="Visibility.Staff"/> for a queue of the staff. The blocks that speak to whoever is signed in (the
    /// greeting, my tours) stay public: each says something of its own to a visitor, and a public home that greets its
    /// members has to keep saving (Carmine, 28 October 2026). A page more open than this is refused on save
    /// (<c>errors.body.blockAudience</c>), and <c>/api/me</c> publishes it so the palette can grey the block out with the
    /// reason instead of offering it (issue #362, note 2026-10-28-il-pubblico-di-un-blocco).
    /// <para>⚠️ A fact of the type, like <see cref="AlwaysLive"/>, declared once here and read by both sides; never a
    /// second flag in TypeScript. It is about the <b>page</b>, not the reader: who may read a queue is still the one
    /// handler's answer inside its provider.</para>
    /// </summary>
    Visibility Audience { get; }

    /// <summary>
    /// The files the block cannot do without, as paths inside <c>props</c>: <c>mediaId</c>, or <c>images[].mediaId</c> for
    /// each entry of a list. One left to choose stops publication (Carmine, 5 and 7 November 2026, note
    /// 2026-11-07-la-foto-rimasta-da-scegliere): in a saved body it is a key that is not there, which no walk of the
    /// document can tell from a <c>hero</c> that simply has no picture.
    /// <para>⚠️ <b>A declared exception</b> to "the back end never replicates the schemas in C#" (CLAUDE.md section 2):
    /// this one fact and this one purpose, not a way of copying other pieces of a schema. The other half is the schema's
    /// own <c>.optional()</c>, and <c>web/src/app/blockRequiredMedia.test.ts</c> fails when the two disagree, a new block
    /// that forgets this field included.</para>
    /// </summary>
    IReadOnlyList<string> RequiredMedia { get; }

    /// <summary>
    /// The one field of <c>props</c> that holds an address the block frames, for <c>video</c> and <c>embed</c>: <c>url</c>.
    /// An address the browser would not frame (<see cref="FramedAddresses"/>), or none, stops publication (Carmine,
    /// 18 November 2026, "one JSON", issue #524, note 2026-11-18-l-indirizzo-che-l-hub-non-incorpora): on the public
    /// page the visitor would read the editor's warning in place of the block.
    /// <para>⚠️ <b>The second declared exception</b> to "the back end never replicates the schemas in C#" (CLAUDE.md
    /// section 2), next to <see cref="RequiredMedia"/>: this one field and this one purpose. The other half is the schema's
    /// <c>.meta({ framed: true })</c>, and <c>web/src/app/blockFramedAddress.test.ts</c> fails when the two disagree.</para>
    /// </summary>
    string? FramedAddress { get; }
}

/// <inheritdoc cref="IBlockDescriptor"/>
public sealed record BlockDescriptor(
    string Type,
    int Version,
    BlockKind Kind,
    bool AlwaysLive = false,
    string? ProviderKey = null,
    TimeSpan? SharedFor = null,
    Visibility Audience = Visibility.Public,
    IReadOnlyList<string>? RequiredMedia = null,
    string? FramedAddress = null) : IBlockDescriptor
{
    IReadOnlyList<string> IBlockDescriptor.RequiredMedia => RequiredMedia ?? [];
}

/// <summary>
/// Every block the installation knows: the ones of the core plus the ones the modules declare. It
/// is composed from the container, so a module adds a descriptor and nothing else has to be told.
/// <para>Two things read it: <c>ValidateEnvelope</c>, which refuses a body naming a type nobody
/// registered, and <c>/api/me</c>, which publishes it so the client can warn the staff about a
/// block the server knows and the browser cannot draw.</para>
/// </summary>
public sealed class BlockRegistry
{
    private readonly Dictionary<string, IBlockDescriptor> _byType;

    public BlockRegistry(IEnumerable<IBlockDescriptor> descriptors)
    {
        ArgumentNullException.ThrowIfNull(descriptors);

        _byType = new Dictionary<string, IBlockDescriptor>(StringComparer.Ordinal);

        foreach (var descriptor in descriptors)
        {
            if (!_byType.TryAdd(descriptor.Type, descriptor))
            {
                // Two blocks answering to one name is a bug that only ever shows up as the wrong
                // thing drawn on a page, which is the kind that takes a day to find.
                throw new InvalidOperationException(
                    $"The block type '{descriptor.Type}' is registered twice.");
            }
        }

        All = [.. _byType.Values.OrderBy(descriptor => descriptor.Type, StringComparer.Ordinal)];
        Types = [.. All.Select(descriptor => descriptor.Type)];
        DataTypes = [.. All.Where(descriptor => descriptor.Kind == BlockKind.Data).Select(descriptor => descriptor.Type)];
    }

    /// <summary>Every descriptor, in a stable order so the bootstrap payload does not churn.</summary>
    public IReadOnlyList<IBlockDescriptor> All { get; }

    /// <summary>The type names, as the envelope validator wants them.</summary>
    public IReadOnlyCollection<string> Types { get; }

    /// <summary>
    /// The types of the data blocks, the only ones a side band holds (design 14 §5.3): read off each block's
    /// <see cref="IBlockDescriptor.Kind"/>, so the envelope validator never looks inside <c>props</c> to tell.
    /// </summary>
    public IReadOnlyCollection<string> DataTypes { get; }

    public IBlockDescriptor? Find(string? type) =>
        type is not null && _byType.TryGetValue(type, out var descriptor) ? descriptor : null;
}

/// <summary>
/// The blocks of the core. M0 declared the five that prove the mechanism; M1 adds the set a public
/// site is actually written with (design M1 section 1.2). Modules bring their own.
/// <para>Every name here also exists in <c>web/src/blocks/core.ts</c>, and the two halves say
/// different things about the same block: this one is the type and its kind, which is all the server
/// is allowed to know, and the other is the schema, the component and the icon, which live only in
/// TypeScript (plan section 16.5). What keeps them from drifting is
/// <c>web/src/features/admin/registryDiff.ts</c>, drawn at the top of the ui-kit, and the fact that
/// a body holding a type this list has not got is refused on save.</para>
/// </summary>
public static class CoreBlocks
{
    public const string Heading = "heading";
    public const string Text = "text";
    public const string Callout = "callout";
    public const string Cta = "cta";
    public const string LinkList = "linkList";

    public const string Hero = "hero";
    public const string Image = "image";
    public const string Video = "video";
    public const string Embed = "embed";

    /// <summary>
    /// An animation or a small interactive drawing, written by somebody and run in a frame that can
    /// do nothing (12 September 2026, <c>decisions/2026-09-12-il-blocco-interattivo.md</c>). The one
    /// block whose <c>source</c> the server reads — off the envelope, never out of <c>props</c> —
    /// because <see cref="EmbedEndpoints"/> serves it into that frame.
    /// </summary>
    public const string Interactive = "interactive";
    public const string Timeline = "timeline";
    public const string Table = "table";

    /// <summary>The two tables of an operational document (G14): frequencies, and coordination.</summary>
    public const string FrequencyTable = "frequencyTable";
    public const string Coordination = "coordination";
    public const string CardGrid = "cardGrid";
    public const string IconGrid = "iconGrid";
    public const string Gallery = "gallery";
    public const string LogoGrid = "logoGrid";
    public const string Tabs = "tabs";
    public const string Accordion = "accordion";
    public const string Testimonial = "testimonial";
    public const string ButtonGroup = "buttonGroup";
    public const string Spacer = "spacer";
    public const string Divider = "divider";

    public const string Stats = "stats";
    public const string NetworkStats = "networkStats";
    public const string Calendar = "calendar";
    public const string NewsList = "newsList";
    public const string DocumentList = "documentList";
    public const string StaffList = "staffList";

    /// <summary>
    /// The map of the site (design <c>13-design-struttura-del-sito.md</c> §5.1): the pages and the screens whoever is
    /// reading may open, each under the page it sits under.
    /// </summary>
    public const string SiteMap = "siteMap";

    // The blocks of the personal dashboards (note 2026-09-13-le-dashboard-a-tutto-schermo §3.5).
    public const string Welcome = "welcome";
    public const string MyDepartments = "myDepartments";
    public const string MyWork = "myWork";

    public static readonly IReadOnlyList<IBlockDescriptor> All =
    [
        new BlockDescriptor(Heading, Version: 1, BlockKind.Content),
        new BlockDescriptor(Text, Version: 1, BlockKind.Content),
        new BlockDescriptor(Callout, Version: 1, BlockKind.Content),
        new BlockDescriptor(Cta, Version: 1, BlockKind.Content),
        new BlockDescriptor(LinkList, Version: 1, BlockKind.Data, ProviderKey: LinkList),

        new BlockDescriptor(Hero, Version: 1, BlockKind.Content),
        new BlockDescriptor(Image, Version: 1, BlockKind.Content, RequiredMedia: ["mediaId"]),
        new BlockDescriptor(Video, Version: 1, BlockKind.Content, FramedAddress: "url"),
        new BlockDescriptor(Embed, Version: 1, BlockKind.Content, FramedAddress: "url"),
        new BlockDescriptor(Interactive, Version: 1, BlockKind.Content),
        new BlockDescriptor(Timeline, Version: 1, BlockKind.Content),
        new BlockDescriptor(Table, Version: 1, BlockKind.Content),
        new BlockDescriptor(FrequencyTable, Version: 1, BlockKind.Content),
        new BlockDescriptor(Coordination, Version: 1, BlockKind.Content),
        new BlockDescriptor(CardGrid, Version: 1, BlockKind.Content),
        new BlockDescriptor(IconGrid, Version: 1, BlockKind.Content),
        new BlockDescriptor(Gallery, Version: 1, BlockKind.Content, RequiredMedia: ["images[].mediaId"]),
        new BlockDescriptor(LogoGrid, Version: 1, BlockKind.Content, RequiredMedia: ["items[].mediaId"]),
        new BlockDescriptor(Tabs, Version: 1, BlockKind.Content),
        new BlockDescriptor(Accordion, Version: 1, BlockKind.Content),
        new BlockDescriptor(Testimonial, Version: 1, BlockKind.Content),
        new BlockDescriptor(ButtonGroup, Version: 1, BlockKind.Content),
        new BlockDescriptor(Spacer, Version: 1, BlockKind.Content),
        new BlockDescriptor(Divider, Version: 1, BlockKind.Content),

        // The data blocks of the core. Each one has an IDataBlockProvider registered for its type,
        // and `EveryDataBlockTypeHasAProvider` is what keeps this list and that container agreeing.
        new BlockDescriptor(Stats, Version: 1, BlockKind.Data),

        // The one block of the set that is meaningless captured: a picture of who is online, kept
        // from the day a page was published, is an expired figure passed off as the present one
        // (plan section 9.3). The rule is here, in the type, and nowhere else.
        new BlockDescriptor(NetworkStats, Version: 1, BlockKind.Data, AlwaysLive: true, SharedFor: IvaoWhazzup.Freshness),

        new BlockDescriptor(Calendar, Version: 1, BlockKind.Data),
        new BlockDescriptor(NewsList, Version: 1, BlockKind.Data),
        new BlockDescriptor(DocumentList, Version: 1, BlockKind.Data),
        new BlockDescriptor(StaffList, Version: 1, BlockKind.Data),

        // The map of the site is about whoever reads it, and always live (design 13 §5.1): captured, it would keep the pages
        // whoever pressed publish could read — the staff's among them — on a page for everybody, and would go stale with the
        // first page that came out after it. And never `SharedFor`: every reader asks the same address, and a shared cache
        // keyed without the cookies would answer a member with a visitor's map (the maintainer on #555, finding 3).
        new BlockDescriptor(SiteMap, Version: 1, BlockKind.Data, AlwaysLive: true),

        // The personal dashboards. The greeting and the departments are drawn from what the browser
        // already knows of whoever is looking, so they are content; what waits for them is answered
        // for them by the server, and is always live — a capture of somebody's work, kept from the
        // day the dashboard was published, would be somebody else's work by the time it is read.
        // What waits is the staff's work, and nothing to anybody else (note 2026-10-28-il-pubblico-di-un-blocco).
        new BlockDescriptor(Welcome, Version: 1, BlockKind.Content),
        new BlockDescriptor(MyDepartments, Version: 1, BlockKind.Content),
        new BlockDescriptor(MyWork, Version: 1, BlockKind.Data, AlwaysLive: true, Audience: Visibility.Staff),
    ];
}
