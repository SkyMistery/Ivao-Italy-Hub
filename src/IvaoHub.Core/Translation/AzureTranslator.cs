using System.Globalization;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using IvaoHub.Core.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace IvaoHub.Core.Translation;

/// <summary>
/// Azure AI Translator, version 3 of its API (<c>/translate</c>), called from the server and only from it: the browser asks
/// <c>POST /api/translate</c> of the hub, so the key never leaves the server and the CSP keeps <c>connect-src 'self'</c>
/// (design <c>14-design-fase-7.md</c> §4.2). One request carries the whole list of texts, as the API allows (§4.3).
/// <para>⚠️ It is never retried: every call is a POST, and the client's resilience leaves POSTs alone
/// (<see cref="TranslationServiceCollectionExtensions"/>). A translation sent twice spends the quota twice, and a 429 sent again
/// spends it worse; a fault reaches whoever pressed the button at once, as <see cref="TranslationUnavailableException"/>.</para>
/// <para>What leaves the hub is the texts and the two languages, and nothing else (§4.5): no VID, no name of whoever asks, no
/// identifier of the row.</para>
/// </summary>
public sealed class AzureTranslator(HttpClient http, IOptionsMonitor<TranslatorOptions> options, ILogger<AzureTranslator> logger)
    : ITranslator
{
    /// <summary>The header of the key, named by the service.</summary>
    public const string KeyHeader = "Ocp-Apim-Subscription-Key";

    /// <summary>The header of the region of the resource, named by the service.</summary>
    public const string RegionHeader = "Ocp-Apim-Subscription-Region";

    public async Task<IReadOnlyList<string>> TranslateAsync(
        string from,
        string to,
        TranslationFormat format,
        IReadOnlyList<string> texts,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(from);
        ArgumentNullException.ThrowIfNull(to);
        ArgumentNullException.ThrowIfNull(texts);

        // The monitor, not a snapshot: a key written into secrets/ counts without a restart, as /api/me and the endpoint read it.
        var settings = options.CurrentValue;
        if (!settings.IsConfigured)
        {
            throw new TranslationUnavailableException("The translation service is not configured.");
        }

        using var request = new HttpRequestMessage(HttpMethod.Post, Address(settings.Endpoint, from, to, format))
        {
            Content = JsonContent.Create(texts.Select(text => new SourceText(text)).ToList()),
        };
        request.Headers.Add(KeyHeader, settings.Key);
        request.Headers.Add(RegionHeader, settings.Region);

        try
        {
            using var response = await http.SendAsync(request, cancellationToken);
            if (!response.IsSuccessStatusCode)
            {
                // The status says enough to tell a spent quota (403, 429) from a wrong key (401) in the log; the body is the
                // service's own words and may echo the request, so it stays out.
                logger.LogWarning("The translation service answered {Status}.", (int)response.StatusCode);
                throw new TranslationUnavailableException(
                    string.Create(CultureInfo.InvariantCulture, $"The translation service answered {(int)response.StatusCode}."));
            }

            var results = await response.Content.ReadFromJsonAsync<List<TranslatedText?>>(cancellationToken);
            if (results is null
                || results.Count != texts.Count
                || results.Any(result => result?.Translations is not [{ Text: not null }]))
            {
                logger.LogWarning("The translation service answered {Count} results for {Expected} texts.", results?.Count ?? 0, texts.Count);
                throw new TranslationUnavailableException("The translation service did not answer one translation per text.");
            }

            return [.. results.Select(result => result!.Translations![0].Text!)];
        }
        catch (Exception exception) when (!cancellationToken.IsCancellationRequested
            && (OutboundFailure.CouldNotReach(exception) || exception is JsonException))
        {
            logger.LogWarning(exception, "The translation service could not be reached.");
            throw new TranslationUnavailableException("The translation service could not be reached.", exception);
        }
    }

    /// <summary>The address of one call: the two languages and the kind of text in the query, as the API wants them.</summary>
    public static Uri Address(string endpoint, string from, string to, TranslationFormat format)
    {
        ArgumentNullException.ThrowIfNull(endpoint);

        var textType = format == TranslationFormat.Html ? "html" : "plain";
        return new Uri(string.Create(
            CultureInfo.InvariantCulture,
            $"{endpoint.TrimEnd('/')}/translate?api-version=3.0&from={Uri.EscapeDataString(from)}&to={Uri.EscapeDataString(to)}&textType={textType}"));
    }

    /// <summary>One element of the body the API reads: <c>[{ "Text": "…" }]</c>.</summary>
    private sealed record SourceText([property: JsonPropertyName("Text")] string Text);

    /// <summary>One element of the answer: <c>[{ "translations": [{ "text": "…", "to": "en" }] }]</c>, one per text sent.</summary>
    private sealed record TranslatedText([property: JsonPropertyName("translations")] List<Translation>? Translations);

    private sealed record Translation([property: JsonPropertyName("text")] string? Text);
}
