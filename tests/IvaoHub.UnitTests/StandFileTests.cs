using IvaoHub.Core.Ivao;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// What is read out of the stand file of an airport (phase 8, 8.2b). Every line here is invented, at airports that do not exist:
/// the real files belong to whoever writes the sector, and are read at run time and never committed (note
/// 2026-12-26-i-parcheggi-dal-sector-file).
/// </summary>
public sealed class StandFileTests
{
    private const string Airport = "XXAA";

    private static StandSourceAnswer Read(params string[] lines) => AuroraStandSource.Read(string.Join('\n', lines), Airport);

    private static StandLineProblem ProblemOf(string line) => Assert.Single(Read(line).LeftOut).Problem;

    [Fact]
    public void EveryLineIsAStandWithItsNameAndItsPosition()
    {
        var answer = Read("A1;XXAA;N010.30.00.000;E020.15.00.000;", "a2;xxaa;N010.30.36.500;E020.15.00.000;");

        Assert.Equal(StandSourceOutcome.Read, answer.Outcome);
        Assert.Empty(answer.LeftOut);
        Assert.Equal(["A1", "A2"], answer.Stands.Select(stand => stand.Name));
        Assert.Equal(10.5, answer.Stands[0].Latitude, 9);
        Assert.Equal(20.25, answer.Stands[0].Longitude, 9);

        // Thirty-six seconds and a half: a hundredth of a degree, and the half second after it.
        Assert.Equal(10.51 + (0.5 / 3600), answer.Stands[1].Latitude, 9);
    }

    [Theory]
    [InlineData("N010.30.36.500", "E020.15.00.250")]
    [InlineData("N0103036500", "E0201500250")] // in a row
    [InlineData("N010.30.36.500", "E0201500250")] // one of each
    [InlineData("n010.30.36.500", "e020.15.00.250")]
    [InlineData("N10.30.36.500", "E20.15.00.250")] // the leading zero left out, which the dots allow
    public void TheTwoWaysOfWritingACoordinateAreTheSamePlace(string latitude, string longitude)
    {
        var stand = Assert.Single(Read($"A1;XXAA;{latitude};{longitude};").Stands);

        Assert.Equal(10 + (30 / 60d) + (36.5 / 3600), stand.Latitude, 9);
        Assert.Equal(20 + (15 / 60d) + (0.25 / 3600), stand.Longitude, 9);
    }

    [Theory]
    [InlineData("N", "E", 1, 1)]
    [InlineData("N", "W", 1, -1)]
    [InlineData("S", "E", -1, 1)]
    [InlineData("S", "W", -1, -1)]
    public void TheFourHemispheres(string northOrSouth, string eastOrWest, int latitude, int longitude)
    {
        var answer = Read(
            $"A1;XXAA;{northOrSouth}010.30.00.000;{eastOrWest}120.15.00.000;",
            $"A2;XXAA;{northOrSouth}0103000000;{eastOrWest}1201500000;");

        Assert.Equal(2, answer.Stands.Count);
        Assert.All(answer.Stands, stand =>
        {
            Assert.Equal(latitude * 10.5, stand.Latitude, 9);
            Assert.Equal(longitude * 120.25, stand.Longitude, 9);
        });
    }

    [Theory]
    [InlineData("N090.00.00.000", "E180.00.00.000")]
    [InlineData("S0900000000", "W1800000000")]
    public void TheEdgesOfTheEarthAreOnIt(string latitude, string longitude)
    {
        Assert.Single(Read($"A1;XXAA;{latitude};{longitude};").Stands);
    }

    [Theory]
    [InlineData("N090.00.00.001", "E020.15.00.000")] // past the pole
    [InlineData("N010.30.00.000", "E180.00.00.001")] // past the antimeridian
    [InlineData("N010.60.00.000", "E020.15.00.000")] // sixty minutes
    [InlineData("N010.30.60.000", "E020.15.00.000")] // sixty seconds
    [InlineData("E010.30.00.000", "N020.15.00.000")] // the two swapped
    [InlineData("N010.30.00.000", "N020.15.00.000")]
    [InlineData("010.30.00.000", "E020.15.00.000")] // no hemisphere
    [InlineData("N103000000", "E020.15.00.000")] // in a row the leading zero is what says where the degrees end
    [InlineData("N0010.30.00.000", "E020.15.00.000")]
    [InlineData("N.30.00.000", "E020.15.00.000")]
    [InlineData("N010.30.00.00", "E020.15.00.000")]
    [InlineData("N010.3000.000", "E020.15.00.000")] // a dot here and not there
    [InlineData("N010.30.00.000", "E02015000000")]
    [InlineData("10.5", "20.25")]
    [InlineData("N0\u0661\u0660.30.00.000", "E020.15.00.000")] // digits, but not the ones a coordinate is written with
    [InlineData("", "E020.15.00.000")]
    [InlineData("N010.30.00.000", "")]
    public void APositionThatIsNotOneIsSaidAndNotGuessed(string latitude, string longitude)
    {
        Assert.Equal(StandLineProblem.BadPosition, ProblemOf($"A1;XXAA;{latitude};{longitude};"));
    }

    [Theory]
    [InlineData("A1")]
    [InlineData("A1;XXAA;N010.30.00.000")]
    [InlineData("<html><body>Not here</body></html>")]
    public void ALineWithoutTheFourFieldsIsNotAStand(string line)
    {
        Assert.Equal(StandLineProblem.NotAStand, ProblemOf(line));
    }

    [Fact]
    public void ALineOfAnotherAirportOrWithoutANameIsLeftOut()
    {
        Assert.Equal(StandLineProblem.OtherAirport, ProblemOf("A1;XXBB;N010.30.00.000;E020.15.00.000;"));
        Assert.Equal(StandLineProblem.OtherAirport, ProblemOf("A1;;N010.30.00.000;E020.15.00.000;"));
        Assert.Equal(StandLineProblem.NoName, ProblemOf(" ;XXAA;N010.30.00.000;E020.15.00.000;"));
    }

    [Fact]
    public void AFifthFieldIsIgnoredAndTheLastSeparatorMayBeMissing()
    {
        var answer = Read(
            "A1;XXAA;N010.30.00.000;E020.15.00.000;Z;",
            "A2;XXAA;N010.30.00.000;E020.15.00.000;Z",
            "A3;XXAA;N010.30.00.000;E020.15.00.000");

        Assert.Equal(["A1", "A2", "A3"], answer.Stands.Select(stand => stand.Name));
        Assert.Empty(answer.LeftOut);
    }

    [Fact]
    public void CommentsAndBlankLinesAreNotLinesLeftOut()
    {
        var answer = Read(
            "// The north apron",
            "",
            "   ",
            "A1;XXAA;N010.30.00.000;E020.15.00.000; // by the tower",
            "  //A2;XXAA;N010.30.00.000;E020.15.00.000;",
            "A3;XXAA;N010.30.00.000;E020.15.00.000//;");

        Assert.Equal(["A1", "A3"], answer.Stands.Select(stand => stand.Name));
        Assert.Empty(answer.LeftOut);
    }

    [Theory]
    [InlineData("\n", "")]
    [InlineData("\n", "\n")]
    [InlineData("\r\n", "")]
    [InlineData("\r\n", "\r\n")]
    public void TheLastLineIsReadWithAndWithoutANewLineAfterIt(string newLine, string end)
    {
        // The byte order mark of a Windows editor is not part of the first name.
        var text = "\uFEFFA1;XXAA;N010.30.00.000;E020.15.00.000;" + newLine + "A2;XXAA;N010.30.00.000;E020.15.00.000;" + end;
        var answer = AuroraStandSource.Read(text, Airport);

        Assert.Equal(["A1", "A2"], answer.Stands.Select(stand => stand.Name));
        Assert.Empty(answer.LeftOut);
    }

    [Fact]
    public void ANameGivenTwiceKeepsTheFirstAndSaysTheOther()
    {
        var answer = Read(
            "A1;XXAA;N099.00.00.000;E020.15.00.000;", // no place on the earth, so it takes no name
            "A1;XXAA;N010.30.00.000;E020.15.00.000;",
            "a1;XXAA;N011.30.00.000;E020.15.00.000;"); // the same name for whoever keeps them in a table

        var stand = Assert.Single(answer.Stands);
        Assert.Equal(10.5, stand.Latitude, 9);
        Assert.Equal(
            [(1, StandLineProblem.BadPosition), (3, StandLineProblem.RepeatedName)],
            answer.LeftOut.Select(line => (line.Number, line.Problem)));
    }

    [Fact]
    public void EveryLineIsEitherAStandOrLeftOutWithItsNumberAndItsText()
    {
        var answer = Read(
            "// a comment",
            "A1;XXAA;N010.30.00.000;E020.15.00.000;",
            "  A2;XXBB;N010.30.00.000;E020.15.00.000; // moved\r",
            "what is this",
            "A3;XXAA;N010.30.00.000;E020.15.00.000;");

        Assert.Equal(["A1", "A3"], answer.Stands.Select(stand => stand.Name));
        Assert.Equal(
            [
                new LeftOutStandLine(3, "A2;XXBB;N010.30.00.000;E020.15.00.000; // moved", StandLineProblem.OtherAirport),
                new LeftOutStandLine(4, "what is this", StandLineProblem.NotAStand),
            ],
            answer.LeftOut);
    }

    [Theory]
    [InlineData("")]
    [InlineData("\n\n")]
    [InlineData("// nothing here yet\r\n")]
    public void AFileThatSaysNothingIsEmpty(string text)
    {
        Assert.Equal(StandSourceOutcome.Empty, AuroraStandSource.Read(text, Airport).Outcome);
    }

    [Fact]
    public void AFileWhoseEveryLineIsLeftOutIsReadAndNotEmpty()
    {
        var answer = Read("A1;XXBB;N010.30.00.000;E020.15.00.000;");

        Assert.Equal(StandSourceOutcome.Read, answer.Outcome);
        Assert.Empty(answer.Stands);
        Assert.Single(answer.LeftOut);
    }

    [Fact]
    public void MoreLinesThanTheLimitGiveNoneOfThem()
    {
        // Half a list would look, to whoever compares it with yesterday's, like stands the source has withdrawn.
        static string Lines(int count) => string.Join(
            '\n',
            Enumerable.Range(1, count).Select(number => $"A{number};XXAA;N010.30.00.000;E020.15.00.000;"));

        Assert.Equal(AuroraStandSource.MaxLines, AuroraStandSource.Read(Lines(AuroraStandSource.MaxLines), Airport).Stands.Count);

        var tooMany = AuroraStandSource.Read(Lines(AuroraStandSource.MaxLines + 1), Airport);
        Assert.Equal(StandSourceOutcome.TooLarge, tooMany.Outcome);
        Assert.Empty(tooMany.Stands);
    }
}
