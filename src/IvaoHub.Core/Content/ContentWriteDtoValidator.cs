using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using FluentValidation;
using IvaoHub.Core.Data;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Localization;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Core.Content;

/// <summary>
/// What a content row has to satisfy before it is written. Messages are i18n keys, never sentences.
/// <para>Notice what is <b>not</b> here: "a title in every language of the division". A draft is
/// allowed to be half written — that is what a draft is for — and the rule that every language must
/// be present belongs to publication, which is the moment somebody is about to show the page to the
/// public (design M0 sections 3.1 and 5.5).</para>
/// </summary>
public sealed partial class ContentWriteDtoValidator : AbstractValidator<ContentWriteDto>
{
    /// <summary>Longest slug the unique index holds.</summary>
    public const int MaxSlugLength = 160;

    /// <summary>How many collections one row may be filed in.</summary>
    public const int MaxCollections = 20;

    /// <summary>
    /// The longest title, and SEO title, in any language: what the search index holds. A longer one was saved and then
    /// failed at publication with a 500, when the index row could not take it (#388).
    /// </summary>
    public const int MaxTitleLength = SearchIndexEntry.MaxTitleLength;

    /// <summary>The longest summary, and SEO description, in any language: the hub's long text (#388).</summary>
    public const int MaxSummaryLength = 2000;

    /// <summary>The fields only a document carries, by the name the form uses.</summary>
    private static readonly IReadOnlyList<(string Field, Func<ContentWriteDto, bool> IsSet)> DocumentOnly =
    [
        ("effectiveOn", content => content.EffectiveOn is not null),
        ("reviewOn", content => content.ReviewOn is not null),
        ("retiredAt", content => content.RetiredAt is not null),
        ("supersededById", content => content.SupersededById is not null),
    ];

    public ContentWriteDtoValidator(
        BlockDocumentWalker walker,
        BlockRegistry blocks,
        HubDbContext database)
    {
        ArgumentNullException.ThrowIfNull(walker);
        ArgumentNullException.ThrowIfNull(blocks);
        ArgumentNullException.ThrowIfNull(database);

        // A row still has to be findable in a list, so it needs a name in at least one language.
        RuleFor(content => content.Title)
            .Must(title => title.Values.Any(text => !string.IsNullOrWhiteSpace(text)))
            .WithMessage("errors.required");

        // How long each language may be (#388): the title to what the search index holds, the summary to the hub's
        // long text. Nothing held them before, and a 200 000-character title was saved and pushed every column of
        // the list off the screen.
        RuleFor(content => content.Title).AtMost(MaxTitleLength);
        RuleFor(content => content.Summary).AtMost(MaxSummaryLength);

        // The SEO object of each language (G2): its title stands for the page's title, its description for the
        // summary, so each is held to the same length, and refused under the language's own key.
        RuleFor(content => content.Seo).Custom((seo, context) =>
        {
            if (seo is null)
            {
                return;
            }

            foreach (var (locale, node) in seo)
            {
                foreach (var (field, limit) in new[] { ("title", MaxTitleLength), ("description", MaxSummaryLength) })
                {
                    if (node?[field] is JsonValue value
                        && value.TryGetValue<string>(out var text)
                        && text.Length > limit)
                    {
                        context.AddFailure(new FluentValidation.Results.ValidationFailure(
                            $"{nameof(ContentWriteDto.Seo)}.{locale}.{field}",
                            LocalizedRules.TooLongMessageKey));
                    }
                }
            }
        });

        // The collections a row is filed in (G20): keys of the vocabulary, a handful at most. That
        // the key is one the department wrote is not checked, as it never was for a category: a
        // collection deleted later leaves its key on the rows, and the lists show them as they are.
        RuleFor(content => content.Collections)
            .Must(collections => collections is null || collections.Count <= MaxCollections)
            .WithMessage("errors.content.tooManyCollections")
            .Must(collections => collections is null || collections.All(JsonQuery.IsCollectionKey))
            .WithMessage("errors.content.collectionInvalid");

        RuleFor(content => content.Slug).Custom((slug, context) =>
        {
            if (SlugProblem(slug) is { } problem)
            {
                context.AddFailure(problem);
            }
        });

        RuleFor(content => content.SchemaVersion)
            .Equal(BlockDocumentWalker.SupportedSchemaVersion)
            .WithMessage("errors.body.schemaVersion");

        // The envelope, and only the envelope. Each failure is filed under the path of the thing
        // that is wrong -- `body.sections[0].blocks[2]` -- so the editor can put the message next
        // to the block rather than at the top of the screen.
        RuleFor(content => content.Body).Custom((body, context) =>
        {
            var payload = context.InstanceToValidate;

            // Side bands only on a page (design 14 §5.3, Carmine's answer 9): news and documents are read, and a
            // dashboard has its own tiles. A page's template holds them like any other section.
            var validation = walker.ValidateEnvelope(
                body,
                blocks.Types,
                payload.IsTemplate,
                bandBlockTypes: payload.Kind == ContentKind.Page ? blocks.DataTypes : null);

            foreach (var error in validation.Errors)
            {
                context.AddFailure(new FluentValidation.Results.ValidationFailure(
                    error.Path == "$" ? nameof(ContentWriteDto.Body) : $"{nameof(ContentWriteDto.Body)}.{error.Path}",
                    error.Key));
            }
        });

        // Who each block is for (note 2026-10-28-il-pubblico-di-un-blocco): a queue of the staff on a page anybody reads
        // draws nothing for them, so it is refused where it sits, and the editor puts the message next to it. The table of
        // what a page may carry is the one publication already asks (`VisibilityCeiling`). A template has no readers of its
        // own: the page made from it is the one held to its visibility.
        RuleFor(content => content.Body).Custom((body, context) =>
        {
            var payload = context.InstanceToValidate;
            if (payload.IsTemplate)
            {
                return;
            }

            foreach (var path in BlocksBeyond(walker, blocks, body, payload.Visibility))
            {
                context.AddFailure(new FluentValidation.Results.ValidationFailure(
                    $"{nameof(ContentWriteDto.Body)}.{path}",
                    BlockAudienceKey));
            }
        });

        // ---- the life of a document (G14) -----------------------------------------------------

        // A page with a review date would be a page the reminder job writes to. The fields belong
        // to a document; on anything else each one that is set is refused where it was written.
        RuleFor(content => content).Custom((content, context) =>
        {
            if (content.Kind == ContentKind.Document)
            {
                return;
            }

            foreach (var (field, isSet) in DocumentOnly)
            {
                if (isSet(content))
                {
                    context.AddFailure(new FluentValidation.Results.ValidationFailure(field, "errors.content.notADocument"));
                }
            }
        });

        // A successor is a document that exists, and one somebody can be sent to: a template is
        // not an address. Read past the query filter on purpose — the successor may well belong to
        // another department, and the reader is sent there by the public site, not by this user.
        RuleFor(content => content.SupersededById)
            .MustAsync(async (id, cancellationToken) =>
                id is null || await CrudSource.BackOffice<ContentEntry>(database)
                    .AnyAsync(row => row.Id == id && row.Kind == ContentKind.Document && !row.IsTemplate, cancellationToken))
            .WithMessage("errors.content.successorUnknown");

        // Superseded is a way of being retired: the notice on the public page says "no longer in
        // force, read this one instead", and it cannot say the second half without the first.
        RuleFor(content => content.RetiredAt)
            .NotNull()
            .When(content => content.SupersededById is not null)
            .WithMessage("errors.content.successorWithoutRetirement");
    }

    /// <summary>The refusal of a block whose audience is narrower than the page's.</summary>
    public const string BlockAudienceKey = "errors.body.blockAudience";

    /// <summary>
    /// The paths of the blocks of a body that a page of this visibility may not carry: their
    /// <see cref="IBlockDescriptor.Audience"/> is narrower than its readers. A type nobody registered is the envelope's
    /// refusal, not this one.
    /// </summary>
    public static IEnumerable<string> BlocksBeyond(
        BlockDocumentWalker walker,
        BlockRegistry blocks,
        JsonNode? body,
        Visibility visibility)
    {
        ArgumentNullException.ThrowIfNull(walker);
        ArgumentNullException.ThrowIfNull(blocks);

        var allowed = VisibilityCeiling.For(visibility);

        return walker.EnumerateBlocks(body)
            .Where(block => block.Node["type"] is JsonValue type
                && type.TryGetValue<string>(out var name)
                && blocks.Find(name) is { } descriptor
                && !allowed.Contains(descriptor.Audience))
            .Select(block => block.Path);
    }

    /// <summary>
    /// What is wrong with a slug, as an i18n key, or <c>null</c> when nothing is. The one rule for a slug: the form
    /// holds the author to it and the review holds the approver who corrects the address (#321, point 2), who
    /// before could save <c>news/x</c> or 200 characters the unique index does not hold.
    /// </summary>
    public static string? SlugProblem(string? slug) =>
        string.IsNullOrWhiteSpace(slug) ? "errors.required"
        : slug.Length > MaxSlugLength ? "errors.text.tooLong"
        : !SlugPattern().IsMatch(slug) ? "errors.slug.invalid"
        : null;

    /// <summary>
    /// What may appear in an address. Lower case, digits and single dashes: the slug is part of a
    /// URL that outlives the page, and a fork writing in another alphabet still gets one it can
    /// type. The editor proposes one from the title; this is what it is held to.
    /// </summary>
    [GeneratedRegex("^[a-z0-9]+(?:-[a-z0-9]+)*$")]
    private static partial Regex SlugPattern();
}
