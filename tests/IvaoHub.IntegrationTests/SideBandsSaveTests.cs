using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Nodes;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Content;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The side bands through the save of a content row (design 14 §5.3, PR 7.5a): the server holds the region to the set it
/// shares by hand with <c>REGIONS</c> in <c>web/src/blocks/envelope.ts</c>, and only the save of a page passes the data
/// blocks a band may hold. VID 787101; the rows are the web team's, under a shelf of this class, with slugs of their own,
/// because the database is shared with every other class.
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed class SideBandsSaveTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private const int SuperadminVid = 787101;

    private HubWebApplicationFactory _factory = null!;
    private HttpClient _client = null!;
    private long _shelf;

    public async ValueTask InitializeAsync()
    {
        _factory = new HubWebApplicationFactory(mariaDb.ConnectionString);
        var token = TestContext.Current.CancellationToken;
        _shelf = await TestShelf.SeedAsync(_factory, "test-shelf-side-bands", token);
        await SeedSuperadminAsync(token);

        _client = _factory.CreateApiClient();
        await _factory.SignInAsync(_client, SuperadminVid, token);
    }

    public async ValueTask DisposeAsync()
    {
        _client.Dispose();
        await _factory.DisposeAsync();
    }

    [Fact]
    public async Task APageKeepsItsBandsAndPublishesThem()
    {
        var token = TestContext.Current.CancellationToken;

        // Both regions the browser offers, one by one, and the absence it writes for the page: the day the client grows a
        // third and the server does not, it is the new one that fails here.
        foreach (var region in new[] { "\"start\"", "\"end\"", "null" })
        {
            using var saved = await SaveAsync(ContentKind.Page, Banded(region, "calendar"), token);
            Assert.True(saved.StatusCode == HttpStatusCode.Created, await saved.Content.ReadAsStringAsync(token));
        }

        using var created = await SaveAsync(ContentKind.Page, Banded("\"end\"", "calendar"), token);
        var id = (await created.Content.ReadFromJsonAsync<JsonElement>(token)).GetProperty("id").GetInt64();

        // The region is on the row as it was written, and the page goes online with it: publication walks a band like
        // any other section.
        await using (var scope = _factory.Services.CreateAsyncScope())
        {
            var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
            var body = await database.Contents.IgnoreQueryFilters()
                .Where(row => row.Id == id)
                .Select(row => row.BodyJson)
                .FirstAsync(token);
            Assert.Equal("end", JsonNode.Parse(body)!["sections"]![1]!["region"]!.GetValue<string>());
        }

        using var published = await SendAsync(
            HttpMethod.Post,
            $"{ContentEndpoints.Pattern}/{id}/publish",
            new { changelog = (string?)null },
            token);
        Assert.True(published.StatusCode == HttpStatusCode.OK, await published.Content.ReadAsStringAsync(token));
    }

    [Fact]
    public async Task ARegionTheServerDoesNotKnowIsRefusedWhereItIs()
    {
        var token = TestContext.Current.CancellationToken;

        using var refused = await SaveAsync(ContentKind.Page, Banded("\"left\"", "calendar"), token);

        Assert.Equal(["errors.body.regionUnknown"], await ErrorsAsync(refused, "body.sections[1].region", token));
    }

    [Fact]
    public async Task ABandOfAPageHoldsDataBlocksOnly()
    {
        var token = TestContext.Current.CancellationToken;

        using var refused = await SaveAsync(ContentKind.Page, Banded("\"start\"", "text"), token);

        Assert.Equal(["errors.body.bandOnlyData"], await ErrorsAsync(refused, "body.sections[1].blocks[0]", token));
    }

    [Theory]
    [InlineData(ContentKind.News)]
    [InlineData(ContentKind.Document)]
    public async Task OnlyAPageHasBands(ContentKind kind)
    {
        var token = TestContext.Current.CancellationToken;

        using var refused = await SaveAsync(kind, Banded("\"end\"", "calendar"), token);

        Assert.Equal(["errors.body.bandNotHere"], await ErrorsAsync(refused, "body.sections[1].region", token));

        // And the same body without its band is saved: what is refused is the band, nothing else of it.
        using var saved = await SaveAsync(kind, Banded("null", "calendar"), token);
        Assert.True(saved.StatusCode == HttpStatusCode.Created, await saved.Content.ReadAsStringAsync(token));
    }

    [Fact]
    public async Task APagesTemplateHoldsABandLikeAnySection()
    {
        var token = TestContext.Current.CancellationToken;

        using var saved = await SaveAsync(ContentKind.Page, Banded("\"start\"", "calendar", required: true), token, isTemplate: true);

        Assert.True(saved.StatusCode == HttpStatusCode.Created, await saved.Content.ReadAsStringAsync(token));
    }

    /// <summary>A body with a section of the page and a second section in <paramref name="region"/> holding one block.</summary>
    private static string Banded(string region, string type, bool required = false) => $$"""
    {
      "schemaVersion": 1,
      "sections": [
        { "id": "page", "blocks": [ { "id": "t", "type": "text",
          "props": { "markdown": { "it": "Il testo della pagina.", "en": "The text of the page." } } } ] },
        { "id": "band", "region": {{region}}, "background": "muted", "required": {{(required ? "true" : "false")}},
          "blocks": [ { "id": "b", "type": "{{type}}", "renderMode": "live", "props": {} } ] }
      ]
    }
    """;

    private Task<HttpResponseMessage> SaveAsync(
        ContentKind kind,
        string body,
        CancellationToken cancellationToken,
        bool isTemplate = false) =>
        SendAsync(
            HttpMethod.Post,
            ContentEndpoints.Pattern,
            new
            {
                kind = kind.ToString(),
                slug = $"band-{Guid.NewGuid():N}"[..20],
                ownerDepartment = nameof(Department.WD),
                visibility = nameof(Visibility.Public),
                isTemplate,
                title = new Dictionary<string, string> { ["it"] = "Fasce", ["en"] = "Bands" },
                summary = (Dictionary<string, string>?)null,
                seo = (Dictionary<string, object>?)null,
                body = JsonNode.Parse(body),
                schemaVersion = 1,
                rowVersion = "0001-01-01T00:00:00",
                parentId = kind == ContentKind.Page && !isTemplate ? _shelf : (long?)null,
            },
            cancellationToken);

    /// <summary>The keys refused at one path, after checking that the save was refused at all.</summary>
    private static async Task<string[]> ErrorsAsync(HttpResponseMessage refused, string path, CancellationToken cancellationToken)
    {
        Assert.True(refused.StatusCode == HttpStatusCode.BadRequest, await refused.Content.ReadAsStringAsync(cancellationToken));

        var errors = (await refused.Content.ReadFromJsonAsync<JsonElement>(cancellationToken)).GetProperty("errors");
        return errors.TryGetProperty(path, out var keys)
            ? [.. keys.EnumerateArray().Select(key => key.GetString()!)]
            : [];
    }

    private async Task<HttpResponseMessage> SendAsync(
        HttpMethod method,
        string path,
        object payload,
        CancellationToken cancellationToken)
    {
        using var request = new HttpRequestMessage(method, new Uri(path, UriKind.Relative));
        request.Content = JsonContent.Create(payload, payload.GetType());
        request.Headers.Add("X-Requested-With", "hub");
        return await _client.SendAsync(request, cancellationToken);
    }

    private async Task SeedSuperadminAsync(CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        var clock = scope.ServiceProvider.GetRequiredService<IClock>();

        var user = await database.Users.FirstOrDefaultAsync(row => row.Vid == SuperadminVid, cancellationToken);
        if (user is null)
        {
            user = new HubUser { Vid = SuperadminVid, CreatedAt = clock.UtcNow };
            database.Users.Add(user);
        }

        user.FirstName = "Test";
        user.LastName = "User";
        user.IsSuperadmin = true;
        user.SecurityStamp = SuperadminService.NewStamp();
        user.UpdatedAt = clock.UtcNow;

        await database.SaveChangesAsync(cancellationToken);
    }
}
