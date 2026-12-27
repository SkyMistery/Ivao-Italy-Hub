namespace IvaoHub.Core.Ivao;

/// <summary>
/// "Which stands does this airport have?" — asked of the source the division names in <c>division.json → standData</c> (phase 8,
/// note 2026-12-26-i-parcheggi-dal-sector-file). IVAO's API has no stands; the division's sector file does. Which program that
/// file is written for, and how, is this folder's to know, not the module's.
/// <para>Read when asked, and never kept here: what a module does with the stands is the module's.</para>
/// </summary>
public interface IStandSource
{
    /// <summary>Whether the division names a source at all: without one there is nothing to offer an update from.</summary>
    bool HasSource { get; }

    /// <summary>
    /// The stands of one airport, with every line of the file that was left out and why. Never an exception for a source that
    /// fails: <see cref="StandSourceAnswer.Outcome"/> says which of the ways of having no stands this is.
    /// </summary>
    Task<StandSourceAnswer> GetAsync(string airportIcao, CancellationToken cancellationToken = default);
}

/// <summary>What came of asking the source. A value and not a sentence: whoever shows it has the words.</summary>
public enum StandSourceOutcome
{
    /// <summary>The file was read. It may still hold no stand, when every line of it was left out.</summary>
    Read,

    /// <summary>The file is there and says nothing: no stand, and no line left out.</summary>
    Empty,

    /// <summary>The source answered that it has no file for this airport.</summary>
    NoFile,

    /// <summary>The source could not be asked, or answered with an error: nothing is known, and asking again may help.</summary>
    NotReachable,

    /// <summary>The answer is over the limits of a stand file. None of it is given: half a list would look like stands withdrawn.</summary>
    TooLarge,

    /// <summary>The division names no source.</summary>
    NoSource,

    /// <summary>What was asked is not the code of an airport; nothing was called.</summary>
    NotAnAirport,
}

/// <summary>The answer about one airport. Both lists are empty unless <paramref name="Outcome"/> is <see cref="StandSourceOutcome.Read"/>.</summary>
/// <param name="Outcome">Which answer this is.</param>
/// <param name="Stands">The stands, in the order of the file, each name once.</param>
/// <param name="LeftOut">The lines that gave no stand, in the order of the file.</param>
public sealed record StandSourceAnswer(
    StandSourceOutcome Outcome,
    IReadOnlyList<SourceStand> Stands,
    IReadOnlyList<LeftOutStandLine> LeftOut)
{
    /// <summary>An answer with no list to give.</summary>
    public static StandSourceAnswer Without(StandSourceOutcome outcome) => new(outcome, [], []);
}

/// <summary>One stand as the source has it: a name and a position, and nothing about who may use it.</summary>
/// <param name="Name">Upper case.</param>
/// <param name="Latitude">Decimal degrees, north positive.</param>
/// <param name="Longitude">Decimal degrees, east positive.</param>
public sealed record SourceStand(string Name, double Latitude, double Longitude);

/// <summary>Why a line gave no stand.</summary>
public enum StandLineProblem
{
    /// <summary>It does not have the four fields of a stand.</summary>
    NotAStand,

    /// <summary>The name is empty.</summary>
    NoName,

    /// <summary>It carries the code of another airport.</summary>
    OtherAirport,

    /// <summary>The position cannot be read, or is not a place on the earth.</summary>
    BadPosition,

    /// <summary>A line above it already gave a stand with this name, whatever the case: the first one is kept.</summary>
    RepeatedName,
}

/// <summary>A line of the file that gave no stand.</summary>
/// <param name="Number">Its number in the file, from 1.</param>
/// <param name="Text">What it says, without the spaces around it, for whoever corrects it at the source.</param>
/// <param name="Problem">Why it was left out.</param>
public sealed record LeftOutStandLine(int Number, string Text, StandLineProblem Problem);
