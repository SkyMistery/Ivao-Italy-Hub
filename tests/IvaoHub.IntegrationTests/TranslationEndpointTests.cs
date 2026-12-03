using System.Globalization;
using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Auth.Permissions;
using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Services;
using IvaoHub.Core.Translation;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// <c>POST /api/translate</c> (design <c>14-design-fase-7.md</c> §4.2–§4.3): with a key, a double of the translator answers and
/// nothing ever reaches Azure; without one, the address does not exist and <c>/api/me</c> says so. Who asks holds
/// <c>Content.Translate</c>, from their position or from a grant. VIDs 774001–774005; no row is written but the users and one
/// grant, which stay the same from run to run.
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed class TranslationEndpointTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private const int CoordinatorVid = 774001;
    private const int AdvisorVid = 774002;
    private const int MemberVid = 774003;
    private const int GrantedMemberVid = 774004;
    private const int SuperadminVid = 774005;

    private static readonly Uri Translate = new(TranslationEndpoints.Pattern, UriKind.Relative);
    private static readonly Uri Me = new("/api/me", UriKind.Relative);

    private readonly FakeTranslator _translator = new();
    private HubWebApplicationFactory _factory = null!;
    private WebApplicationFactory<Program> _withKey = null!;

    public async ValueTask InitializeAsync()
    {
        _factory = new HubWebApplicationFactory(mariaDb.ConnectionString);
        _withKey = WithKey(_factory);

        var token = TestContext.Current.CancellationToken;
        await SeedUserAsync(CoordinatorVid, "IT-EC", token);
        await SeedUserAsync(AdvisorVid, "IT-EA1", token);
        await SeedUserAsync(MemberVid, null, token);
        await SeedUserAsync(GrantedMemberVid, null, token);
        await SeedUserAsync(SuperadminVid, null, token, isSuperadmin: true);
        await GrantAsync(GrantedMemberVid, CorePermissions.ContentTranslate, Department.TD, token);
    }

    public async ValueTask DisposeAsync()
    {
        await _withKey.DisposeAsync();
        await _factory.DisposeAsync();
    }

    [Fact]
    public async Task TheTextsComeBackTranslatedInTheirOrder()
    {
        var token = TestContext.Current.CancellationToken;
        using var coordinator = await SignedInAsync(_withKey, CoordinatorVid, token);

        using var response = await coordinator.PostAsJsonAsync(
            Translate,
            new { from = "it", to = "en", format = "html", texts = new[] { "<p>uno</p>", "due", "tre" } },
            token);

        Assert.True(response.StatusCode == HttpStatusCode.OK, await response.Content.ReadAsStringAsync(token));
        var body = await response.Content.ReadFromJsonAsync<JsonElement>(token);
        Assert.Equal(
            ["[en]<p>uno</p>", "[en]due", "[en]tre"],
            body.GetProperty("texts").EnumerateArray().Select(text => text.GetString()));

        // One call for the whole list, with the two languages and the kind of text, and nothing about who asked (§4.5).
        var call = Assert.Single(_translator.Calls, call => call.Texts.Contains("due"));
        Assert.Equal(("it", "en", TranslationFormat.Html), (call.From, call.To, call.Format));
    }

    [Fact]
    public async Task TheStaffThatWritesHoldsItFromTheirPositionAndAnybodyElseByAGrant()
    {
        var token = TestContext.Current.CancellationToken;

        // The superadmin holds every permission, this one too, with no position and no grant.
        foreach (var vid in new[] { CoordinatorVid, AdvisorVid, GrantedMemberVid, SuperadminVid })
        {
            using var client = await SignedInAsync(_withKey, vid, token);
            using var allowed = await PlainAsync(client, "ciao", token);
            Assert.True(allowed.StatusCode == HttpStatusCode.OK, $"{vid}: {(int)allowed.StatusCode}");
        }

        // A member with nothing of the content: the door of the permission, before anything is checked.
        using var member = await SignedInAsync(_withKey, MemberVid, token);
        using var refused = await PlainAsync(member, "ciao", token);
        Assert.Equal(HttpStatusCode.Forbidden, refused.StatusCode);

        // And nobody signed in.
        using var anonymous = _withKey.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        anonymous.DefaultRequestHeaders.Add("X-Requested-With", "hub");
        using var unknown = await PlainAsync(anonymous, "ciao", token);
        Assert.Equal(HttpStatusCode.Unauthorized, unknown.StatusCode);
    }

    [Fact]
    public async Task ARequestOutsideTheRulesIsRefusedFieldByField()
    {
        var token = TestContext.Current.CancellationToken;
        using var coordinator = await SignedInAsync(_withKey, CoordinatorVid, token);
        var before = _translator.Calls.Count;

        using var response = await coordinator.PostAsJsonAsync(
            Translate,
            new { from = "xx", to = "xx", format = "markdown", texts = Array.Empty<string>() },
            token);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var errors = (await response.Content.ReadFromJsonAsync<JsonElement>(token)).GetProperty("errors");
        Assert.Contains(TranslationEndpoints.LocaleUnknownKey, Keys(errors, "from"));
        Assert.Contains(TranslationEndpoints.LocaleUnknownKey, Keys(errors, "to"));
        Assert.Contains(TranslationEndpoints.FormatUnknownKey, Keys(errors, "format"));
        Assert.Contains(TranslationEndpoints.NothingToTranslateKey, Keys(errors, "texts"));

        using var same = await coordinator.PostAsJsonAsync(
            Translate,
            new { from = "it", to = "it", format = "plain", texts = new[] { "ciao" } },
            token);
        Assert.Equal(HttpStatusCode.BadRequest, same.StatusCode);
        Assert.Contains(
            TranslationEndpoints.SameLocaleKey,
            Keys((await same.Content.ReadFromJsonAsync<JsonElement>(token)).GetProperty("errors"), "to"));

        Assert.Equal(before, _translator.Calls.Count);
    }

    [Fact]
    public async Task AFaultOfTheServiceIsA503InTheLanguageOfWhoeverAsked()
    {
        var token = TestContext.Current.CancellationToken;
        using var coordinator = await SignedInAsync(_withKey, CoordinatorVid, token);

        using var response = await PlainAsync(coordinator, FakeTranslator.Unavailable, token);

        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
        var problem = await response.Content.ReadFromJsonAsync<JsonElement>(token);
        // The coordinator has chosen no language, so they read the division's (`TestSignIn`): the one of the test
        // configuration, which is not the same on every machine.
        var language = _factory.Services.GetRequiredService<IOptions<DivisionOptions>>().Value.DefaultLocale;
        var expected = _factory.Services.GetRequiredService<LocaleCatalog>().Resolve(language, TranslationEndpoints.UnavailableKey);
        Assert.NotEqual(TranslationEndpoints.UnavailableKey, expected);
        Assert.Equal(expected, problem.GetProperty("title").GetString());
    }

    [Fact]
    public async Task WithoutAKeyTheAddressDoesNotExistAndTheBootstrapSaysSo()
    {
        var token = TestContext.Current.CancellationToken;

        // The bench has no key: the hub starts, and offers no translation.
        using var without = await SignedInAsync(_factory, CoordinatorVid, token);
        Assert.False((await without.GetFromJsonAsync<JsonElement>(Me, token)).GetProperty("translation").GetBoolean());
        using var missing = await PlainAsync(without, "ciao", token);
        Assert.Equal(HttpStatusCode.NotFound, missing.StatusCode);

        // A key without its region is a section filled in halfway: still nothing, and still a hub that starts.
        await using var halfway = _factory.WithWebHostBuilder(builder => builder.UseSetting("Translator:Key", "test-key"));
        using var half = await SignedInAsync(halfway, CoordinatorVid, token);
        Assert.False((await half.GetFromJsonAsync<JsonElement>(Me, token)).GetProperty("translation").GetBoolean());

        using var with = await SignedInAsync(_withKey, CoordinatorVid, token);
        Assert.True((await with.GetFromJsonAsync<JsonElement>(Me, token)).GetProperty("translation").GetBoolean());
    }

    [Fact]
    public async Task TheMembersLimitCountsTranslationsAndAnswers429()
    {
        var token = TestContext.Current.CancellationToken;
        const int limit = 2;
        await using var host = WithKey(_factory).WithWebHostBuilder(builder =>
            builder.UseSetting($"{MemberWriteLimitOptions.SectionName}:PermitLimit", limit.ToString(CultureInfo.InvariantCulture)));

        using var coordinator = await SignedInAsync(host, CoordinatorVid, token);
        for (var call = 0; call < limit; call++)
        {
            using var allowed = await PlainAsync(coordinator, "ciao", token);
            Assert.Equal(HttpStatusCode.OK, allowed.StatusCode);
        }

        using var refused = await PlainAsync(coordinator, "ciao", token);
        Assert.Equal(HttpStatusCode.TooManyRequests, refused.StatusCode);
    }

    private WebApplicationFactory<Program> WithKey(WebApplicationFactory<Program> factory) =>
        factory.WithWebHostBuilder(builder =>
        {
            // Words that are not a key: the double answers, and nothing in this class ever calls the service.
            builder.UseSetting("Translator:Key", "test-key");
            builder.UseSetting("Translator:Region", "test-region");
            builder.ConfigureTestServices(services =>
            {
                services.RemoveAll<ITranslator>();
                services.AddSingleton<ITranslator>(_translator);
            });
        });

    private static async Task<HttpResponseMessage> PlainAsync(HttpClient client, string text, CancellationToken cancellationToken) =>
        await client.PostAsJsonAsync(Translate, new { from = "it", to = "en", format = "plain", texts = new[] { text } }, cancellationToken);

    private static IEnumerable<string?> Keys(JsonElement errors, string field) =>
        errors.TryGetProperty(field, out var keys) ? keys.EnumerateArray().Select(key => key.GetString()) : [];

    private static async Task<HttpClient> SignedInAsync(WebApplicationFactory<Program> host, int vid, CancellationToken cancellationToken)
    {
        var client = host.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false, HandleCookies = true });
        client.DefaultRequestHeaders.Add("X-Requested-With", "hub");
        using var signIn = await client.PostAsync(
            new Uri($"{TestSignInStartupFilter.Path}?vid={vid}", UriKind.Relative),
            content: null,
            cancellationToken);
        signIn.EnsureSuccessStatusCode();
        return client;
    }

    private async Task SeedUserAsync(int vid, string? position, CancellationToken cancellationToken, bool isSuperadmin = false)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        var clock = scope.ServiceProvider.GetRequiredService<IClock>();

        var user = await database.Users.FirstOrDefaultAsync(row => row.Vid == vid, cancellationToken);
        if (user is null)
        {
            user = new HubUser { Vid = vid, CreatedAt = clock.UtcNow };
            database.Users.Add(user);
        }

        user.FirstName = "Test";
        user.LastName = "Translation";
        user.IsSuperadmin = isSuperadmin;
        user.IsStaff = position is not null;
        user.SecurityStamp = SuperadminService.NewStamp();
        user.UpdatedAt = clock.UtcNow;

        if (position is not null
            && !await database.UserStaffPositions.AnyAsync(row => row.Vid == vid && row.Position == position, cancellationToken))
        {
            var parsed = StaffRoleMap.Parse(position, "IT", new HashSet<string>());
            database.UserStaffPositions.Add(new UserStaffPosition
            {
                Vid = vid,
                Position = position,
                Department = parsed?.Department,
                Level = parsed?.Level,
                Fir = parsed?.Fir,
                SyncedAt = clock.UtcNow,
            });
        }

        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task GrantAsync(int vid, string permission, Department department, CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();

        if (!await database.UserGrants.AnyAsync(grant => grant.Vid == vid && grant.Value == permission, cancellationToken))
        {
            database.UserGrants.Add(new UserGrant
            {
                Vid = vid,
                Kind = GrantKind.Permission,
                Value = permission,
                Department = department,
                Effect = GrantEffect.Grant,
                Reason = "test",
            });
            await database.SaveChangesAsync(cancellationToken);
        }
    }

    /// <summary>The double of the service: "[to]" before every text, or the fault, for the text that asks for it.</summary>
    private sealed class FakeTranslator : ITranslator
    {
        public const string Unavailable = "the service is down";

        private readonly List<Call> _calls = [];

        public IReadOnlyList<Call> Calls
        {
            get
            {
                lock (_calls)
                {
                    return [.. _calls];
                }
            }
        }

        public Task<IReadOnlyList<string>> TranslateAsync(
            string from,
            string to,
            TranslationFormat format,
            IReadOnlyList<string> texts,
            CancellationToken cancellationToken)
        {
            lock (_calls)
            {
                _calls.Add(new Call(from, to, format, [.. texts]));
            }

            if (texts.Contains(Unavailable))
            {
                throw new TranslationUnavailableException("Down, as the test wants.");
            }

            return Task.FromResult<IReadOnlyList<string>>([.. texts.Select(text => $"[{to}]{text}")]);
        }
    }

    private sealed record Call(string From, string To, TranslationFormat Format, IReadOnlyList<string> Texts);
}
