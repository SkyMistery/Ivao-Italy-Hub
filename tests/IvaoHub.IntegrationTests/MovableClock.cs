using IvaoHub.Core.Services;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The clock of a host, which a test moves forward: the real time, plus how far it was moved.
/// <para>⚠️ It comes only with a host whose jobs are all paused, and that is why the constructor is private. The host's
/// scheduler follows the real time, but its jobs read this clock: one that fired while the clock was moved wrote its row of
/// <c>hub_jobs_log</c> hours in the future, in the database every class shares, and the next run of that job in another class
/// counted from there and found nothing (<see cref="TourTests"/>, 22 December 2026). A test that needs a job runs it itself.</para>
/// </summary>
internal sealed class MovableClock : IClock
{
    private MovableClock()
    {
    }

    public TimeSpan Offset { get; set; }

    public DateTime UtcNow => DateTime.UtcNow + Offset;

    /// <summary>The host of <paramref name="factory"/> with a clock of its own and none of its jobs running by itself.</summary>
    public static MovableClock In(HubWebApplicationFactory factory, out WebApplicationFactory<Program> host)
    {
        var clock = new MovableClock();
        host = factory.WithWebHostBuilder(builder => builder.ConfigureTestServices(services => services
            .AddSingleton<IClock>(clock)
            .PauseEveryJobBut([])));

        return clock;
    }
}
