using System.Net;
using System.Text;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Services;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http.Resilience;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>
/// Asking the division's source for the stands of an airport (phase 8, 8.2b), through the client the hub registers: which
/// address is called, which of the ways of having no stands is which, and <c>division.json → standData</c> at start-up. How a
/// file is read is <see cref="StandFileTests"/>'.
/// </summary>
public sealed class StandSourceTests
{
    private const string Url = "https://sector.example.org/files/{icao}.gts";

    private const string Line = "A1;XXAA;N010.30.00.000;E020.15.00.000;";

    /// <summary>A source that answers by the function it is given, and remembers what it was asked.</summary>
    private sealed class Sector(Func<CancellationToken, Task<HttpResponseMessage>> answer) : HttpMessageHandler
    {
        public List<string> Asked { get; } = [];

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Asked.Add(request.RequestUri!.AbsoluteUri);
            return answer(cancellationToken);
        }
    }

    private static Sector Answering(HttpStatusCode status, string body = "") => new(_ => Task.FromResult(
        new HttpResponseMessage(status) { Content = new StringContent(body, Encoding.UTF8, "text/plain") }));

    /// <summary>A body that sends its first line and then nothing more, as a connection that hangs does.</summary>
    private sealed class HangingContent : HttpContent
    {
        protected override Task SerializeToStreamAsync(Stream stream, TransportContext? context) =>
            SerializeToStreamAsync(stream, context, CancellationToken.None);

        protected override async Task SerializeToStreamAsync(Stream stream, TransportContext? context, CancellationToken cancellationToken)
        {
            await stream.WriteAsync(Encoding.UTF8.GetBytes(Line), cancellationToken);
            await Task.Delay(Timeout.Infinite, cancellationToken);
        }

        protected override bool TryComputeLength(out long length)
        {
            length = 0;
            return false;
        }
    }

    /// <summary>The source as <c>AddIvaoIntegration</c> wires it, with the network replaced and the waits shortened.</summary>
    private static ServiceProvider Host(HttpMessageHandler sector, string? url = Url, TimeSpan? timeout = null)
    {
        var services = new ServiceCollection();
        services.AddLogging();
        services.AddSingleton(Options.Create(new IvaoOAuthOptions { Authority = "https://api.example.org" }));
        services.AddSingleton(Options.Create(new DivisionOptions { StandData = new StandDataOptions { Url = url } }));
        services.AddIvaoIntegration();

        var client = services.AddHttpClient(nameof(IStandSource)).ConfigurePrimaryHttpMessageHandler(() => sector);
        if (timeout is { } limit)
        {
            client.ConfigureHttpClient(http => http.Timeout = limit);
        }

        services.Configure<HttpStandardResilienceOptions>(
            $"{nameof(IStandSource)}-standard",
            options => options.Retry.Delay = TimeSpan.FromMilliseconds(1));

        return services.BuildServiceProvider();
    }

    private static async Task<StandSourceAnswer> Ask(
        HttpMessageHandler sector,
        string icao = "XXAA",
        string? url = Url,
        TimeSpan? timeout = null)
    {
        await using var host = Host(sector, url, timeout);
        await using var scope = host.CreateAsyncScope();

        return await scope.ServiceProvider.GetRequiredService<IStandSource>().GetAsync(icao, TestContext.Current.CancellationToken);
    }

    [Theory]
    [InlineData("XXAA")]
    [InlineData(" xxaa ")]
    public async Task TheFileOfTheAirportIsAskedInLowerCase(string icao)
    {
        using var sector = Answering(HttpStatusCode.OK, Line);
        var answer = await Ask(sector, icao);

        Assert.Equal(StandSourceOutcome.Read, answer.Outcome);
        Assert.Equal("A1", Assert.Single(answer.Stands).Name);
        Assert.Equal(["https://sector.example.org/files/xxaa.gts"], sector.Asked);
    }

    [Theory]
    [InlineData("")]
    [InlineData("XXA")]
    [InlineData("XXAAA")]
    [InlineData("../a")]
    [InlineData("a/..")]
    [InlineData("XX?a")]
    [InlineData("XX%2")]
    [InlineData("XXA\u00C0")] // a letter, but not one of an airport's code
    [InlineData("XXAA\nXXBB")]
    public async Task WhatIsNotTheCodeOfAnAirportNeverReachesAnAddress(string icao)
    {
        using var sector = Answering(HttpStatusCode.OK, Line);

        Assert.Equal(StandSourceOutcome.NotAnAirport, (await Ask(sector, icao)).Outcome);
        Assert.Empty(sector.Asked);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    public async Task ADivisionWithoutASourceSaysSoAndCallsNobody(string? url)
    {
        using var sector = Answering(HttpStatusCode.OK, Line);
        await using var host = Host(sector, url);
        await using var scope = host.CreateAsyncScope();
        var source = scope.ServiceProvider.GetRequiredService<IStandSource>();

        Assert.False(source.HasSource);
        Assert.Equal(StandSourceOutcome.NoSource, (await source.GetAsync("XXAA", TestContext.Current.CancellationToken)).Outcome);
        Assert.Empty(sector.Asked);
    }

    [Theory]
    [InlineData(HttpStatusCode.NotFound, "404: Not Found", StandSourceOutcome.NoFile)]
    [InlineData(HttpStatusCode.Gone, "", StandSourceOutcome.NoFile)]
    [InlineData(HttpStatusCode.OK, "", StandSourceOutcome.Empty)]
    [InlineData(HttpStatusCode.Forbidden, "", StandSourceOutcome.NotReachable)]
    public async Task NoFileAnEmptyFileAndNoAnswerAreThreeAnswers(HttpStatusCode status, string body, StandSourceOutcome outcome)
    {
        using var sector = Answering(status, body);
        var answer = await Ask(sector);

        Assert.Equal(outcome, answer.Outcome);
        Assert.Empty(answer.Stands);
        Assert.Empty(answer.LeftOut);

        // An answer about the file is final: only a failure of the service is asked again.
        Assert.Single(sector.Asked);
    }

    [Fact]
    public async Task AServiceThatFailsIsAskedAgainAndThenIsNotReachable()
    {
        using var failing = Answering(HttpStatusCode.ServiceUnavailable);
        Assert.Equal(StandSourceOutcome.NotReachable, (await Ask(failing)).Outcome);
        Assert.True(failing.Asked.Count > 1);

        var calls = 0;
        using var recovering = new Sector(_ => Task.FromResult(++calls == 1
            ? new HttpResponseMessage(HttpStatusCode.ServiceUnavailable)
            : new HttpResponseMessage(HttpStatusCode.OK) { Content = new StringContent(Line) }));
        Assert.Equal(StandSourceOutcome.Read, (await Ask(recovering)).Outcome);
    }

    [Fact]
    public async Task AnAnswerOverTheLimitIsNotRead()
    {
        // One byte over, in a comment: without the limit this file is empty, and not too large.
        using var over = Answering(HttpStatusCode.OK, "//" + new string('x', AuroraStandSource.MaxBytes - 1));
        Assert.Equal(StandSourceOutcome.TooLarge, (await Ask(over)).Outcome);

        using var within = Answering(HttpStatusCode.OK, "//" + new string('x', AuroraStandSource.MaxBytes - 2));
        Assert.Equal(StandSourceOutcome.Empty, (await Ask(within)).Outcome);
    }

    [Fact]
    public async Task AFileThatStopsHalfwayIsNotReachable()
    {
        // The headers have come, so the resilience handler has done its part and its total no longer counts: the client's own
        // timeout is what ends this, and the line that did come is not given as if it were the file.
        using var sector = new Sector(_ => Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK) { Content = new HangingContent() }));

        Assert.Equal(StandSourceOutcome.NotReachable, (await Ask(sector, timeout: TimeSpan.FromMilliseconds(300))).Outcome);
    }

    [Fact]
    public async Task TheClientKeepsATimeoutOfItsOwn()
    {
        // The other half of the test above, which shortens it: the handler sets a client's timeout to infinite, and the
        // registration has to put it back after.
        using var sector = Answering(HttpStatusCode.OK);
        await using var host = Host(sector);
        using var http = host.GetRequiredService<IHttpClientFactory>().CreateClient(nameof(IStandSource));

        Assert.Equal(AuroraStandSource.Timeout, http.Timeout);
        Assert.Equal(AuroraStandSource.MaxBytes, http.MaxResponseContentBufferSize);
    }

    [Fact]
    public async Task TheCallersOwnCancellationIsStillTheirs()
    {
        using var sector = new Sector(async token =>
        {
            await Task.Delay(Timeout.Infinite, token);
            throw new InvalidOperationException("never");
        });
        await using var host = Host(sector);
        await using var scope = host.CreateAsyncScope();
        using var leaving = CancellationTokenSource.CreateLinkedTokenSource(TestContext.Current.CancellationToken);
        leaving.CancelAfter(TimeSpan.FromMilliseconds(100));

        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => scope.ServiceProvider.GetRequiredService<IStandSource>().GetAsync("XXAA", leaving.Token));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData(Url)]
    [InlineData("https://example.org/{icao}/{icao}.gts?raw=1")]
    public void AnAddressTheHubCanReadOrNoneAtAllPasses(string? url)
    {
        Assert.True(Validate(new StandDataOptions { Url = url }).Succeeded);
        Assert.True(Validate(null).Succeeded);
    }

    [Theory]
    [InlineData("https://example.org/stands.gts", "has no {icao}")]
    [InlineData("https://example.org/{ICAO}.gts", "has no {icao}, in lower case")]
    [InlineData("https://example.org/{fir}/{icao}.gts", "has a placeholder the hub does not know")]
    [InlineData("http://example.org/{icao}.gts", "is not an https address")]
    [InlineData("example.org/{icao}.gts", "is not an https address")]
    [InlineData("file:///srv/{icao}.gts", "is not an https address")]
    [InlineData("https://ada:hunter2@example.org/{icao}.gts", "carries a user name or a password")]
    public void AWrongAddressStopsTheStartAndSaysWhatIsWrong(string url, string problem)
    {
        var failure = Assert.Single(Validate(new StandDataOptions { Url = url }).Failures!);

        Assert.StartsWith("division.json: 'standData.url' " + problem, failure, StringComparison.Ordinal);
        Assert.DoesNotContain("hunter2", failure, StringComparison.Ordinal);
    }

    [Fact]
    public void TheValidatorIsOneOfTheStart()
    {
        using var sector = Answering(HttpStatusCode.OK);
        using var host = Host(sector);

        Assert.Contains(host.GetServices<IValidateOptions<DivisionOptions>>(), validator => validator is StandDataValidator);
    }

    [Theory]
    [InlineData("division.json", true)] // the only one that names a sector, its own
    [InlineData("division.example.json", false)] // what a fork copies
    [InlineData("division.xx.json", false)] // the fork test's division
    public void OnlyTheDivisionThatHasASectorNamesOne(string file, bool hasSource)
    {
        var path = Path.Combine(HubPaths.Resolve(AppContext.BaseDirectory).Root, "config", file);
        var division = new ConfigurationBuilder().AddJsonFile(path).Build().Get<DivisionOptions>()!;

        Assert.True(Validate(division.StandData).Succeeded);
        Assert.Equal(hasSource, division.StandData?.AddressOf("XXAA") is not null);
    }

    private static ValidateOptionsResult Validate(StandDataOptions? stands) =>
        new StandDataValidator().Validate(null, new DivisionOptions { StandData = stands });
}
