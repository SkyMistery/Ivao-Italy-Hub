using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http.Resilience;

namespace IvaoHub.Core.Services;

/// <summary>What every client of the core that calls an outside service has in common, written once.</summary>
public static class OutboundClient
{
    /// <summary>What the hub calls itself: its own name and where its code is, never a person's nor an installation's.</summary>
    public const string UserAgent = "IvaoDivisionHub/1.0 (+https://github.com/SkyMistery/Ivao-Italy-Hub)";

    /// <summary>
    /// How long one call may take, retries and body included. The resilience handler's own total, thirty seconds, ends when the
    /// headers arrive; the body is read behind it, and without this a service that hangs halfway through one was waited for
    /// ever. At least thirty seconds are left for the body: the largest answer the hub reads, the airports of the world, is
    /// about 14 MB (note 2026-12-29-il-limite-di-una-chiamata-esterna).
    /// </summary>
    public static readonly TimeSpan Limit = TimeSpan.FromSeconds(60);

    /// <summary>
    /// The standard resilience handler and <see cref="Limit"/> behind it: the one way a client of the core gets either. The
    /// order is the point, because the handler sets the client's own timeout to infinite: a timeout written before it is lost.
    /// </summary>
    public static IHttpStandardResiliencePipelineBuilder AddOutboundResilience(
        this IHttpClientBuilder client,
        Action<HttpStandardResilienceOptions>? configure = null)
    {
        ArgumentNullException.ThrowIfNull(client);

        var pipeline = client.AddStandardResilienceHandler(configure ?? (_ => { }));
        client.ConfigureHttpClient(http => http.Timeout = Limit);

        return pipeline;
    }
}
