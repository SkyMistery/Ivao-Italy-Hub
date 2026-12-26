import { expect, test, vi } from 'vitest';

import { loadOnce } from './loadOnce';

test('a piece is asked for once, whoever asks', async () => {
  const load = vi.fn(() => Promise.resolve('writer'));
  const piece = loadOnce(load);

  const [first, second] = await Promise.all([piece(), piece()]);
  await piece();

  expect(first).toBe('writer');
  expect(second).toBe('writer');
  expect(load).toHaveBeenCalledTimes(1);
});

test('a piece that did not arrive is asked for again by the next one', async () => {
  const load = vi
    .fn<() => Promise<string>>()
    .mockRejectedValueOnce(new Error('the network is gone'))
    .mockResolvedValueOnce('writer');
  const piece = loadOnce(load);

  await expect(piece()).rejects.toThrow('the network is gone');
  await expect(piece()).resolves.toBe('writer');
  expect(load).toHaveBeenCalledTimes(2);
});
