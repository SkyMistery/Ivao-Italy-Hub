/**
 * A piece of the bundle asked for once, and the same promise for whoever asks after (design of phase 7, §3.9): two imports
 * in flight at once let the test runner hand the second one a module still being read.
 *
 * ⚠️ Until it fails. A piece that did not arrive — the network gone, a deploy that replaced the files under an open page,
 * a test that ended before it came — leaves no promise behind, so the next one to ask tries again instead of getting the
 * same refusal forever. Whoever asks handles the refusal (`BodyEditor`: the page only picks, as on a locked body).
 */
export function loadOnce<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | undefined;
  return () =>
    (pending ??= load().catch((error: unknown) => {
      pending = undefined;
      throw error;
    }));
}
