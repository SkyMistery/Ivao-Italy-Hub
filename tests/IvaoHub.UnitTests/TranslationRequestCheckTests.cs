using IvaoHub.Core.Translation;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// The refusals of <c>POST /api/translate</c> (design <c>14-design-fase-7.md</c> §4.3): the languages of the division, a format
/// the service knows, a list that is neither empty nor larger than one call of the service takes.
/// </summary>
public sealed class TranslationRequestCheckTests
{
    private static readonly string[] Locales = ["it", "en"];

    [Theory]
    [InlineData("plain")]
    [InlineData("html")]
    public void ARequestInsideTheRulesPasses(string format)
    {
        Assert.True(TranslationEndpoints.Check(new("it", "en", format, ["ciao", "mondo"]), Locales).IsEmpty);
    }

    [Fact]
    public void ALanguageOutsideTheDivisionIsRefusedOnItsField()
    {
        var refusals = TranslationEndpoints.Check(new("fr", "de", "plain", ["salut"]), Locales);

        Assert.Equal([TranslationEndpoints.LocaleUnknownKey], refusals.Errors["from"]);
        Assert.Equal([TranslationEndpoints.LocaleUnknownKey], refusals.Errors["to"]);
    }

    [Fact]
    public void TheSameLanguageTwiceIsRefused()
    {
        var refusals = TranslationEndpoints.Check(new("en", "en", "plain", ["hello"]), Locales);

        Assert.Equal([TranslationEndpoints.SameLocaleKey], refusals.Errors["to"]);
    }

    [Theory]
    [InlineData("markdown")]
    [InlineData("HTML")]
    [InlineData("")]
    public void AnotherFormatIsRefused(string format)
    {
        var refusals = TranslationEndpoints.Check(new("it", "en", format, ["ciao"]), Locales);

        Assert.Equal([TranslationEndpoints.FormatUnknownKey], refusals.Errors["format"]);
    }

    [Fact]
    public void NothingToTranslateIsRefused()
    {
        Assert.Equal(
            [TranslationEndpoints.NothingToTranslateKey],
            TranslationEndpoints.Check(new("it", "en", "plain", []), Locales).Errors["texts"]);
        Assert.Equal(
            [TranslationEndpoints.NothingToTranslateKey],
            TranslationEndpoints.Check(new("it", "en", "plain", null!), Locales).Errors["texts"]);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void AnEmptyTextIsRefused(string empty)
    {
        var refusals = TranslationEndpoints.Check(new("it", "en", "plain", ["ciao", empty]), Locales);

        Assert.Equal([TranslationEndpoints.TextEmptyKey], refusals.Errors["texts"]);
    }

    [Fact]
    public void TheSizesOfOneCallOfTheServiceAreTheLimits()
    {
        var many = Enumerable.Repeat("a", TranslationEndpoints.MaxTexts).ToList();
        Assert.True(TranslationEndpoints.Check(new("it", "en", "plain", many), Locales).IsEmpty);
        Assert.Equal(
            [TranslationEndpoints.TooManyTextsKey],
            TranslationEndpoints.Check(new("it", "en", "plain", [.. many, "a"]), Locales).Errors["texts"]);

        var half = new string('a', TranslationEndpoints.MaxCharacters / 2);
        Assert.True(TranslationEndpoints.Check(new("it", "en", "plain", [half, half]), Locales).IsEmpty);
        Assert.Equal(
            [TranslationEndpoints.TooLongKey],
            TranslationEndpoints.Check(new("it", "en", "plain", [half, half, "a"]), Locales).Errors["texts"]);
    }
}
