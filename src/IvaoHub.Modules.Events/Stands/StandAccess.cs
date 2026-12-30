using IvaoHub.Core.Auth;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Modules;
using IvaoHub.Modules.Events.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// What the reader may do with the stands of an airport, and with its gates at an event, before there is a row to ask about (design of phase 8, §4): the one handler is
/// asked on a stand as it would be — in the care of the module's base department, with the FIR the directory gives the airport —, never a
/// rule of its own.
/// </summary>
public sealed class StandAccess(
    EventsDbContext database,
    ModuleRegistry modules,
    IAirportDirectory airports,
    IAuthorizationService authorization,
    ICurrentUser currentUser,
    IHttpContextAccessor http)
{
    /// <summary>The airport as the core knows it, or none.</summary>
    public async Task<AirportDto?> AirportAsync(string? icao, CancellationToken cancellationToken)
    {
        var code = StandValues.Name(icao);
        return (await airports.FindAsync([code], cancellationToken)).GetValueOrDefault(code);
    }

    /// <summary>Whether the reader holds a permission on the stands of an airport of this FIR; none is an airport the network gives no FIR.</summary>
    public Task<bool> OnFirAsync(string? fir, string permission)
    {
        var stand = new AirportStand { Fir = fir };
        (stand.OwnerDepartment, stand.OwnerDepartmentMask) = Care();
        return AllowsAsync(stand, permission);
    }

    /// <summary>
    /// Whether the reader may write every stand of an airport at once: on the FIR the network gives it now, and on the one its stands
    /// were written with, when the network has moved it since — a write of them all moves them too.
    /// </summary>
    public async Task<bool> MayWriteAllAsync(AirportDto airport, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        foreach (var fir in (await WrittenFirsAsync(airport, cancellationToken)).Append(airport.Fir).Distinct(StringComparer.OrdinalIgnoreCase))
        {
            if (!await OnFirAsync(fir, EventsPermissions.GatesEdit))
            {
                return false;
            }
        }

        return true;
    }

    /// <summary>The FIRs the stands of an airport are written with: the airport's, unless the network has moved it since.</summary>
    public async Task<IReadOnlyList<string?>> WrittenFirsAsync(AirportDto airport, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(airport);

        return await database.Stands.AsNoTracking()
            .Where(stand => stand.AirportIcao == airport.Icao)
            .Select(stand => stand.Fir)
            .Distinct()
            .ToListAsync(cancellationToken);
    }

    /// <summary>Whether the reader holds a permission on the sizes of the aircraft, which have no FIR.</summary>
    public Task<bool> OnSizesAsync(string permission)
    {
        var size = new AircraftSize();
        (size.OwnerDepartment, size.OwnerDepartmentMask) = Care();
        return AllowsAsync(size, permission);
    }

    /// <summary>
    /// Whether the reader holds a permission on the gates of an event at an airport of this FIR (8.4), before there is a gate to ask about:
    /// the one handler is asked on one as it would be, in the event's care and scope.
    /// </summary>
    public Task<bool> OnEventAsync(Event row, string? fir, string permission)
    {
        ArgumentNullException.ThrowIfNull(row);

        return AllowsAsync(
            new EventStandAssignment
            {
                EventId = row.Id,
                Fir = fir,
                OwnerDepartment = row.OwnerDepartment,
                OwnerDepartmentMask = row.OwnerDepartmentMask,
            },
            permission);
    }

    /// <summary>
    /// Whether the reader reaches the gates of an event at all, as its ATC is reached (note 2026-11-01-l-atc-di-un-solo-evento): the view held
    /// without a scope — the staff of a FIR too, who then read their airports alone —, or on this event.
    /// </summary>
    public async Task<bool> ReachesEventAsync(Event row) =>
        currentUser.HasUnscoped(EventsPermissions.GatesView) || await AllowsAsync(row, EventsPermissions.GatesView);

    /// <summary>Whether the reader holds a permission on this row.</summary>
    public async Task<bool> AllowsAsync(IOwnedByDepartment row, string permission) =>
        http.HttpContext?.User is { } reader && (await authorization.AuthorizeAsync(reader, row, permission)).Succeeded;

    /// <summary>The care the interceptor gives every row of the module that has no event.</summary>
    private (Department Owner, int Mask) Care()
    {
        var department = modules.BaseDepartmentOf(typeof(EventsDbContext)) ?? default;
        return (department, DepartmentMask.Of(department));
    }
}
