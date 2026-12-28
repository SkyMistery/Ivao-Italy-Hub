namespace IvaoHub.Core.Services;

/// <summary>What every client of the core that knocks on a public service says of itself, written once.</summary>
public static class OutboundClient
{
    /// <summary>What the hub calls itself: its own name and where its code is, never a person's nor an installation's.</summary>
    public const string UserAgent = "IvaoDivisionHub/1.0 (+https://github.com/SkyMistery/Ivao-Italy-Hub)";
}
