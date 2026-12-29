using IvaoHub.Core.Ivao;
using IvaoHub.Modules.Events;
using IvaoHub.Modules.Events.Stands;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// The stands of an airport (design of phase 8, §2.3–§2.4, phase 8.3), in the pieces that need no database: how a name, a list and a
/// position are read, the update worked out from an answer of the source, and the estimate of an aircraft's size. ⚠️ Every airport and
/// every stand here is invented: no line of a real source is in this repository.
/// </summary>
public sealed class EventsStandsTests
{
    private const string Airport = "XXA1";
    private const string Fir = "XXAA";

    private static readonly DateTime Now = new(2027, 1, 10, 9, 0, 0, DateTimeKind.Utc);

    // ---- what is written about a stand --------------------------------------------------------------------------------------

    [Theory]
    [InlineData("B12", true)]
    [InlineData("12/13", true)]
    [InlineData("GATE 4", true)]
    [InlineData("P-1", true)]
    [InlineData("", false)]
    [InlineData("1,2", false)]
    [InlineData("1|2", false)]
    [InlineData("1;2", false)]
    [InlineData("À1", false)]
    [InlineData("A\t1", false)]
    public void ANameIsOneTheListsCanWrite(string name, bool usable) => Assert.Equal(usable, StandValues.IsName(name));

    [Fact]
    public void AListIsReadWithTheTablesSignOrWithCommasEachEntryOnce()
    {
        Assert.Equal(["101", "12/13", "B1"], StandValues.List(" 101 | 12/13 | b1 | 101 |"));
        Assert.Equal(["101", "102"], StandValues.List("101, 102"));
        Assert.Empty(StandValues.List(null));
    }

    [Theory]
    [InlineData("N10.500000", true, 10.5)]
    [InlineData("s10.5", true, -10.5)]
    [InlineData("W020,25", false, -20.25)]
    [InlineData("-20.25", false, -20.25)]
    [InlineData("10", true, 10d)]
    public void APositionIsReadWithItsLetterOrItsSign(string cell, bool latitude, double degrees) =>
        Assert.Equal(degrees, StandValues.Degrees(cell, latitude));

    // The last two are what a spreadsheet makes of 10.500000 where the point separates the thousands.
    [Theory]
    [InlineData("E10.5", true)]
    [InlineData("N10.5", false)]
    [InlineData("N-10.5", true)]
    [InlineData("91", true)]
    [InlineData("181", false)]
    [InlineData("north", true)]
    [InlineData("10500000", true)]
    [InlineData("10.500.000", true)]
    public void AnythingElseIsNotAPosition(string cell, bool latitude) => Assert.Null(StandValues.Degrees(cell, latitude));

    [Theory]
    [InlineData(10.5, true, "N10.500000")]
    [InlineData(-0.25, true, "S0.250000")]
    [InlineData(-20.25, false, "W20.250000")]
    public void APositionGoesToTheTableAndBack(double degrees, bool latitude, string cell)
    {
        Assert.Equal(cell, StandValues.Degrees(degrees, latitude));
        Assert.Equal(degrees, StandValues.Degrees(cell, latitude));
    }

    [Fact]
    public void ANumberThatLostItsZerosIsStillItsStand()
    {
        var names = new HashSet<string>(["01", "02", "2", "007", "07", "101", "A1"], StringComparer.Ordinal);

        Assert.Equal("01", StandValues.Known("1", names));
        Assert.Equal("101", StandValues.Known("101", names));
        // There is a 2 as well as a 02, and nobody can say which 7 is meant.
        Assert.Equal("2", StandValues.Known("2", names));
        Assert.Null(StandValues.Known("7", names));
        // Not the end of another number, and never a name with letters.
        Assert.Null(StandValues.Known("0", names));
        Assert.Null(StandValues.Known("3", names));
        Assert.Null(StandValues.Known("", names));
    }

    // ---- the update from the source ------------------------------------------------------------------------------------------

    [Fact]
    public void AnUpdateSaysWhatIsNewMovedRecognisedReturnedAndGone()
    {
        AirportStand[] stands =
        [
            Stand("1", 10, 20),
            Stand("2", 10, 20.1),
            Stand("3", 10, 20.2, missingSince: Now.AddDays(-9)),
            Stand("4", 10, 20.3),
            Stand("5", 10, 20.4, missingSince: Now.AddDays(-9)),
            Stand("H1", 10, 20.5, fromSource: false),
            Stand("H2", null, null, fromSource: false),
        ];
        var plan = StandUpdatePlan.Of(Fir, stands, Read(
            Said("10", 10, 20.6),
            Said("9", 10, 20.7),
            Said("1", 10, 20),
            Said("2", 10.001, 20.1),
            Said("3", 10, 20.2),
            Said("H2", 10, 20.8)));

        Assert.True(plan.HasChanges);
        Assert.Equal(["9", "10"], plan.Added);
        Assert.Equal(["H2"], plan.Recognised);
        Assert.Equal(["3"], plan.Returned);
        var moved = Assert.Single(plan.Moved);
        Assert.Equal("2", moved.Name);
        Assert.InRange(moved.Metres!.Value, 110, 112);
        Assert.Equal(["4"], plan.Gone);
        Assert.Equal(1, plan.Unchanged);
        Assert.Equal(1, plan.AlreadyGone);
        Assert.Equal(0, plan.FirChanged);
    }

    /// <summary>The rule of the design: the coordinates and the marks of the source, and nothing the staff wrote.</summary>
    [Fact]
    public void AnUpdateWritesThePositionAndTheMarksAndNothingTheStaffWrote()
    {
        AirportStand[] stands = [Stand("1", 10, 20), Stand("2", 10, 20.1), Stand("H1", null, null, fromSource: false)];
        foreach (var stand in stands)
        {
            stand.Size = StandSize.D;
            stand.Use = StandUse.Cargo;
            stand.Airlines = ["XEA"];
            stand.Excludes = ["9"];
            stand.Closed = true;
            stand.Note = "ours";
        }

        var plan = StandUpdatePlan.Of(Fir, stands, Read(Said("1", 11, 21), Said("H1", 12, 22), Said("7", 13, 23)));
        var added = Assert.Single(plan.Write(Airport, Fir, stands, Now));

        Assert.Equal((11d, 21d, true, (DateTime?)null), (stands[0].Latitude, stands[0].Longitude, stands[0].FromSource, stands[0].SourceMissingSince));
        Assert.Equal((10d, 20.1, true, (DateTime?)Now), (stands[1].Latitude, stands[1].Longitude, stands[1].FromSource, stands[1].SourceMissingSince));
        Assert.Equal((12d, 22d, true), (stands[2].Latitude, stands[2].Longitude, stands[2].FromSource));
        Assert.All(stands, stand =>
        {
            Assert.Equal((StandSize.D, StandUse.Cargo, true, "ours"), (stand.Size, stand.Use, stand.Closed, stand.Note));
            Assert.Equal(["XEA"], stand.Airlines);
            Assert.Equal(["9"], stand.Excludes);
        });

        Assert.Equal((Airport, "7", Fir, 13d, 23d, true), (added.AirportIcao, added.Name, added.Fir, added.Latitude, added.Longitude, added.FromSource));
        Assert.Null(added.Size);

        // Written, there is nothing left to do.
        Assert.False(StandUpdatePlan.Of(Fir, [.. stands, added], Read(Said("1", 11, 21), Said("H1", 12, 22), Said("7", 13, 23))).HasChanges);
    }

    [Fact]
    public void ANameTheHubCannotKeepIsLeftOutLikeAnyOtherLine()
    {
        var longest = new string('X', AirportStand.MaxNameLength);
        var answer = Read(Said(longest, 10, 20), Said($"{longest}Y", 10, 20), Said("1,2", 10, 20)) with
        {
            LeftOut = [new LeftOutStandLine(4, new string('Z', 5000), StandLineProblem.BadPosition)],
        };
        var plan = StandUpdatePlan.Of(Fir, [], answer);

        Assert.Equal([longest], plan.Added);
        Assert.Equal(
            [(4, StandLeftOutReason.BadPosition), (null, StandLeftOutReason.NameTooLong), (null, StandLeftOutReason.NameNotUsable)],
            plan.LeftOut.Select(line => (line.Line, line.Reason)));
        // A line as long as a file is shown by its beginning.
        Assert.True(plan.LeftOut[0].Text.Length < 200);
    }

    /// <summary>A file whose every line is wrong is a wrong file: it does not mark the whole airport as gone.</summary>
    [Fact]
    public void AnAnswerWithoutOneStandChangesNothing()
    {
        AirportStand[] stands = [Stand("1", 10, 20)];
        var broken = new StandSourceAnswer(StandSourceOutcome.Read, [], [new LeftOutStandLine(1, "?", StandLineProblem.NotAStand)]);

        Assert.All(
            new[] { broken }.Concat(Enum.GetValues<StandSourceOutcome>().Where(outcome => outcome != StandSourceOutcome.Read).Select(StandSourceAnswer.Without)),
            answer =>
            {
                var said = StandUpdatePlan.Of("XXBB", stands, answer).ToDto();
                Assert.Equal(answer.Outcome, said.Outcome);
                Assert.Null(said.Fingerprint);
                Assert.Empty(said.Gone);
            });
    }

    [Fact]
    public void TheFingerprintIsTheUpdateThatWasShown()
    {
        AirportStand[] stands = [Stand("1", 10, 20)];
        string? Of(params SourceStand[] said) => StandUpdatePlan.Of(Fir, stands, Read(said)).ToDto().Fingerprint;

        var shown = Of(Said("1", 11, 20), Said("2", 10, 21));
        Assert.NotNull(shown);
        Assert.Equal(shown, Of(Said("2", 10, 21), Said("1", 11, 20)));
        Assert.NotEqual(shown, Of(Said("1", 11, 20), Said("2", 10, 21.5)));
        Assert.NotEqual(shown, Of(Said("1", 11, 20)));
        Assert.Null(Of(Said("1", 10, 20)));
    }

    /// <summary>The network moved the airport to another FIR: that alone is an update, since who may write its stands goes by it.</summary>
    [Fact]
    public void AStandWrittenWithAnotherFirIsBroughtToTheAirports()
    {
        AirportStand[] stands = [Stand("1", 10, 20), Stand("H1", null, null, fromSource: false)];
        stands[1].Fir = null;
        var plan = StandUpdatePlan.Of("XXBB", stands, Read(Said("1", 10, 20)));

        Assert.Equal(2, plan.FirChanged);
        Assert.True(plan.HasChanges);
        Assert.Empty(plan.Write(Airport, "XXBB", stands, Now));
        Assert.All(stands, stand => Assert.Equal("XXBB", stand.Fir));
        Assert.False(stands[1].FromSource);
    }

    // ---- the sizes -----------------------------------------------------------------------------------------------------------

    [Theory]
    [InlineData("L", StandSize.B)]
    [InlineData("M", StandSize.C)]
    [InlineData("H", StandSize.E)]
    [InlineData("J", StandSize.F)]
    public void TheSizeOfAnAircraftIsEstimatedFromItsWakeCategory(string category, StandSize size) =>
        Assert.Equal(size, AircraftSizing.Estimate(category));

    [Fact]
    public void AnAircraftWithoutAWakeCategoryHasNoEstimate()
    {
        Assert.Null(AircraftSizing.Estimate(null));
        Assert.Null(AircraftSizing.Estimate("X"));
    }

    // ---- the pieces ----------------------------------------------------------------------------------------------------------

    private static AirportStand Stand(string name, double? latitude, double? longitude, bool fromSource = true, DateTime? missingSince = null) => new()
    {
        Id = 1,
        AirportIcao = Airport,
        Name = name,
        Fir = Fir,
        Latitude = latitude,
        Longitude = longitude,
        FromSource = fromSource,
        SourceMissingSince = missingSince,
    };

    private static SourceStand Said(string name, double latitude, double longitude) => new(name, latitude, longitude);

    private static StandSourceAnswer Read(params SourceStand[] stands) => new(StandSourceOutcome.Read, stands, []);
}
