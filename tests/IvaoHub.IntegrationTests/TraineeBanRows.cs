using IvaoHub.Modules.Training.Bans;
using IvaoHub.Modules.Training.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// A ban of a trainee written as the installation, past the API, in a scope of its own: after the newest ban of its member, as the
/// module gives one (<see cref="TrainingBans.BeforeGivingAsync"/>). The chain is unique on the member and the ban followed (issue #434),
/// so a second ban of the same member written with the column's default would be refused by the index.
/// </summary>
internal static class TraineeBanRows
{
    public static async Task<TraineeBan> AddAsync(
        IServiceProvider services,
        int vid,
        string reason,
        CancellationToken cancellationToken,
        DateTime? endsAt = null)
    {
        await using var scope = services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<TrainingDbContext>();
        var others = await database.TraineeBans.IgnoreQueryFilters().AsNoTracking().Where(row => row.Vid == vid).ToListAsync(cancellationToken);
        var ban = new TraineeBan { Vid = vid, Reason = reason, EndsAt = endsAt, FollowsBanId = TrainingBans.Newest(others) };
        database.TraineeBans.Add(ban);
        await database.SaveChangesAsync(cancellationToken);
        return ban;
    }
}
