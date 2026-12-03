namespace IvaoHub.Core.Translation;

/// <summary>
/// The translation service of this installation, from <c>secrets/*.json</c> or the <c>Translator__*</c> environment variables
/// (design <c>14-design-fase-7.md</c> §4.2). All of it optional: an installation without a key offers no translation and is
/// otherwise the same hub — <c>/api/me</c> says <c>translation: false</c>, the browser draws no button and
/// <c>POST /api/translate</c> answers 404. Never in <c>config/division.json</c>, never in the repository.
/// </summary>
public sealed record TranslatorOptions
{
    /// <summary>Configuration section that holds these values.</summary>
    public const string SectionName = "Translator";

    /// <summary>The public address of the service, the same for every resource of the global cloud.</summary>
    public const string DefaultEndpoint = "https://api.cognitive.microsofttranslator.com";

    /// <summary>The key of the resource. Never logged, never returned by an endpoint, never written to the diagnostics file.</summary>
    public string Key { get; init; } = string.Empty;

    /// <summary>
    /// Where the resource lives, as the portal names it (<c>westeurope</c>), or <c>global</c> for a global resource: the service
    /// asks for it next to the key.
    /// </summary>
    public string Region { get; init; } = string.Empty;

    /// <summary>The address of the service; the public one unless a fork runs on another cloud.</summary>
    public string Endpoint { get; init; } = DefaultEndpoint;

    /// <summary>
    /// Whether this installation offers translation: the key and the region, both. A section filled in halfway is not a reason
    /// to refuse the start (it is not the sign in): the hub simply offers no translation.
    /// </summary>
    public bool IsConfigured =>
        !string.IsNullOrWhiteSpace(Key)
        && !string.IsNullOrWhiteSpace(Region)
        && Uri.TryCreate(Endpoint, UriKind.Absolute, out var endpoint)
        && endpoint.Scheme == Uri.UriSchemeHttps;
}
