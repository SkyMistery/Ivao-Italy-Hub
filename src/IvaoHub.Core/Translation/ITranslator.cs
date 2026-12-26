namespace IvaoHub.Core.Translation;

/// <summary>What a text is to the service: words, or HTML whose tags it keeps and whose words it translates.</summary>
public enum TranslationFormat
{
    Plain,
    Html,
}

/// <summary>
/// The contract of translation (design <c>14-design-fase-7.md</c> §4.2): a list of texts, from one language of the division to
/// another, answered in the same order. The core's one translator is <see cref="AzureTranslator"/>; nothing else in the hub
/// talks to a translation service, and the tests answer with a double of this.
/// </summary>
public interface ITranslator
{
    /// <summary>
    /// Translates every text of <paramref name="texts"/>, and answers as many translations, in the same order.
    /// </summary>
    /// <exception cref="TranslationUnavailableException">
    /// The service did not translate: it could not be reached, refused the key, ran out of quota or answered something else
    /// than a translation per text. Nothing is retried (§4.2): whoever pressed the button tries again if they want.
    /// </exception>
    Task<IReadOnlyList<string>> TranslateAsync(
        string from,
        string to,
        TranslationFormat format,
        IReadOnlyList<string> texts,
        CancellationToken cancellationToken);
}

/// <summary>The service did not translate. Whatever the reason, the member reads the same thing: «not available now».</summary>
public sealed class TranslationUnavailableException : Exception
{
    public TranslationUnavailableException()
    {
    }

    public TranslationUnavailableException(string message)
        : base(message)
    {
    }

    public TranslationUnavailableException(string message, Exception innerException)
        : base(message, innerException)
    {
    }
}
