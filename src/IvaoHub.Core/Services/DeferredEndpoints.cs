using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

// ⚠️ The root namespace, not the folder's, and on purpose: an extension method of an enclosing namespace is found before
// one a using brings in, so every MapGet, MapPost, MapPut and MapDelete written under IvaoHub.* is one of these, and an
// endpoint is written exactly as ASP.NET's own documentation writes it. DeferredEndpointsTests finds one that is not.
namespace IvaoHub;

/// <summary>
/// The verbs of the minimal API, with the delegate of each endpoint built at its first call instead of with the route
/// table (issue #401, note 2026-12-22-i-delegati-degli-endpoint-alla-prima-chiamata).
/// </summary>
/// <remarks>
/// <para>ASP.NET builds the route table inside the first request of the process, and with it compiles the delegate of
/// <b>every</b> endpoint, some four hundred, to answer one. On a host that stops the hub every minute each visitor who
/// wakes it paid for all of them.</para>
/// <para>Only the compiling waits. The metadata of every endpoint is still read with the table, by the framework's own
/// code: what is authorised, limited and described in the OpenAPI document does not change.</para>
/// </remarks>
public static class DeferredEndpoints
{
    public static RouteHandlerBuilder MapGet(this IEndpointRouteBuilder endpoints, string pattern, Delegate handler) =>
        Map(endpoints, pattern, handler, HttpMethods.Get);

    public static RouteHandlerBuilder MapPost(this IEndpointRouteBuilder endpoints, string pattern, Delegate handler) =>
        Map(endpoints, pattern, handler, HttpMethods.Post);

    public static RouteHandlerBuilder MapPut(this IEndpointRouteBuilder endpoints, string pattern, Delegate handler) =>
        Map(endpoints, pattern, handler, HttpMethods.Put);

    public static RouteHandlerBuilder MapDelete(this IEndpointRouteBuilder endpoints, string pattern, Delegate handler) =>
        Map(endpoints, pattern, handler, HttpMethods.Delete);

    private static RouteHandlerBuilder Map(IEndpointRouteBuilder endpoints, string pattern, Delegate handler, string method) =>
        RouteHandlerServices.Map(
            endpoints,
            pattern,
            handler,
            [method],
            RequestDelegateFactory.InferMetadata,
            static (route, options, metadata) => new RequestDelegateResult(
                new DeferredRequestDelegate(() => RequestDelegateFactory.Create(route, options, metadata).RequestDelegate).InvokeAsync,
                metadata?.EndpointMetadata ?? []));
}

/// <summary>The delegate of one endpoint, built once, by the first request that needs it.</summary>
public sealed class DeferredRequestDelegate(Func<RequestDelegate> build)
{
    private readonly Lazy<RequestDelegate> _built = new(build);

    public bool IsBuilt => _built.IsValueCreated;

    /// <summary>
    /// Builds it now, if nobody has yet. A handler the framework refuses only while it builds the delegate throws here:
    /// the test that calls this on every endpoint is what stops one before a visitor finds it.
    /// </summary>
    public RequestDelegate Build() => _built.Value;

    public Task InvokeAsync(HttpContext context) => Build()(context);
}
