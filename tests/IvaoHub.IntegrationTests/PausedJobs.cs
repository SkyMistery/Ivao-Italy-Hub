using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Quartz;
using Quartz.Impl.Matchers;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// Pauses the jobs of a test's host while the host starts, but the ones the test keeps. A host runs its jobs by itself at
/// their hour, like production, and its rows go into the one database every test class shares.
/// </summary>
internal static class PausedJobs
{
    /// <summary>
    /// To be called in <c>ConfigureTestServices</c>: registered after the application's own services, it finds the jobs of every
    /// module, and runs before the scheduler starts, which waits for the application to have started.
    /// </summary>
    public static IServiceCollection PauseEveryJobBut(this IServiceCollection services, IReadOnlyCollection<string> kept) =>
        services.AddHostedService(provider => new PauseAtStart(provider.GetRequiredService<ISchedulerFactory>(), kept));

    private sealed class PauseAtStart(ISchedulerFactory schedulers, IReadOnlyCollection<string> kept) : IHostedService
    {
        public async Task StartAsync(CancellationToken cancellationToken)
        {
            var scheduler = await schedulers.GetScheduler(cancellationToken);
            foreach (var key in await scheduler.GetJobKeys(GroupMatcher<JobKey>.AnyGroup(), cancellationToken))
            {
                if (!kept.Contains(key.Name))
                {
                    await scheduler.PauseJob(key, cancellationToken);
                }
            }
        }

        public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    }
}
