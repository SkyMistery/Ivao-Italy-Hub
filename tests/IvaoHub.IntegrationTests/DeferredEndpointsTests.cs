using System.Reflection;
using IvaoHub.Core.Data;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The delegate of an endpoint is built at its first call (issue #401, note
/// 2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata). What that takes away is that the first request of a process
/// used to build them all, so a handler the framework cannot build broke everything at once and nobody could miss it: here
/// every one of the real host is built instead.
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed class DeferredEndpointsTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private HubWebApplicationFactory _factory = null!;

    public ValueTask InitializeAsync()
    {
        _factory = new HubWebApplicationFactory(mariaDb.ConnectionString);
        return ValueTask.CompletedTask;
    }

    public async ValueTask DisposeAsync() => await _factory.DisposeAsync();

    [Fact]
    public void TheRouteTableBuildsNoDelegateAndACallBuildsItsOwn()
    {
        var delegates = Handlers().Select(endpoint => endpoint.RequestDelegate?.Target).OfType<DeferredRequestDelegate>().ToList();
        Assert.NotEmpty(delegates);
        Assert.DoesNotContain(delegates, endpoint => endpoint.IsBuilt);

        var called = delegates[0].Build();

        Assert.Same(called, delegates[0].Build());
        Assert.Same(delegates[0], Assert.Single(delegates, endpoint => endpoint.IsBuilt));
    }

    /// <summary>Every handler, of the core and of the modules: one mapped some other way pays with the route table again.</summary>
    [Fact]
    public void EveryRouteHandlerWaitsForItsFirstCall()
    {
        var handlers = Handlers();

        // The core, the host and every module of the build, or the check below would pass on what it never saw.
        var seen = handlers.Select(endpoint => endpoint.Metadata.GetMetadata<MethodInfo>()!.DeclaringType!.Assembly).ToHashSet();
        Assert.Superset(
            IvaoHub.Web.Modules.All.Select(module => module.GetType().Assembly).Append(typeof(HubDbContext).Assembly).Append(typeof(Program).Assembly).ToHashSet(),
            seen);

        var eager = handlers
            .Where(endpoint => endpoint.RequestDelegate?.Target is not DeferredRequestDelegate)
            .Select(endpoint => endpoint.DisplayName);
        Assert.Empty(eager);
    }

    [Fact]
    public void EveryDelegateCanBeBuilt()
    {
        var refused = new List<string>();
        foreach (var endpoint in Handlers())
        {
            // One that is not deferred is the test above's to find.
            if (endpoint.RequestDelegate?.Target is not DeferredRequestDelegate deferred)
            {
                continue;
            }

            try
            {
                deferred.Build();
            }
            catch (Exception exception) when (exception is InvalidOperationException or NotSupportedException or ArgumentException)
            {
                refused.Add($"{endpoint.DisplayName}: {exception.Message}");
            }
        }

        Assert.Empty(refused);
    }

    /// <summary>The endpoints of the hub's own code: a library's (OpenAPI, the reader of development) are not ours to map.</summary>
    private List<RouteEndpoint> Handlers() =>
        [.. _factory.Services.GetRequiredService<EndpointDataSource>().Endpoints
            .OfType<RouteEndpoint>()
            .Where(endpoint => endpoint.Metadata.GetMetadata<MethodInfo>()?.DeclaringType?.Assembly.GetName().Name
                ?.StartsWith("IvaoHub.", StringComparison.Ordinal) == true)];
}
