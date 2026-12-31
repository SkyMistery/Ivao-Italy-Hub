using IvaoHub.Core.Auth;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Localization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace IvaoHub.Modules.Events.Stands;

/// <summary>
/// The two verbs on the gates of one airport of an event (design of phase 8, §5.3, §6; 8.6): «Propose the gates» and «Confirm all»
/// (<see cref="GateProposals"/>). Whoever writes the gates there presses them — the one handler's answer, on the FIR of the airport —, and one
/// flight is confirmed by saving its gate, through the CRUD engine as any other. ⚠️ Neither answer names whoever booked.
/// </summary>
public static class GateProposalEndpoints
{
    public static IEndpointRouteBuilder MapGateProposalEndpoints(this IEndpointRouteBuilder app)
    {
        ArgumentNullException.ThrowIfNull(app);

        var airport = app.MapGroup($"{GateEndpoints.EventsPattern}/{{id:long}}/airports/{{icao}}")
            .WithTags("EventGates")
            .RequireAuthorization(EventsPermissions.GatesEdit);

        airport.MapPost("/propose", ProposeAsync)
            .WithName("EventsGatePropose")
            .Produces<GateProposalDto>()
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status409Conflict);

        airport.MapPost("/confirm", ConfirmAsync)
            .WithName("EventsGateConfirm")
            .Produces<GateConfirmedDto>()
            .ProducesValidationProblem()
            .Produces(StatusCodes.Status403Forbidden)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status409Conflict);

        return app;
    }

    /// <summary>The proposal, written; a 409 when somebody wrote one of the same gates in the same moment, and nothing of it is written.</summary>
    private static Task<IResult> ProposeAsync(
        long id,
        string icao,
        GateReading reading,
        StandAccess access,
        GateProposals proposals,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http) =>
        OnAirportAsync(id, icao, reading, access, proposals, currentUser, catalog, http, async airport =>
            Results.Ok(await proposals.ProposeAsync(airport, http.RequestAborted)));

    /// <summary>The proposals that were shown, confirmed; a 409 when they are no longer the same ones, and none of them is.</summary>
    private static Task<IResult> ConfirmAsync(
        long id,
        string icao,
        GateConfirmRequest request,
        GateReading reading,
        StandAccess access,
        GateProposals proposals,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http) =>
        OnAirportAsync(id, icao, reading, access, proposals, currentUser, catalog, http, async airport =>
            await proposals.ConfirmAsync(airport, request.Fingerprint, http.RequestAborted) is { } confirmed
                ? Results.Ok(confirmed)
                : GateEndpoints.Problem(StatusCodes.Status409Conflict, "events:errors.gateProposalsChanged", catalog, currentUser));

    /// <summary>
    /// The work on the gates of an airport whose gates are the reader's to write, in one snapshot committed when it is done. Asked of the FIR
    /// and not of <c>CanEdit</c>, which is no on an event over too: that one is refused with its reason.
    /// </summary>
    private static async Task<IResult> OnAirportAsync(
        long id,
        string icao,
        GateReading reading,
        StandAccess access,
        GateProposals proposals,
        ICurrentUser currentUser,
        LocaleCatalog catalog,
        HttpContext http,
        Func<GateAirportRead, Task<IResult>> work)
    {
        await using var transaction = await proposals.BeginAsync(http.RequestAborted);
        var (found, refusal) = await GateEndpoints.FindAirportAsync(id, icao, reading, currentUser, catalog, http);
        if (found is null)
        {
            return refusal!;
        }

        if (!await access.OnEventAsync(found.Event, found.Head.Fir, EventsPermissions.GatesEdit))
        {
            return GateEndpoints.Problem(StatusCodes.Status403Forbidden, CrudProblems.ForbiddenTitleKey, catalog, currentUser);
        }

        var answer = await work(found);
        await transaction.CommitAsync(http.RequestAborted);
        return answer;
    }
}
