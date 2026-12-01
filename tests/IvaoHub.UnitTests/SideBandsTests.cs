using System.Text.Json.Nodes;
using IvaoHub.Core.Content;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// The side bands in the model (design 14 §5.2–§5.3, PR 7.5a): a section of the first level with a <c>region</c>, checked
/// from a closed set like the layouts and the grounds, holding data blocks only, in one column, and only where the caller
/// says a body may have bands — the save of a page.
/// </summary>
public sealed class SideBandsTests
{
    private static readonly BlockDocumentWalker Walker = new(["it", "en"]);

    private static readonly string[] Known = ["text", "calendar", "newsList"];

    /// <summary>The data blocks among <see cref="Known"/>, as a page's save passes them.</summary>
    private static readonly string[] Data = ["calendar", "newsList"];

    [Theory]
    [InlineData("\"start\"")]
    [InlineData("\"end\"")]
    [InlineData("null")]
    public void APageTakesABandOnEitherSideAndAnAbsentRegionIsThePage(string region)
    {
        var body = JsonNode.Parse($$"""
        {
          "schemaVersion": 1,
          "sections": [
            { "id": "page", "blocks": [ { "id": "t", "type": "text" } ] },
            { "id": "band", "region": {{region}}, "layout": "stacked", "background": "muted",
              "blocks": [ { "id": "c", "type": "calendar", "renderMode": "live" }, { "id": "n", "type": "newsList" } ] }
          ]
        }
        """);

        Assert.Empty(Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Theory]
    [InlineData("\"left\"")]
    [InlineData("\"Start\"")]
    [InlineData("\"\"")]
    [InlineData("1")]
    [InlineData("{ \"side\": \"start\" }")]
    public void ARegionOutsideTheSetIsRefused(string region)
    {
        var body = JsonNode.Parse($$"""
        { "schemaVersion": 1, "sections": [ { "id": "s", "region": {{region}}, "blocks": [] } ] }
        """);

        Assert.Equal(
            [new BlockDocumentError("errors.body.regionUnknown", "sections[0].region")],
            Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Fact]
    public void ARowIsNeverABand()
    {
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [ { "id": "s", "sections": [ { "id": "row", "region": "end",
            "blocks": [ { "id": "t", "type": "text" } ] } ] } ]
        }
        """);

        // Refused as a row, and only so: a section that is not a band does not have its blocks held to a band's rule.
        Assert.Equal(
            [new BlockDocumentError("errors.body.regionNotTopLevel", "sections[0].sections[0].region")],
            Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Fact]
    public void ABandIsOneColumnWithNoRowsInIt()
    {
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [
            { "id": "columns", "region": "start", "layout": "1/2+1/2", "blocks": [] },
            { "id": "rows", "region": "end", "blocks": [], "sections": [ { "id": "inner", "blocks": [] } ] },
            { "id": "empty-rows", "region": "end", "blocks": [], "sections": [] }
          ]
        }
        """);

        Assert.Equal(
            [
                new BlockDocumentError("errors.body.bandShape", "sections[0].layout"),
                new BlockDocumentError("errors.body.bandShape", "sections[1].sections"),
            ],
            Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Fact]
    public void ALayoutNobodyKnowsIsTheLayoutsRefusalNotTheBands()
    {
        var body = JsonNode.Parse("""
        { "schemaVersion": 1, "sections": [ { "id": "s", "region": "start", "layout": "4x1/4", "blocks": [] } ] }
        """);

        Assert.Equal(
            [new BlockDocumentError("errors.body.layoutUnknown", "sections[0].layout")],
            Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Fact]
    public void ABandHoldsDataBlocksOnly()
    {
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [ { "id": "s", "region": "end", "blocks": [
            { "id": "c", "type": "calendar" },
            { "id": "t", "type": "text", "props": { "kind": "data" } },
            { "id": "m", "type": "mystery" } ] } ]
        }
        """);

        // The text is refused by its kind and not by anything in its props; a type nobody registered is the envelope's
        // refusal, said once.
        Assert.Equal(
            [
                new BlockDocumentError("errors.body.bandOnlyData", "sections[0].blocks[1]"),
                new BlockDocumentError("errors.body.blockTypeUnknown", "sections[0].blocks[2]"),
            ],
            Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).Errors);
    }

    [Fact]
    public void ABodyThatMayNotHaveBandsRefusesOneWhateverItHolds()
    {
        // An event's description, a tour's briefing, a news item: the caller passes no band types.
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [
            { "id": "page", "blocks": [ { "id": "t", "type": "text" } ] },
            { "id": "band", "region": "start", "blocks": [ { "id": "c", "type": "calendar" } ] }
          ]
        }
        """);

        Assert.Equal(
            [new BlockDocumentError("errors.body.bandNotHere", "sections[1].region")],
            Walker.ValidateEnvelope(body, Known).Errors);
    }

    [Fact]
    public void ABodyWithoutBandsIsWhatItWasBefore()
    {
        // `schemaVersion` stays 1: a body written before the bands has none, valid with them allowed or not.
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [ { "id": "s", "layout": "1/2+1/2", "blocks": [ { "id": "t", "type": "text", "column": 1 } ],
            "sections": [ { "id": "row", "blocks": [ { "id": "c", "type": "calendar" } ] } ] } ]
        }
        """);

        Assert.True(Walker.ValidateEnvelope(body, Known).IsValid);
        Assert.True(Walker.ValidateEnvelope(body, Known, bandBlockTypes: Data).IsValid);
    }

    [Fact]
    public void ABandIsASectionEveryWalkAlreadySees()
    {
        var body = JsonNode.Parse("""
        {
          "schemaVersion": 1,
          "sections": [ { "id": "band", "region": "end", "background": "image", "mediaId": 7,
            "blocks": [ { "id": "c", "type": "calendar", "props": { "title": { "it": "Prossimi eventi", "en": "Next events" } } } ] } ]
        }
        """);

        Assert.Equal("sections[0].blocks[0]", Assert.Single(Walker.EnumerateBlocks(body)).Path);
        Assert.Contains("Next events", Walker.ExtractText(body, "en"), StringComparison.Ordinal);
        Assert.Equal(7, Assert.Single(Walker.MediaReferences(body)).Id);

        // And the region is no text of the page, like an alignment.
        Assert.DoesNotContain("end", Walker.ExtractText(body, "en").Split(' '));
    }

    [Fact]
    public void TheDataTypesAreTheRegistrysDataBlocks()
    {
        var registry = new BlockRegistry(CoreBlocks.All);

        Assert.Equal(
            CoreBlocks.All.Where(block => block.Kind == BlockKind.Data).Select(block => block.Type).Order(StringComparer.Ordinal),
            registry.DataTypes);
        Assert.Contains(CoreBlocks.Calendar, registry.DataTypes);
        Assert.DoesNotContain(CoreBlocks.Text, registry.DataTypes);
    }
}
