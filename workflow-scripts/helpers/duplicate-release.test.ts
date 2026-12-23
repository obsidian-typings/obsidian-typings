/**
 * @file
 *
 * Tests that a commit already being released, or already released, is recognized.
 */

// eslint-disable-next-line import-x/no-extraneous-dependencies -- Deliberately the ROOT package's vitest, which runs this file; see `scripts/vitest-config.ts`.
import {
  describe,
  expect,
  it,
  vi
} from 'vitest';

import {
  findReleaseTagOfCommit,
  findUnfinishedReleaseRun,
  hasReleaseTag
} from './duplicate-release.ts';

const SHA = '0d475f37a7a2710ea4a7ad1b9cfef4e4b1825747';
const OTHER_SHA = '0123456789abcdef0123456789abcdef01234567';
const RUN_URL = 'https://github.com/obsidian-typings/obsidian-typings/actions/runs/1';

function answerRun(displayTitle: string, status: string): () => Promise<string> {
  return () => Promise.resolve(JSON.stringify([{ displayTitle, status, url: RUN_URL }]));
}

describe('findReleaseTagOfCommit', () => {
  it('finds the tag whose commit sits on top of the released one', async () => {
    const output = `obsidian-public-1.15.1-v1.8.0 ${OTHER_SHA}\nobsidian-public-1.16.2-v1.1.0 ${SHA}\n`;
    await expect(findReleaseTagOfCommit(SHA, () => Promise.resolve(output))).resolves.toBe('obsidian-public-1.16.2-v1.1.0');
  });

  it('answers null when no release was made from the commit', async () => {
    // A lightweight tag has nothing to dereference, so its parent is blank.
    const output = `obsidian-public-1.15.1-v1.8.0 ${OTHER_SHA}\nobsidian-lightweight \n`;
    await expect(findReleaseTagOfCommit(SHA, () => Promise.resolve(output))).resolves.toBeNull();
    await expect(findReleaseTagOfCommit(SHA, () => Promise.resolve(''))).resolves.toBeNull();
  });
});

describe('findUnfinishedReleaseRun', () => {
  it.each(['queued', 'pending', 'in_progress'])('finds a run of the same commit that is %s', async (status) => {
    const releaseRun = await findUnfinishedReleaseRun(SHA, answerRun(`Publish Release ${SHA}`, status));
    expect(releaseRun?.url).toBe(RUN_URL);
  });

  it('ignores a completed run, and a run of another commit', async () => {
    await expect(findUnfinishedReleaseRun(SHA, answerRun(`Publish Release ${SHA}`, 'completed'))).resolves.toBeNull();
    await expect(findUnfinishedReleaseRun(SHA, answerRun(`Publish Release ${OTHER_SHA}`, 'in_progress'))).resolves.toBeNull();
  });
});

describe('hasReleaseTag', () => {
  it('asks origin for the branch\'s own release tags', async () => {
    const run = vi.fn(() => Promise.resolve(`${SHA}\trefs/tags/obsidian-public-1.16.2-v1.1.0\n`));

    await expect(hasReleaseTag({ channel: 'public', obsidianVersion: '1.16.2' }, run)).resolves.toBe(true);
    expect(run).toHaveBeenCalledWith(['git', 'ls-remote', '--tags', 'origin', 'refs/tags/obsidian-public-1.16.2-v*']);
  });

  it('answers false when origin has none', async () => {
    await expect(hasReleaseTag({ channel: 'public', obsidianVersion: '1.16.2' }, () => Promise.resolve(''))).resolves.toBe(false);
  });
});
