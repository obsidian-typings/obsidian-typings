/**
 * @file
 *
 * Tests for whom a release thanks, and for the refusal of a release that leaves somebody out.
 */

import { noopAsync } from '@mnaoumov/typescript-lib/function';
// eslint-disable-next-line import-x/no-extraneous-dependencies -- Deliberately the ROOT package's vitest, which runs this file; see `scripts/vitest-config.ts`.
import {
  describe,
  expect,
  it
} from 'vitest';

import type { ChangelogEntry } from './changelog.ts';
import type { CreditsByCommit } from './contributor-credits.ts';

import {
  assertContributorsCredited,
  readContributorCredits
} from './contributor-credits.ts';

const REPO = 'https://github.com/obsidian-typings/obsidian-typings';
const CREDIT = { author: 'contributor', number: 154, url: `${REPO}/pull/154` };

interface FakePullRequest {
  readonly isBot?: boolean;
  readonly login: string;
  readonly mergeCommit: string;
  readonly number: number;
}

/**
 * Reads the credits of a linear history, newest commit first, whose repository has the given merged pull requests.
 */
async function read(entries: readonly ChangelogEntry[], pullRequests: readonly FakePullRequest[]): Promise<CreditsByCommit> {
  const hashes = entries.map((entry) => entry.commitHash);

  return await readContributorCredits({
    entries,
    gitRange: 'base..HEAD',
    repositoryUrl: REPO,
    async run(command) {
      await noopAsync();

      if (command[0] === 'git') {
        const isFirstParentRead = command.includes('--first-parent');
        return hashes.map((hash, index) => isFirstParentRead ? hash : `${hash} ${hashes[index + 1] ?? 'base'}`).join('\n');
      }

      if (command[1] === 'api') {
        throw new Error('A workflow token has no login.');
      }

      return JSON.stringify(pullRequests.map((pullRequest) => ({
        // eslint-disable-next-line camelcase -- GitHub's own field name.
        author: { is_bot: pullRequest.isBot ?? false, login: pullRequest.login },
        mergeCommit: { oid: pullRequest.mergeCommit },
        number: pullRequest.number,
        url: `${REPO}/pull/${String(pullRequest.number)}`
      })));
    }
  });
}

describe('readContributorCredits', () => {
  it('credits the landing that is the merge commit of a pull request', async () => {
    const credits = await read(
      [{ commitHash: 'b', subject: 'fix: a correction' }, { commitHash: 'a', subject: 'feat: type the options' }],
      [{ login: 'contributor', mergeCommit: 'a', number: 154 }]
    );

    expect([...credits]).toEqual([['a', [CREDIT]]]);
  });

  it.each(['feat: type the options (#154)', 'feat: type the options re #154'])('credits a pull request carried from the sibling branch: %s', async (subject) => {
    const credits = await read([{ commitHash: 'a', subject }], [{ login: 'contributor', mergeCommit: 'elsewhere', number: 154 }]);

    expect([...credits]).toEqual([['a', [CREDIT]]]);
  });

  it('credits a pull request once, on the landing that merged it', async () => {
    const credits = await read(
      [{ commitHash: 'b', subject: 'fix: correct the options re #154' }, { commitHash: 'a', subject: 'feat: type the options (#154)' }],
      [{ login: 'contributor', mergeCommit: 'a', number: 154 }]
    );

    expect([...credits]).toEqual([['a', [CREDIT]]]);
  });

  it('leaves out bots and the releasing maintainer, however their pull requests landed', async () => {
    const credits = await read(
      [
        { commitHash: 'd', subject: 'chore: carried from a bot (#4)' },
        { commitHash: 'c', subject: 'feat: carried from the maintainer (#3)' },
        { commitHash: 'b', subject: 'chore: a bot' },
        { commitHash: 'a', subject: 'feat: the maintainer' }
      ],
      [
        { login: 'mnaoumov', mergeCommit: 'a', number: 1 },
        { isBot: true, login: 'app/dependabot', mergeCommit: 'b', number: 2 },
        { login: 'mnaoumov', mergeCommit: 'elsewhere', number: 3 },
        { isBot: true, login: 'app/dependabot', mergeCommit: 'elsewhere', number: 4 }
      ]
    );

    expect([...credits]).toEqual([]);
  });

  it('credits nobody for a reference to an issue, or for a number in the middle of a subject', async () => {
    const credits = await read(
      [{ commitHash: 'b', subject: 'fix: a correction (#7)' }, { commitHash: 'a', subject: 'fix: what #154 left behind' }],
      [{ login: 'contributor', mergeCommit: 'elsewhere', number: 154 }]
    );

    expect([...credits]).toEqual([]);
  });
});

describe('assertContributorsCredited', () => {
  const creditsByCommit: CreditsByCommit = new Map([['a', [CREDIT]]]);

  it('accepts notes that name the pull request and its author', () => {
    expect(() => {
      assertContributorsCredited(`- feat: type the options ([#154](${CREDIT.url}), thanks @contributor)`, creditsByCommit);
    }).not.toThrow();
  });

  it.each([
    ['the author', '- feat: type the options (#154)'],
    ['the pull request', '- feat: type the options, thanks @contributor'],
    ['the landing', '- No changes recorded since the previous release.']
  ])('refuses notes that leave out %s', (_missingPart, section) => {
    expect(() => {
      assertContributorsCredited(section, creditsByCommit);
    }).toThrow(`([#154](${CREDIT.url}), thanks @contributor)`);
  });
});
