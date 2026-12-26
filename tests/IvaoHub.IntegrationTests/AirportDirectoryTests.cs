using IvaoHub.Core.Data;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Xunit;

namespace IvaoHub.IntegrationTests;

/// <summary>
/// The FIR of an airport in the core's directory (phase 8.2a, note <c>decisions/2026-12-26-il-fir-di-un-aeroporto.md</c>):
/// the centre the network puts it under, from the search and from the find, and nothing when the network does not say it.
/// <para>The one airport and the one tower written here have codes that begin with X, which is no ICAO region, and every
/// test takes them back.</para>
/// </summary>
[Collection(MariaDbCollection.Name)]
public sealed class AirportDirectoryTests(MariaDbFixture mariaDb) : IAsyncLifetime
{
    private const string WithoutCentre = "XAF1";
    private const string TowerWithoutCentre = "XAF1_TWR";

    private HubWebApplicationFactory _factory = null!;

    public async ValueTask InitializeAsync()
    {
        var token = TestContext.Current.CancellationToken;
        _factory = new HubWebApplicationFactory(mariaDb.ConnectionString, useIvaoFixtures: true);

        await using (var scope = _factory.Services.CreateAsyncScope())
        {
            await scope.ServiceProvider.GetRequiredService<RefDataSyncJob>().RunAsync(token);
        }

        await RemoveAsync(token);
        await AddAsync(token);
    }

    public async ValueTask DisposeAsync()
    {
        await RemoveAsync(CancellationToken.None);
        await _factory.DisposeAsync();
    }

    [Fact]
    public async Task TheSearchAndTheFindSayTheFirOfAnAirport()
    {
        var token = TestContext.Current.CancellationToken;
        await using var scope = _factory.Services.CreateAsyncScope();
        var directory = scope.ServiceProvider.GetRequiredService<IAirportDirectory>();

        var found = await directory.FindAsync(["lirf", "LIMC", "LFPG"], token);
        Assert.Equal("LIRR", found["LIRF"].Fir);
        Assert.Equal("LIMM", found["LIMC"].Fir);
        Assert.Equal("LFFF", found["LFPG"].Fir);

        // The same answer, whole, from the field that offers airports while somebody types.
        Assert.Equal(found["LIRF"], Assert.Single(await directory.SearchAsync("LIRF", 20, token)));
    }

    [Fact]
    public async Task AnAirportWithoutACentreHasNoFir()
    {
        var token = TestContext.Current.CancellationToken;
        await using var scope = _factory.Services.CreateAsyncScope();
        var directory = scope.ServiceProvider.GetRequiredService<IAirportDirectory>();

        // The airport is answered all the same: only its FIR is missing.
        Assert.Null((await directory.FindAsync([WithoutCentre], token))[WithoutCentre].Fir);
        Assert.Null(Assert.Single(await directory.SearchAsync(WithoutCentre, 20, token)).Fir);
    }

    [Fact]
    public async Task AnAirportAndItsPositionsAreOfTheSameFir()
    {
        // The two directories answer one question: a FIR team that may write a position of an airport may write a row of
        // that airport, and nobody limited by FIR may write either where the network says none.
        var token = TestContext.Current.CancellationToken;
        await using var scope = _factory.Services.CreateAsyncScope();

        var positions = (await scope.ServiceProvider.GetRequiredService<IAtcPositionDirectory>().OfDivisionAsync(token))
            .Where(position => position.AirportIcao is not null)
            .ToList();
        var airports = await scope.ServiceProvider.GetRequiredService<IAirportDirectory>()
            .FindAsync([.. positions.Select(position => position.AirportIcao!)], token);

        Assert.Contains(positions, position => position.Callsign == "LIRF_TWR");
        Assert.Contains(positions, position => position.Callsign == TowerWithoutCentre);
        Assert.All(positions, position => Assert.Equal(position.Fir, airports[position.AirportIcao!].Fir));
    }

    private async Task AddAsync(CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();
        var now = scope.ServiceProvider.GetRequiredService<IClock>().UtcNow;

        database.IvaoAirports.Add(new IvaoAirport
        {
            Icao = WithoutCentre,
            Name = "An airport the network puts under no centre",
            CountryId = scope.ServiceProvider.GetRequiredService<IOptions<DivisionOptions>>().Value.CountryId,
            Latitude = 42,
            Longitude = 12,
            SyncedAt = now,
        });
        database.IvaoAtcPositions.Add(new IvaoAtcPosition
        {
            Callsign = TowerWithoutCentre,
            PositionType = "TWR",
            AirportIcao = WithoutCentre,
            Name = "Its tower",
            SyncedAt = now,
        });

        await database.SaveChangesAsync(cancellationToken);
    }

    private async Task RemoveAsync(CancellationToken cancellationToken)
    {
        await using var scope = _factory.Services.CreateAsyncScope();
        var database = scope.ServiceProvider.GetRequiredService<HubDbContext>();

        database.IvaoAtcPositions.RemoveRange(
            await database.IvaoAtcPositions.Where(position => position.Callsign == TowerWithoutCentre).ToListAsync(cancellationToken));
        database.IvaoAirports.RemoveRange(
            await database.IvaoAirports.Where(airport => airport.Icao == WithoutCentre).ToListAsync(cancellationToken));
        await database.SaveChangesAsync(cancellationToken);
    }
}
