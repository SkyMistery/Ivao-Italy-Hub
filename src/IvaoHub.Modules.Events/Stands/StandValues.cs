using System.Globalization;
using System.Text.RegularExpressions;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// How what is written about a stand is read, the same from a form, from a cell of the table and from the source: its name, the lists
/// of airlines and of stands, its position (design of phase 8, §2.4, §3).
/// </summary>
public static partial class StandValues
{
    /// <summary>
    /// What the table writes between two entries of a list. ⚠️ Not the <c>/</c> of the slots' aircraft types: a stand may have one in its
    /// name. And a spreadsheet makes a date or a number of <c>12/13</c> and of <c>101,102</c>, never of this.
    /// </summary>
    public const string ListSeparator = " | ";

    /// <summary>What a list may be written with: the table's, and the commas somebody types.</summary>
    private static readonly char[] Separators = ['|', ',', ';'];

    /// <summary>Six decimals of a degree are a tenth of a metre: what is finer is not a stand that moved.</summary>
    private const int PositionDecimals = 6;

    /// <summary>A name as the hub keeps it: upper case, without the spaces around it.</summary>
    public static string Name(string? text) => (text ?? string.Empty).Trim().ToUpperInvariant();

    /// <summary>
    /// Whether a name can be one of the hub's: letters, digits and signs of ASCII, and none of the signs a list is written with. The
    /// length is asked apart, because it is refused with other words.
    /// </summary>
    public static bool IsName(string name) => NamePattern().IsMatch(name) && name.IndexOfAny(Separators) < 0;

    /// <summary>A list as it is written, <c>101 | 102</c> or <c>101, 102</c>: upper case, each entry once, in its order.</summary>
    public static IReadOnlyList<string> List(string? text) =>
        [
            .. (text ?? string.Empty)
                .Split(Separators)
                .Select(Name)
                .Where(entry => entry.Length > 0)
                .Distinct(StringComparer.Ordinal),
        ];

    /// <summary>An airline as the network writes it: the three letters its callsigns begin with.</summary>
    public static bool IsAirline(string code) => AirlinePattern().IsMatch(code);

    /// <summary>
    /// The airline of a callsign: its three letters, when a digit comes after them. None for a registration, which some private flights are
    /// flown with, and for a flight without a callsign.
    /// </summary>
    public static string? AirlineOf(string? callsign) =>
        CallsignPattern().Match(Name(callsign)) is { Success: true } match ? match.Groups["airline"].Value : null;

    /// <summary>A coordinate as the hub keeps it.</summary>
    public static double Rounded(double degrees) => Math.Round(degrees, PositionDecimals);

    /// <summary>
    /// A coordinate of a cell, in decimal degrees: <c>N10.500000</c>, or <c>10.5</c> and <c>-10.5</c>, with a comma where a spreadsheet
    /// writes one. Null for anything else, and for one that is not a place on the earth.
    /// </summary>
    public static double? Degrees(string cell, bool latitude)
    {
        ArgumentNullException.ThrowIfNull(cell);

        var match = DegreesPattern().Match(cell.ToUpperInvariant());
        if (!match.Success)
        {
            return null;
        }

        var letter = match.Groups["letter"].Value;
        var negative = letter is "S" or "W";
        if (letter.Length > 0 && (match.Groups["minus"].Success || letter is "N" or "S" != latitude))
        {
            return null;
        }

        var degrees = double.Parse(match.Groups["number"].Value.Replace(',', '.'), NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture);
        if (degrees > (latitude ? 90 : 180))
        {
            return null;
        }

        return Rounded(negative || match.Groups["minus"].Success ? -degrees : degrees);
    }

    /// <summary>
    /// A coordinate as the table writes it: with its letter before it, which no spreadsheet reads as a number — one where the comma is the
    /// decimal separator would make 10500000 of 10.500000.
    /// </summary>
    public static string Degrees(double degrees, bool latitude)
    {
        var letter = (latitude, degrees < 0) switch
        {
            (true, false) => 'N',
            (true, true) => 'S',
            (false, false) => 'E',
            (false, true) => 'W',
        };

        return string.Create(CultureInfo.InvariantCulture, $"{letter}{Math.Abs(degrees):F6}");
    }

    /// <summary>
    /// The stand a table means by a name: the one called so, or — for a name of digits alone — the only one that has it with zeros in
    /// front. A spreadsheet that takes <c>01</c> for a number gives back <c>1</c>, and that is not another stand. None otherwise.
    /// </summary>
    public static string? Known(string name, IReadOnlySet<string> names)
    {
        ArgumentNullException.ThrowIfNull(name);
        ArgumentNullException.ThrowIfNull(names);

        if (names.Contains(name))
        {
            return name;
        }

        if (name.Length == 0 || !name.All(char.IsAsciiDigit))
        {
            return null;
        }

        var padded = names
            .Where(known => known.Length > name.Length && known.EndsWith(name, StringComparison.Ordinal) && known[..^name.Length].All(sign => sign == '0'))
            .Take(2)
            .ToList();

        return padded.Count == 1 ? padded[0] : null;
    }

    /// <summary>The order people read stands in: 2 before 10, and 10 before 101.</summary>
    public static IOrderedEnumerable<T> InOrder<T>(IEnumerable<T> stands, Func<T, string> name) =>
        stands.OrderBy(stand => name(stand).Length).ThenBy(name, StringComparer.Ordinal);

    [GeneratedRegex(@"\A[!-~](?:[ -~]*[!-~])?\z")]
    private static partial Regex NamePattern();

    [GeneratedRegex(@"\A[A-Z]{3}\z")]
    private static partial Regex AirlinePattern();

    [GeneratedRegex(@"\A(?<airline>[A-Z]{3})[0-9]")]
    private static partial Regex CallsignPattern();

    [GeneratedRegex(@"\A(?<letter>[NSEW])?\s*(?<minus>-)?(?<number>[0-9]{1,3}(?:[.,][0-9]+)?)\z")]
    private static partial Regex DegreesPattern();
}
