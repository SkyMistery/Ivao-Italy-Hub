using IvaoHub.Core.Services;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http.Resilience;

namespace IvaoHub.Core.Translation;

/// <summary>
/// Wires the translation (design <c>14-design-fase-7.md</c> §4.2). Whether this installation offers it is decided when it is
/// asked — <see cref="TranslatorOptions.IsConfigured"/>, read by the endpoint and by <c>/api/me</c> — and never here: a test
/// host and a deployment add configuration sources after this method has run (as <c>AddIvaoIntegration</c> says), so a key
/// read at registration would be read too early. Without a key, nothing ever calls the service.
/// </summary>
public static class TranslationServiceCollectionExtensions
{
    public static IServiceCollection AddTranslation(this IServiceCollection services)
    {
        ArgumentNullException.ThrowIfNull(services);

        services.AddOptions<TranslatorOptions>().BindConfiguration(TranslatorOptions.SectionName);

        // The standard handler, as the weather and IVAO have it, for its timeouts and its circuit breaker; its retry is left to
        // the safe methods, and every call of the translator is a POST, so nothing is ever sent twice (§4.2: a translation sent
        // again spends the quota again).
        services.AddHttpClient<AzureTranslator>()
            .AddOutboundResilience(resilience => resilience.Retry.DisableForUnsafeHttpMethods());

        services.AddTransient<ITranslator>(provider => provider.GetRequiredService<AzureTranslator>());

        return services;
    }
}
