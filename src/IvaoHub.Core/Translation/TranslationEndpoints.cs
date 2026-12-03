using IvaoHub.Core.Auth;
using IvaoHub.Core.Auth.Permissions;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Options;

namespace IvaoHub.Core.Translation;

/// <summary>What the browser asks to translate: a list of texts, from one language of the division to another.</summary>
/// <param name="From">The language the texts are written in.</param>
/// <param name="To">The language they are wanted in.</param>
/// <param name="Format"><c>plain</c> for a field of words, <c>html</c> for a Markdown field, which travels as HTML (§4.4).</param>
/// <param name="Texts">The texts, in the order the answer keeps.</param>
public sealed record TranslationRequestDto(string From, string To, string Format, IReadOnlyList<string> Texts);

/// <summary>The translations, one per text asked, in the same order.</summary>
public sealed record TranslationDto(IReadOnlyList<string> Texts);

/// <summary>
/// <c>POST /api/translate</c>, the one door of the browser to the translation service (design <c>14-design-fase-7.md</c> §4.3):
/// one list of texts per request, so a field is a list of one and «translate what is missing» (7.4) a single request.
/// <para>Who asks holds <c>Content.Translate</c> on some department (answer 6 of Carmine, (c)): the policy of the catalogue
/// asks it with <c>HasAny</c>, since a translation has no row in hand — and the department it is held on restricts nothing.
/// The members' limit of the core counts it, as every write a member reaches.</para>
/// <para>⚠️ A hand written endpoint, counted in the content family of plan §16.6: it reads and writes no row, so the CRUD engine
/// has nothing to offer it.</para>
/// </summary>
public static class TranslationEndpoints
{
    public const string Pattern = "/api/translate";

    /// <summary>The words of a field, as they are.</summary>
    public const string PlainFormat = "plain";

    /// <summary>The HTML a Markdown field travels as (§4.4).</summary>
    public const string HtmlFormat = "html";

    /// <summary>The most texts one call of the service takes; past it Microsoft would refuse the request for its size.</summary>
    public const int MaxTexts = 1000;

    /// <summary>The most characters one call of the service takes, all the texts together.</summary>
    public const int MaxCharacters = 50_000;

    /// <summary>The service did not translate: a fault, a spent quota, a key it refused. Answered 503.</summary>
    public const string UnavailableKey = "errors.translation.unavailable";

    public const string LocaleUnknownKey = "errors.translation.localeUnknown";
    public const string SameLocaleKey = "errors.translation.sameLocale";
    public const string FormatUnknownKey = "errors.translation.formatUnknown";
    public const string NothingToTranslateKey = "errors.translation.nothingToTranslate";
    public const string TextEmptyKey = "errors.translation.textEmpty";
    public const string TooManyTextsKey = "errors.translation.tooManyTexts";
    public const string TooLongKey = "errors.translation.tooLong";

    public static IEndpointRouteBuilder MapTranslationEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        app.MapPost(Pattern, TranslateAsync)
            .WithName("Translate")
            .Produces<TranslationDto>()
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status429TooManyRequests)
            .ProducesProblem(StatusCodes.Status503ServiceUnavailable)
            .RequireRateLimiting(HubRateLimits.MemberWrites)
            .RequireAuthorization(CorePermissions.ContentTranslate);

        return app;
    }

    private static async Task<IResult> TranslateAsync(
        TranslationRequestDto body,
        IOptionsMonitor<TranslatorOptions> translator,
        IOptions<DivisionOptions> division,
        ITranslator service,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http)
    {
        // An installation without a key offers no translation: the address does not exist for it (§4.2).
        if (!translator.CurrentValue.IsConfigured)
        {
            return TypedResults.NotFound();
        }

        var refusals = Check(body, division.Value.Locales);
        if (!refusals.IsEmpty)
        {
            return CrudProblems.Validation(refusals, catalog, currentUser.Locale);
        }

        var format = body.Format == HtmlFormat ? TranslationFormat.Html : TranslationFormat.Plain;
        try
        {
            var translations = await service.TranslateAsync(body.From, body.To, format, body.Texts, http.RequestAborted);
            return TypedResults.Ok(new TranslationDto(translations));
        }
        catch (TranslationUnavailableException)
        {
            return Results.Problem(
                statusCode: StatusCodes.Status503ServiceUnavailable,
                title: catalog.Resolve(currentUser.Locale, UnavailableKey));
        }
    }

    /// <summary>
    /// The refusals of a request (§4.3): two languages of the division and different, a format the service knows, a list that is
    /// not empty with no empty text, and the sizes of one call of the service — so a request the hub lets through is never
    /// refused by Microsoft for its size.
    /// </summary>
    public static Refusals Check(TranslationRequestDto body, IReadOnlyList<string> locales)
    {
        ArgumentNullException.ThrowIfNull(body);
        ArgumentNullException.ThrowIfNull(locales);

        var refusals = new Refusals();

        if (!locales.Contains(body.From ?? string.Empty, StringComparer.Ordinal))
        {
            refusals.Add("from", LocaleUnknownKey);
        }

        if (!locales.Contains(body.To ?? string.Empty, StringComparer.Ordinal))
        {
            refusals.Add("to", LocaleUnknownKey);
        }
        else if (string.Equals(body.From, body.To, StringComparison.Ordinal))
        {
            refusals.Add("to", SameLocaleKey);
        }

        if (body.Format is not (PlainFormat or HtmlFormat))
        {
            refusals.Add("format", FormatUnknownKey);
        }

        var texts = body.Texts ?? [];
        if (texts.Count == 0)
        {
            refusals.Add("texts", NothingToTranslateKey);
        }
        else if (texts.Count > MaxTexts)
        {
            refusals.Add("texts", TooManyTextsKey);
        }
        else if (texts.Any(string.IsNullOrWhiteSpace))
        {
            refusals.Add("texts", TextEmptyKey);
        }
        else if (texts.Sum(text => (long)text.Length) > MaxCharacters)
        {
            refusals.Add("texts", TooLongKey);
        }

        return refusals;
    }
}
