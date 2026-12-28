using System.Text.RegularExpressions;
using IvaoHub.Core.Division;
using Microsoft.Extensions.Options;

namespace IvaoHub.Core.Ivao;

/// <summary>
/// Where the stands of the division's airports are read from, as <c>division.json → standData</c> writes it (phase 8, note
/// 2026-12-26-i-parcheggi-dal-sector-file): the files of the division's Aurora sector, one per airport. Without it there is no
/// source, which is a supported state: the stands are then written by hand.
/// </summary>
public sealed partial class StandDataOptions
{
    /// <summary>Where the code of the airport goes in <see cref="Url"/>. It is written there in lower case.</summary>
    public const string IcaoPlaceholder = "{icao}";

    /// <summary>
    /// The address of the file of one airport, <c>https</c>, with <see cref="IcaoPlaceholder"/> where the code goes; null for no
    /// source.
    /// </summary>
    public string? Url { get; init; }

    /// <summary>
    /// The code of an airport as a file and an address may carry it — four letters or digits, upper case —, or null when what is
    /// given is not one. The one check between what somebody typed and the address the hub calls.
    /// </summary>
    public static string? NormalizeIcao(string? icao) =>
        icao?.Trim().ToUpperInvariant() is { } code && Icao().IsMatch(code) ? code : null;

    /// <summary>The address of the file of one airport; null without a source, or for a code that is not an airport's.</summary>
    public Uri? AddressOf(string? icao) =>
        !string.IsNullOrWhiteSpace(Url) && NormalizeIcao(icao) is { } code
            ? new Uri(Url.Trim().Replace(IcaoPlaceholder, code.ToLowerInvariant(), StringComparison.Ordinal))
            : null;

    /// <summary>
    /// What is wrong with an address, as the end of a sentence that names the key, or null when nothing is. It is tried with an
    /// invented airport, so what is checked is what will be called.
    /// </summary>
    internal static string? ProblemOf(string url)
    {
        if (!url.Contains(IcaoPlaceholder, StringComparison.Ordinal))
        {
            return $"has no {IcaoPlaceholder}, in lower case, where the code of the airport goes";
        }

        var tried = url.Trim().Replace(IcaoPlaceholder, "xxxx", StringComparison.Ordinal);
        if (tried.AsSpan().IndexOfAny('{', '}') >= 0)
        {
            // Escaped and sent as it is, it would answer "there is no file" for every airport.
            return $"has a placeholder the hub does not know: {IcaoPlaceholder} is the only one";
        }

        if (!Uri.TryCreate(tried, UriKind.Absolute, out var address) || address.Scheme != Uri.UriSchemeHttps)
        {
            return "is not an https address";
        }

        return address.UserInfo.Length > 0
            ? "carries a user name or a password: the file must be readable by anybody"
            : null;
    }

    [GeneratedRegex(@"\A[A-Z0-9]{4}\z")]
    private static partial Regex Icao();
}

/// <summary>
/// Refuses to start with a <c>division.json → standData.url</c> the hub could never read: found at the first airport somebody
/// asks for, it would look like a source that does not answer. The message names the file and the key, and says what is wrong,
/// so that a division which forks can fix it alone.
/// </summary>
public sealed class StandDataValidator : IValidateOptions<DivisionOptions>
{
    public ValidateOptionsResult Validate(string? name, DivisionOptions options)
    {
        ArgumentNullException.ThrowIfNull(options);

        // The address itself is not repeated: one that carries a password is one of the things refused here.
        return options.StandData?.Url is { } url && !string.IsNullOrWhiteSpace(url) && StandDataOptions.ProblemOf(url) is { } problem
            ? ValidateOptionsResult.Fail(
                $"division.json: 'standData.url' {problem}. Write the address of the stand file of an airport in your Aurora "
                + $"sector, for example \"https://example.org/sector/{StandDataOptions.IcaoPlaceholder}.gts\", or leave "
                + "'standData' out to have no source.")
            : ValidateOptionsResult.Success;
    }
}
