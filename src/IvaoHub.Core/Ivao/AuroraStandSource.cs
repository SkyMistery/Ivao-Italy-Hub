using System.Globalization;
using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using IvaoHub.Core.Division;
using IvaoHub.Core.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace IvaoHub.Core.Ivao;

/// <summary>
/// The stands out of the division's sector file for Aurora, IVAO's controller client: one <c>.gts</c> file per airport, one line
/// per stand — <c>name;airport;latitude;longitude;</c>.
/// <para><b>Read and never kept.</b> The files belong to whoever writes the sector: none of them, and no line of them, is in this
/// repository, and the log says how many lines were read, never what they say.</para>
/// </summary>
public sealed partial class AuroraStandSource(
    HttpClient http,
    IOptions<DivisionOptions> division,
    ILogger<AuroraStandSource> logger) : IStandSource
{
    /// <summary>
    /// The largest answer that is read. The largest of the fifty-two files measured on 26 December 2026 has 192 lines, about
    /// eight thousand bytes: this is thirty times that, and what stops an address that leads to something else.
    /// </summary>
    public const int MaxBytes = 256 * 1024;

    /// <summary>The most lines a file may have, comments included: ten times the largest measured.</summary>
    public const int MaxLines = 2_000;

    /// <summary>How long an airport may take, its body included: somebody is waiting for it.</summary>
    public static readonly TimeSpan Timeout = TimeSpan.FromSeconds(30);

    private readonly StandDataOptions? _options = division.Value.StandData;

    public bool HasSource => !string.IsNullOrWhiteSpace(_options?.Url);

    public async Task<StandSourceAnswer> GetAsync(string airportIcao, CancellationToken cancellationToken = default)
    {
        if (!HasSource)
        {
            return StandSourceAnswer.Without(StandSourceOutcome.NoSource);
        }

        // The code goes into an address, so its shape is checked before it does.
        if (StandDataOptions.NormalizeIcao(airportIcao) is not { } icao || _options!.AddressOf(icao) is not { } address)
        {
            return StandSourceAnswer.Without(StandSourceOutcome.NotAnAirport);
        }

        string text;
        try
        {
            using var response = await http.GetAsync(address, cancellationToken);
            if (response.StatusCode is HttpStatusCode.NotFound or HttpStatusCode.Gone)
            {
                return StandSourceAnswer.Without(StandSourceOutcome.NoFile);
            }

            if (!response.IsSuccessStatusCode)
            {
                logger.LogWarning("The stands of {Icao} answered {Status}.", icao, (int)response.StatusCode);
                return StandSourceAnswer.Without(StandSourceOutcome.NotReachable);
            }

            // Read as UTF-8 whatever the answer says of itself: the fields are ASCII, and a character set the runtime does not
            // know would be an exception about a comment.
            text = Encoding.UTF8.GetString(await response.Content.ReadAsByteArrayAsync(cancellationToken));
        }
        catch (HttpRequestException exception) when (exception.HttpRequestError == HttpRequestError.ConfigurationLimitExceeded)
        {
            logger.LogWarning("The stands of {Icao} are more than {MaxBytes} bytes; not read.", icao, MaxBytes);
            return StandSourceAnswer.Without(StandSourceOutcome.TooLarge);
        }
        catch (Exception exception) when (OutboundFailure.CouldNotReach(exception))
        {
            cancellationToken.ThrowIfCancellationRequested();
            logger.LogWarning(exception, "The stands of {Icao} could not be fetched.", icao);
            return StandSourceAnswer.Without(StandSourceOutcome.NotReachable);
        }

        var answer = Read(text, icao);
        logger.LogInformation(
            "The stands of {Icao}: {Outcome}, {Stands} stand(s), {LeftOut} line(s) left out.",
            icao,
            answer.Outcome,
            answer.Stands.Count,
            answer.LeftOut.Count);

        return answer;
    }

    /// <summary>
    /// Turns the text of one airport's file into its stands. Every line either gives a stand or is in
    /// <see cref="StandSourceAnswer.LeftOut"/> with its reason; only blank lines and comments (<c>//</c>, from there to the end of
    /// the line) are neither, because they are not about a stand. A fifth field is ignored: one file has it, and nobody could say
    /// what it means. Public so that a test can read a text with it.
    /// </summary>
    public static StandSourceAnswer Read(string text, string airportIcao)
    {
        ArgumentNullException.ThrowIfNull(text);

        // A file of a Windows editor may start with a byte order mark, which is not part of the first name.
        var lines = text.TrimStart('\uFEFF').Split('\n');
        if (lines.Length > MaxLines)
        {
            return StandSourceAnswer.Without(StandSourceOutcome.TooLarge);
        }

        var stands = new List<SourceStand>();
        var leftOut = new List<LeftOutStandLine>();
        var names = new HashSet<string>(StringComparer.Ordinal);

        for (var index = 0; index < lines.Length; index++)
        {
            var line = lines[index];
            var comment = line.IndexOf("//", StringComparison.Ordinal);
            var said = (comment < 0 ? line : line[..comment]).Trim();
            if (said.Length == 0)
            {
                continue;
            }

            if (ProblemOf(said, airportIcao, names, out var stand) is { } problem)
            {
                leftOut.Add(new LeftOutStandLine(index + 1, line.Trim(), problem));
                continue;
            }

            stands.Add(stand!);
        }

        return stands.Count == 0 && leftOut.Count == 0
            ? StandSourceAnswer.Without(StandSourceOutcome.Empty)
            : new StandSourceAnswer(StandSourceOutcome.Read, stands, leftOut);
    }

    /// <summary>The stand a line gives, or why it gives none. A name is taken only by a line that gave its stand.</summary>
    private static StandLineProblem? ProblemOf(string line, string airportIcao, HashSet<string> names, out SourceStand? stand)
    {
        stand = null;

        var fields = line.Split(';', StringSplitOptions.TrimEntries);
        if (fields.Length < 4)
        {
            return StandLineProblem.NotAStand;
        }

        if (!string.Equals(fields[1], airportIcao, StringComparison.OrdinalIgnoreCase))
        {
            return StandLineProblem.OtherAirport;
        }

        var name = fields[0].ToUpperInvariant();
        if (name.Length == 0)
        {
            return StandLineProblem.NoName;
        }

        if (Degrees(fields[2], 'N', 'S', 90) is not { } latitude || Degrees(fields[3], 'E', 'W', 180) is not { } longitude)
        {
            return StandLineProblem.BadPosition;
        }

        if (!names.Add(name))
        {
            return StandLineProblem.RepeatedName;
        }

        stand = new SourceStand(name, latitude, longitude);
        return null;
    }

    /// <summary>
    /// One coordinate in decimal degrees, or null: hemisphere, three digits of degrees, two of minutes, two of seconds and three
    /// of thousandths of a second, with a dot between each (<c>N010.30.00.000</c>) or none at all (<c>N0103000000</c>). With the
    /// dots the degrees may be written without their leading zeros, as one of the files measured does: the dots say where they
    /// end. A coordinate written any other way is not guessed at: the line is left out, and says so.
    /// </summary>
    private static double? Degrees(string text, char positive, char negative, int limit)
    {
        var written = text.ToUpperInvariant();
        var match = Coordinate().Match(written);
        if (!match.Success || (written[0] != positive && written[0] != negative))
        {
            return null;
        }

        var minutes = Number(match, "minutes");
        var seconds = Number(match, "seconds");
        if (minutes >= 60 || seconds >= 60)
        {
            return null;
        }

        var degrees = Number(match, "degrees") + (minutes / 60d) + ((seconds + (Number(match, "thousandths") / 1000d)) / 3600d);
        if (degrees > limit)
        {
            return null;
        }

        return written[0] == negative ? -degrees : degrees;
    }

    private static int Number(Match match, string group) =>
        int.Parse(match.Groups[group].ValueSpan, NumberStyles.None, CultureInfo.InvariantCulture);

    [GeneratedRegex(
        @"\A[NSEW](?:(?<degrees>[0-9]{1,3})\.(?<minutes>[0-9]{2})\.(?<seconds>[0-9]{2})\.(?<thousandths>[0-9]{3})"
        + @"|(?<degrees>[0-9]{3})(?<minutes>[0-9]{2})(?<seconds>[0-9]{2})(?<thousandths>[0-9]{3}))\z")]
    private static partial Regex Coordinate();
}
