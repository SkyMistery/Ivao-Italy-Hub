using System.Net;
using System.Text;
using System.Text.Json;
using IvaoHub.Core.Translation;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// The client of Azure AI Translator, wired as the hub wires it (<see cref="TranslationServiceCollectionExtensions"/>), with the
/// network replaced by a double at the far end: nothing here, nor anywhere in the tests or in CI, calls Azure (design
/// <c>14-design-fase-7.md</c> §4.7). Above all: a call that fails is never sent again (§4.2).
/// </summary>
public sealed class AzureTranslatorTests
{
    [Fact]
    public async Task OneCallCarriesTheListAndTheAnswerKeepsItsOrder()
    {
        using var service = new ServiceDouble(HttpStatusCode.OK, """
            [{ "translations": [{ "text": "one", "to": "en" }] }, { "translations": [{ "text": "two", "to": "en" }] }]
            """);
        await using var provider = Provider(service);

        var translations = await provider.GetRequiredService<ITranslator>()
            .TranslateAsync("it", "en", TranslationFormat.Html, ["uno", "due"], TestContext.Current.CancellationToken);

        Assert.Equal(["one", "two"], translations);
        var request = Assert.Single(service.Requests);
        Assert.Equal(HttpMethod.Post, request.Method);
        Assert.Equal(
            "https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=it&to=en&textType=html",
            request.Uri);
        Assert.Equal("test-key", request.Key);
        Assert.Equal("test-region", request.Region);

        // The texts and nothing else (§4.5): no VID, no name, no row.
        using var body = JsonDocument.Parse(request.Body);
        Assert.Equal(["uno", "due"], body.RootElement.EnumerateArray().Select(text => text.GetProperty("Text").GetString()));
        Assert.All(body.RootElement.EnumerateArray(), text => Assert.Single(text.EnumerateObject()));
    }

    [Theory]
    [InlineData(HttpStatusCode.TooManyRequests)]
    [InlineData(HttpStatusCode.Forbidden)]
    [InlineData(HttpStatusCode.Unauthorized)]
    [InlineData(HttpStatusCode.InternalServerError)]
    [InlineData(HttpStatusCode.ServiceUnavailable)]
    public async Task AFaultIsUnavailableAtOnceAndNeverSentAgain(HttpStatusCode status)
    {
        using var service = new ServiceDouble(status, """{ "error": { "code": 429001, "message": "quota" } }""");
        await using var provider = Provider(service);

        await Assert.ThrowsAsync<TranslationUnavailableException>(() => provider.GetRequiredService<ITranslator>()
            .TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], TestContext.Current.CancellationToken));

        // The standard handler would retry a 429 or a 5xx three times; the translator's POST must go once.
        Assert.Single(service.Requests);
    }

    [Fact]
    public async Task AServiceThatCannotBeReachedIsUnavailableAndAskedOnce()
    {
        using var service = new ServiceDouble(new HttpRequestException("no route"));
        await using var provider = Provider(service);

        await Assert.ThrowsAsync<TranslationUnavailableException>(() => provider.GetRequiredService<ITranslator>()
            .TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], TestContext.Current.CancellationToken));

        Assert.Single(service.Requests);
    }

    [Theory]
    [InlineData("""[{ "translations": [{ "text": "one", "to": "en" }] }]""")]
    [InlineData("""[{ "translations": [] }, { "translations": [] }]""")]
    [InlineData("""{ "not": "a list" }""")]
    [InlineData("not json at all")]
    [InlineData("[null, null]")]
    [InlineData("""[{ "translations": [{ "text": null }] }, { "translations": null }]""")]
    public async Task AnAnswerThatIsNotOneTranslationPerTextIsUnavailable(string answer)
    {
        using var service = new ServiceDouble(HttpStatusCode.OK, answer);
        await using var provider = Provider(service);

        await Assert.ThrowsAsync<TranslationUnavailableException>(() => provider.GetRequiredService<ITranslator>()
            .TranslateAsync("it", "en", TranslationFormat.Plain, ["uno", "due"], TestContext.Current.CancellationToken));
    }

    [Fact]
    public async Task WithoutAKeyNothingIsSent()
    {
        using var service = new ServiceDouble(HttpStatusCode.OK, "[]");
        await using var provider = Provider(service, key: string.Empty);

        await Assert.ThrowsAsync<TranslationUnavailableException>(() => provider.GetRequiredService<ITranslator>()
            .TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], TestContext.Current.CancellationToken));

        Assert.Empty(service.Requests);
    }

    [Fact]
    public async Task AKeyWrittenAfterTheStartCountsWithoutARestart()
    {
        using var service = new ServiceDouble(HttpStatusCode.OK, """[{ "translations": [{ "text": "hello", "to": "en" }] }]""");
        var configuration = Configuration(key: string.Empty);
        await using var provider = Provider(service, configuration);
        var translator = provider.GetRequiredService<ITranslator>();

        await Assert.ThrowsAsync<TranslationUnavailableException>(() =>
            translator.TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], TestContext.Current.CancellationToken));
        Assert.Empty(service.Requests);

        // A file of secrets/ the hub reloads (reloadOnChange), here a provider told to load again.
        configuration["Translator:Key"] = "test-key";
        configuration.Reload();

        Assert.Equal(
            ["hello"],
            await translator.TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], TestContext.Current.CancellationToken));
        Assert.Single(service.Requests);
    }

    [Theory]
    [InlineData("key", "westeurope", null, true)]
    [InlineData("key", "global", null, true)]
    [InlineData("", "westeurope", null, false)]
    [InlineData("key", "", null, false)]
    [InlineData("  ", "westeurope", null, false)]
    [InlineData("key", "westeurope", "http://plain.example", false)]
    [InlineData("key", "westeurope", "not an address", false)]
    public void ATranslatorIsConfiguredWithAKeyARegionAndAnHttpsAddress(string key, string region, string? endpoint, bool expected)
    {
        var options = new TranslatorOptions { Key = key, Region = region, Endpoint = endpoint ?? TranslatorOptions.DefaultEndpoint };
        Assert.Equal(expected, options.IsConfigured);
    }

    private static ServiceProvider Provider(ServiceDouble service, string key = "test-key") =>
        Provider(service, Configuration(key));

    private static IConfigurationRoot Configuration(string key) =>
        new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Translator:Key"] = key,
                ["Translator:Region"] = "test-region",
            })
            .Build();

    private static ServiceProvider Provider(ServiceDouble service, IConfigurationRoot configuration)
    {
        var services = new ServiceCollection();
        services.AddSingleton<IConfiguration>(configuration);
        services.AddSingleton<ILoggerFactory>(NullLoggerFactory.Instance);
        services.AddSingleton(typeof(ILogger<>), typeof(NullLogger<>));
        services.AddTranslation();

        // The far end of the hub's own client, resilience included: only the network is a double.
        services.AddHttpClient<AzureTranslator>().ConfigurePrimaryHttpMessageHandler(() => service);
        return services.BuildServiceProvider();
    }

    /// <summary>The service: what it was sent, and one answer for every call.</summary>
    private sealed class ServiceDouble : HttpMessageHandler
    {
        private readonly HttpStatusCode _status;
        private readonly string _answer;
        private readonly Exception? _fault;

        public ServiceDouble(HttpStatusCode status, string answer)
        {
            _status = status;
            _answer = answer;
        }

        public ServiceDouble(Exception fault)
        {
            _answer = string.Empty;
            _fault = fault;
        }

        public List<SentRequest> Requests { get; } = [];

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Requests.Add(new SentRequest(
                request.Method,
                request.RequestUri!.AbsoluteUri,
                request.Headers.TryGetValues(AzureTranslator.KeyHeader, out var keys) ? keys.Single() : null,
                request.Headers.TryGetValues(AzureTranslator.RegionHeader, out var regions) ? regions.Single() : null,
                request.Content is null ? string.Empty : await request.Content.ReadAsStringAsync(cancellationToken)));

            if (_fault is not null)
            {
                throw _fault;
            }

            return new HttpResponseMessage(_status) { Content = new StringContent(_answer, Encoding.UTF8, "application/json") };
        }
    }

    private sealed record SentRequest(HttpMethod Method, string Uri, string? Key, string? Region, string Body);
}
