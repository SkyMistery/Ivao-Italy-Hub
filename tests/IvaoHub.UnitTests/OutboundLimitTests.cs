using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.RegularExpressions;
using IvaoHub.Core.Airspace;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Services;
using IvaoHub.Core.Translation;
using IvaoHub.Core.Weather;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http;
using Microsoft.Extensions.Http.Resilience;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// A call to an outside service ends, its body included (note 2026-12-29-il-limite-di-una-chiamata-esterna). The total of the
/// standard resilience handler stops counting when the headers arrive, and the handler sets the client's own timeout to
/// infinite: a service that hung halfway through a body was waited for ever, by every client of the core.
/// </summary>
public sealed partial class OutboundLimitTests
{
    private static readonly DateTime Now = new(2026, 12, 27, 8, 0, 0, DateTimeKind.Utc);

    /// <summary>Far above the shortened limit, far below the handler's thirty seconds: what ends a call here is the limit.</summary>
    private static readonly TimeSpan TooLong = TimeSpan.FromSeconds(10);

    private sealed class StubClock : IClock
    {
        public DateTime UtcNow => Now;
    }

    /// <summary>A service that sends its headers and the start of a body, and hangs there.</summary>
    private sealed class Hanging : HttpMessageHandler
    {
        public int Asked { get; private set; }

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Asked++;
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK) { Content = new HangingContent("[") });
        }
    }

    /// <summary>Every client of the core, wired as the hub wires it.</summary>
    private static ServiceCollection Core()
    {
        var services = new ServiceCollection();
        services.AddLogging();
        services.AddSingleton<IConfiguration>(new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>
        {
            ["Translator:Key"] = "test-key",
            ["Translator:Region"] = "test-region",
        }).Build());
        services.AddSingleton(Options.Create(new IvaoOAuthOptions
        {
            Authority = "https://api.example.org",
            ClientId = "test",
            ClientSecret = "test",
        }));
        services.AddSingleton(Options.Create(new DivisionOptions
        {
            StandData = new StandDataOptions { Url = "https://sector.example.org/{icao}.gts" },
        }));

        services.AddAirspace();
        services.AddWeather();
        services.AddIvaoIntegration();
        services.AddTranslation();
        return services;
    }

    /// <summary>The names of the clients the core registers, read from the registrations: a new one is here by itself.</summary>
    private static string[] Names() =>
    [
        .. Core()
            .Select(service => service.ImplementationInstance)
            .OfType<ConfigureNamedOptions<HttpClientFactoryOptions>>()
            .Select(options => options.Name)
            .OfType<string>()
            .Distinct(StringComparer.Ordinal)
            .Order(StringComparer.Ordinal),
    ];

    public static TheoryData<string> Clients => [.. Names()];

    /// <summary>The core with one client's network replaced and its limit shortened. Shortened here, so whether the client has the
    /// limit at all is <see cref="EveryClientHasTheOneLimitBehindTheHandlersTotal"/>'s to say.</summary>
    private static ServiceProvider Host(string name, Func<HttpMessageHandler> service)
    {
        var services = Core();
        services.AddHttpClient(name)
            .ConfigurePrimaryHttpMessageHandler(service)
            .ConfigureHttpClient(http => http.Timeout = TimeSpan.FromMilliseconds(300));
        return services.BuildServiceProvider();
    }

    /// <summary>One call of the client, and what it says when the service cannot be read: true when that is what it said.</summary>
    private static async Task<bool> SaysNoAnswer(string name, ServiceProvider provider, CancellationToken token)
    {
        using var http = provider.GetRequiredService<IHttpClientFactory>().CreateClient(name);
        using var cache = new MemoryCache(new MemoryCacheOptions());
        var tokens = new IvaoApiTokenProvider(
            http,
            provider.GetRequiredService<IOptions<IvaoOAuthOptions>>(),
            cache,
            NullLogger<IvaoApiTokenProvider>.Instance);

        switch (name)
        {
            case nameof(IFirBoundarySource):
                return (await new VatSpyFirBoundarySource(http, NullLogger<VatSpyFirBoundarySource>.Instance).GetAsync(token)).Count == 0;

            case nameof(NoaaWeatherClient):
                return (await new NoaaWeatherClient(http, new StubClock(), NullLogger<NoaaWeatherClient>.Instance)
                    .GetCurrentMetarsAsync(["LIRF"], token)).Count == 0;

            case nameof(VatsimMetarClient):
                return await new VatsimMetarClient(http, NullLogger<VatsimMetarClient>.Instance).GetMetarAsync("LIRF", Now, token) is null;

            case nameof(IStandSource):
                return (await ActivatorUtilities.CreateInstance<AuroraStandSource>(provider, http).GetAsync("XXAA", token)).Outcome
                    == StandSourceOutcome.NotReachable;

            case nameof(IvaoApiClient):
                // The member's own profile carries the member's token, so the call that hangs is the client's and not the token's.
                return await new IvaoApiClient(http, tokens, cache, IvaoNetworkPictureStore.None, NullLogger<IvaoApiClient>.Instance)
                    .GetMeAsync("a member's token", token) is null;

            case nameof(IvaoApiTokenProvider):
                // It throws, and IvaoApiClient, the only one that asks it, reads that as no answer.
                await Assert.ThrowsAnyAsync<OperationCanceledException>(() => tokens.GetTokenAsync(token));
                return true;

            case nameof(AzureTranslator):
                await Assert.ThrowsAsync<TranslationUnavailableException>(() => ActivatorUtilities
                    .CreateInstance<AzureTranslator>(provider, http)
                    .TranslateAsync("it", "en", TranslationFormat.Plain, ["ciao"], token));
                return true;

            default:
                throw new ArgumentOutOfRangeException(nameof(name), name, "A new client of the core: say here how it is called.");
        }
    }

    [Fact]
    public void TheClientsAreTheSevenOfTheCore() =>
        Assert.Equal(
            [
                nameof(AzureTranslator), nameof(IFirBoundarySource), nameof(IStandSource), nameof(IvaoApiClient),
                nameof(IvaoApiTokenProvider), nameof(NoaaWeatherClient), nameof(VatsimMetarClient),
            ],
            Names());

    [Theory]
    [MemberData(nameof(Clients))]
    public async Task ABodyThatHangsIsNoAnswer(string name)
    {
        using var service = new Hanging();
        await using var provider = Host(name, () => service);
        var token = TestContext.Current.CancellationToken;

        Assert.True(await SaysNoAnswer(name, provider, token).WaitAsync(TooLong, token));

        // Not asked again: the handler had its answer when the headers came.
        Assert.Equal(1, service.Asked);
    }

    [Fact]
    public async Task ABodyThatHangsOnARealConnectionIsNoAnswer()
    {
        // The double above is a body the client copies; this is the socket's, which is what a service that hangs leaves open.
        var token = TestContext.Current.CancellationToken;
        using var over = CancellationTokenSource.CreateLinkedTokenSource(token);
        using var listener = new TcpListener(IPAddress.Loopback, 0);
        listener.Start();

        var serving = Task.Run(
            async () =>
            {
                using var connection = await listener.AcceptTcpClientAsync(over.Token);
                var stream = connection.GetStream();
                _ = await stream.ReadAsync(new byte[4096], over.Token);
                await stream.WriteAsync(Encoding.ASCII.GetBytes("HTTP/1.1 200 OK\r\nContent-Length: 100\r\n\r\nLIRF"), over.Token);
                await Task.Delay(Timeout.Infinite, over.Token);
            },
            token);

        await using var provider = Host(nameof(VatsimMetarClient), () => new ToLoopback(((IPEndPoint)listener.LocalEndpoint).Port));
        Assert.True(await SaysNoAnswer(nameof(VatsimMetarClient), provider, token).WaitAsync(TooLong, token));

        // Still open: the client gave up, the service never closed.
        Assert.False(serving.IsCompleted);
        await over.CancelAsync();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => serving);
    }

    private sealed class ToLoopback(int port) : DelegatingHandler(new SocketsHttpHandler())
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            request.RequestUri = new Uri($"http://127.0.0.1:{port}{request.RequestUri!.PathAndQuery}");
            return base.SendAsync(request, cancellationToken);
        }
    }

    [Theory]
    [MemberData(nameof(Clients))]
    public async Task EveryClientHasTheOneLimitBehindTheHandlersTotal(string name)
    {
        // The limits as the hub has them. Until 29 December 2026 this test asked for an infinite timeout: the lines written
        // before the handler (sixty seconds for NOAA, fifteen for VATSIM, thirty for IVAO) were lost, and only the handler's
        // total counted (issue #325, item 1). It still does up to the headers; the limit is for what comes after them.
        await using var provider = Core().BuildServiceProvider();
        using var http = provider.GetRequiredService<IHttpClientFactory>().CreateClient(name);
        var handler = provider.GetRequiredService<IOptionsMonitor<HttpStandardResilienceOptions>>().Get($"{name}-standard");

        Assert.Equal(TimeSpan.FromSeconds(60), OutboundClient.Limit);
        Assert.Equal(OutboundClient.Limit, http.Timeout);
        Assert.Equal(TimeSpan.FromSeconds(30), handler.TotalRequestTimeout.Timeout);
    }

    [Fact]
    public void NoClientIsRegisteredWithoutTheLimit()
    {
        // The tests above see the clients of the four methods they call; this one sees a client registered anywhere else.
        var source = Path.Combine(HubPaths.Resolve(AppContext.BaseDirectory).Root, "src");
        var files = Directory.EnumerateFiles(source, "*.cs", SearchOption.AllDirectories)
            .Where(file => !file.Split(Path.DirectorySeparatorChar).Any(part => part is "bin" or "obj"))
            .Select(file => (Name: Path.GetFileName(file), Text: File.ReadAllText(file)))
            .ToArray();

        Assert.Equal(
            ["OutboundClient.cs"],
            files.Where(file => file.Text.Contains(".AddStandardResilienceHandler(", StringComparison.Ordinal)).Select(file => file.Name));
        Assert.Empty(files
            .Where(file => Registration().Count(file.Text) != Resilience().Count(file.Text))
            .Select(file => file.Name));
        Assert.Equal(Names().Length, files.Sum(file => Registration().Count(file.Text)));
    }

    [GeneratedRegex(@"\.AddHttpClient[<(]")]
    private static partial Regex Registration();

    [GeneratedRegex(@"\.AddOutboundResilience\(")]
    private static partial Regex Resilience();
}
