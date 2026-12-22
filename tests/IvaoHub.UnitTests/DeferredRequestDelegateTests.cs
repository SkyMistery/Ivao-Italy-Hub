using Microsoft.AspNetCore.Http;
using Xunit;

namespace IvaoHub.UnitTests;

/// <summary>The delegate built at its first call, when the first calls are more than one and when it cannot be built (issue #401).</summary>
public sealed class DeferredRequestDelegateTests
{
    /// <summary>A page asks for the same address twice at once: one builds, the others wait for it, all are answered.</summary>
    [Fact]
    public async Task FirstCallsInParallelBuildItOnceAndAreAllAnswered()
    {
        const int Calls = 8;
        var built = 0;
        var answered = 0;
        using var together = new Barrier(Calls);
        var endpoint = new DeferredRequestDelegate(() =>
        {
            Interlocked.Increment(ref built);

            // Long enough that every other call arrives while this one is still building.
            Thread.Sleep(100);
            return _ =>
            {
                Interlocked.Increment(ref answered);
                return Task.CompletedTask;
            };
        });

        await Task.WhenAll(Enumerable.Range(0, Calls).Select(_ => Task.Factory.StartNew(
            () =>
            {
                together.SignalAndWait();
                return endpoint.InvokeAsync(new DefaultHttpContext());
            },
            TestContext.Current.CancellationToken,
            TaskCreationOptions.LongRunning,
            TaskScheduler.Default).Unwrap()));

        Assert.Equal(1, built);
        Assert.Equal(Calls, answered);
    }

    /// <summary>A handler the framework refuses is refused at every call with the same reason, never built halfway.</summary>
    [Fact]
    public async Task ADelegateThatCannotBeBuiltFailsEveryCallWithTheSameReason()
    {
        var endpoint = new DeferredRequestDelegate(() => throw new InvalidOperationException("refused"));

        var first = await Assert.ThrowsAsync<InvalidOperationException>(() => endpoint.InvokeAsync(new DefaultHttpContext()));
        var second = await Assert.ThrowsAsync<InvalidOperationException>(() => endpoint.InvokeAsync(new DefaultHttpContext()));

        Assert.Equal("refused", first.Message);
        Assert.Equal("refused", second.Message);
        Assert.False(endpoint.IsBuilt);
    }
}
