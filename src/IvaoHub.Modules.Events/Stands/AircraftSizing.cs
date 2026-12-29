using FluentValidation;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Modules.Events.Data;
using IvaoHub.Modules.Events.Staff;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>The size of an aircraft type, and whether it is only the estimate from its wake category.</summary>
public sealed record AircraftSizeAnswer(StandSize Size, bool Estimated);

/// <summary>
/// How large an aircraft is (design of phase 8, §2.4). The hub does not know its wingspan: it estimates the letter from the wake
/// category, which goes by the weight, and the staff correct the types where the two part ways — a type may be of the medium category
/// and wider than a stand of size C. Whoever shows an estimate says it is one.
/// </summary>
public sealed class AircraftSizing(EventsDbContext database, IAircraftTypeDirectory aircraft)
{
    /// <summary>The estimate of a wake category; none for one that is not known.</summary>
    public static StandSize? Estimate(string? wakeCategory) => wakeCategory switch
    {
        "L" => StandSize.B,
        "M" => StandSize.C,
        "H" => StandSize.E,
        "J" => StandSize.F,
        _ => null,
    };

    /// <summary>The estimates of these types alone, by upper case code; one without a wake category is absent.</summary>
    public async Task<IReadOnlyDictionary<string, StandSize>> EstimatesAsync(IReadOnlyCollection<string> types, CancellationToken cancellationToken)
    {
        var categories = await aircraft.WakeCategoriesAsync(types, cancellationToken);

        return categories
            .Select(type => (type.Key, Size: Estimate(type.Value)))
            .Where(type => type.Size is not null)
            .ToDictionary(type => type.Key, type => type.Size!.Value, StringComparer.Ordinal);
    }

    /// <summary>The sizes of these types, by upper case code: the staff's where they wrote one, else the estimate; one with neither is absent.</summary>
    public async Task<IReadOnlyDictionary<string, AircraftSizeAnswer>> OfAsync(IReadOnlyCollection<string> types, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(types);

        var wanted = types.Select(type => type.Trim().ToUpperInvariant()).Distinct(StringComparer.Ordinal).ToList();
        var sizes = (await EstimatesAsync(wanted, cancellationToken))
            .ToDictionary(type => type.Key, type => new AircraftSizeAnswer(type.Value, Estimated: true), StringComparer.Ordinal);

        foreach (var written in await database.AircraftSizes.AsNoTracking().Where(size => wanted.Contains(size.AircraftIcao)).ToListAsync(cancellationToken))
        {
            sizes[written.AircraftIcao] = new AircraftSizeAnswer(written.Size, Estimated: false);
        }

        return sizes;
    }
}

/// <summary>The size of a type as its list and its form show it, with what the hub would estimate without it.</summary>
public sealed record AircraftSizeDto(
    long Id,
    Department OwnerDepartment,
    string AircraftIcao,
    StandSize Size,
    StandSize? Estimate,
    DateTime UpdatedAt,
    DateTime RowVersion);

/// <summary>What a client may set on the size of a type.</summary>
public sealed record AircraftSizeWriteDto(string AircraftIcao, StandSize? Size, DateTime RowVersion);

public sealed class AircraftSizeWriteDtoValidator : AbstractValidator<AircraftSizeWriteDto>
{
    public AircraftSizeWriteDtoValidator()
    {
        RuleFor(size => size.AircraftIcao).NotEmpty().WithMessage("errors.required");
        RuleFor(size => size.Size).NotNull().WithMessage("errors.required").IsInEnum().WithMessage("errors.required");
    }
}

/// <summary>
/// The sizes of the aircraft through the CRUD engine, read with <c>EventGates.View</c> and written with <c>EventGates.Edit</c> on the base
/// department. A size has no FIR, so whoever holds the area on one FIR alone does not reach it (design of phase 8, §4).
/// </summary>
public static class AircraftSizeEndpoints
{
    public const string Pattern = "/api/events/aircraft-sizes";

    public static IEndpointRouteBuilder MapAircraftSizeEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        app.MapCrud<AircraftSize, AircraftSizeDto, AircraftSizeDto, AircraftSizeWriteDto>(Pattern, options =>
        {
            options.PermissionArea = EventsPermissions.GatesArea;
            options.Name = "EventAircraftSizes";
            options.ContextType = typeof(EventsDbContext);

            options.DefaultOrder = size => size.AircraftIcao;
            options.Sortable.Add(nameof(AircraftSize.AircraftIcao));
            options.Sortable.Add(nameof(AircraftSize.Size));
            options.SearchFields.Add(size => size.AircraftIcao);

            options.ToList = size => ToDto(size, estimate: null);
            options.ToListPage = PageAsync;
            options.ToDetail = size => ToDto(size, estimate: null);
            options.ToDetailPage = async (size, services, cancellationToken) => (await PageAsync([size], services, cancellationToken)).Single();
            options.Apply = (payload, size) =>
            {
                size.AircraftIcao = payload.AircraftIcao.Trim().ToUpperInvariant();
                size.Size = payload.Size ?? default;
                size.RowVersion = payload.RowVersion;
            };
            options.BeforeSave = async (size, saving) =>
            {
                if (!SlotValues.IsAircraftType(size.AircraftIcao)
                    || (await saving.Services.GetRequiredService<IAircraftTypeDirectory>().UnknownAsync([size.AircraftIcao], saving.CancellationToken)).Count > 0)
                {
                    return EventChildren.Refusal("aircraftIcao", "events:errors.aircraftUnknown");
                }

                return await saving.Database.Set<AircraftSize>()
                    .AnyAsync(other => other.AircraftIcao == size.AircraftIcao && other.Id != size.Id, saving.CancellationToken)
                    ? EventChildren.Refusal("aircraftIcao", "events:errors.aircraftSizeTwice")
                    : null;
            };
        });

        return app;
    }

    private static async Task<IReadOnlyList<AircraftSizeDto>> PageAsync(
        IReadOnlyList<AircraftSize> sizes,
        IServiceProvider services,
        CancellationToken cancellationToken)
    {
        var estimates = await services.GetRequiredService<AircraftSizing>()
            .EstimatesAsync([.. sizes.Select(size => size.AircraftIcao)], cancellationToken);

        return [.. sizes.Select(size => ToDto(size, estimates.TryGetValue(size.AircraftIcao, out var estimate) ? estimate : null))];
    }

    private static AircraftSizeDto ToDto(AircraftSize size, StandSize? estimate) => new(
        size.Id,
        size.OwnerDepartment,
        size.AircraftIcao,
        size.Size,
        estimate,
        size.UpdatedAt,
        size.RowVersion);
}
