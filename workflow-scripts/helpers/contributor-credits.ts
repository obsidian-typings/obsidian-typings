/**
 * @file
 *
 * Finds the merged pull requests of other people that a release carries, so its changelog can name each one and
 * thank its author.
 *
 * `@mnaoumov/typescript-dev-toolkit` does the general half: it maps a pull request's merge commit to the
 * first-parent landing that carries it. Two things about this repository are beyond it:
 *
 * - The repository belongs to an organization and a workflow's token has no login, so nothing tells the toolkit
 *   who the releasing maintainer is. {@link RELEASING_MAINTAINER_LOGIN} does.
 * - A pull request is merged into ONE release branch, and its change is then carried to the sibling branch as
 *   other commits. #154 is `06cfd00` on `public` 1.15.1 and `1d221e8` on `catalyst` 1.16.2, and only the first is
 *   its merge commit. So a landing whose subject ends with a merged pull request's number is credited too.
 */

import type {
  PullRequestCredit,
  RunCreditCommand
} from '@mnaoumov/typescript-dev-toolkit/pull-request-credits';

import {
  findMissingPullRequestCredits,
  readPullRequestCredits,
  renderPullRequestCredits
} from '@mnaoumov/typescript-dev-toolkit/pull-request-credits';
import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

import type { ChangelogEntry } from './changelog.ts';

/**
 * The credits of a release, by the full hash of the first-parent commit that landed each pull request.
 */
export type CreditsByCommit = ReadonlyMap<string, readonly PullRequestCredit[]>;

/**
 * What {@link readContributorCredits} needs.
 */
export interface ReadContributorCreditsParams {
  /**
   * The first-parent landings of the range, as `getChangelogEntries` collected them.
   */
  readonly entries: readonly ChangelogEntry[];

  /**
   * The range, ready to hand to `git log`.
   */
  readonly gitRange: string;

  /**
   * The GitHub URL of the repository.
   */
  readonly repositoryUrl: string;

  /**
   * Runs `git` or `gh`. A fake in the tests.
   */
  readonly run?: RunCreditCommand;
}

/**
 * The part of a merged pull request `gh pr list` is asked for.
 */
interface MergedPullRequest {
  readonly author: MergedPullRequestAuthor;
  readonly number: number;
  readonly url: string;
}

/**
 * The author of a {@link MergedPullRequest}.
 */
interface MergedPullRequestAuthor {
  readonly is_bot?: boolean;
  readonly login: string;
}

/**
 * How many merged pull requests are read, newest first.
 */
const PULL_REQUEST_LIMIT = 1000;

/**
 * The maintainer who publishes the releases, and so is not thanked in them.
 */
const RELEASING_MAINTAINER_LOGIN = 'mnaoumov';

/**
 * The number a subject ends with, in the two shapes a landing here carries it: `(#154)` and `re #141`.
 *
 * Only at the end, because a number in the middle of a subject is prose about a pull request.
 */
const TRAILING_REFERENCE_REG_EXP = /(?:\(#(?<Parenthesized>\d+)\)|\bre #(?<Bare>\d+))$/;

/**
 * Refuses a changelog section that leaves out a pull request the release carries, or its author.
 *
 * The generator credits every landing it lists, so what is caught here is a landing it does not list.
 *
 * @param section - The section, as `composeChangelogSection` produced it.
 * @param creditsByCommit - The credits, as {@link readContributorCredits} read them.
 * @throws When a credit is missing.
 */
export function assertContributorsCredited(section: string, creditsByCommit: CreditsByCommit): void {
  const missingCredits = findMissingPullRequestCredits(section, [...creditsByCommit.values()].flat());

  if (missingCredits.length === 0) {
    return;
  }

  throw new Error([
    'The release notes do not credit every contributor whose pull request this release carries. Missing:',
    ...missingCredits.map((credit) => renderPullRequestCredits('', [credit]).trim()),
    'Nothing has been published, committed or tagged. Fix `workflow-scripts/helpers/changelog.ts` on `main`, then dispatch the release again.'
  ].join('\n'));
}

/**
 * Reads whom a release has to thank, and for which landing.
 *
 * A failed read fails the release, because nothing has been changed at that point and a release that silently
 * dropped a credit cannot be taken back.
 *
 * @param params - See {@link ReadContributorCreditsParams}.
 * @returns The credits, by the landing's commit. A pull request is credited once.
 */
export async function readContributorCredits(params: ReadContributorCreditsParams): Promise<CreditsByCommit> {
  const {
    entries,
    gitRange,
    repositoryUrl,
    run = runQuietly
  } = params;
  const creditsByCommit = new Map<string, readonly PullRequestCredit[]>();
  const creditedNumbers = new Set<number>();

  const landedCredits = await readPullRequestCredits({ range: gitRange, repositoryUrl, run });
  const firstParentOutput = await run(['git', 'log', '--first-parent', '--format=%H', gitRange]);
  const firstParentHashes = firstParentOutput.split(/\r?\n/).filter(Boolean);

  for (const [index, commitHash] of firstParentHashes.entries()) {
    const credits = (landedCredits[index] ?? []).filter((credit) => !isReleasingMaintainer(credit.author));

    if (credits.length > 0) {
      creditsByCommit.set(commitHash, credits);
    }

    for (const credit of credits) {
      creditedNumbers.add(credit.number);
    }
  }

  const references = new Map<string, number>();

  for (const { commitHash, subject } of entries) {
    const $number = getTrailingReference(subject);

    if ($number !== null && !creditedNumbers.has($number)) {
      references.set(commitHash, $number);
    }
  }

  if (references.size === 0) {
    return creditsByCommit;
  }

  const mergedPullRequests = await readMergedPullRequests(repositoryUrl, run);
  const pullRequests = new Map(mergedPullRequests.map((pullRequest) => [pullRequest.number, pullRequest]));

  for (const [commitHash, $number] of references) {
    // An issue number is no pull request, so it is not in the map.
    const pullRequest = pullRequests.get($number);

    if (!pullRequest || creditedNumbers.has($number) || pullRequest.author.is_bot || isReleasingMaintainer(pullRequest.author.login)) {
      continue;
    }

    creditedNumbers.add($number);
    creditsByCommit.set(commitHash, [
      ...(creditsByCommit.get(commitHash) ?? []),
      { author: pullRequest.author.login, number: $number, url: pullRequest.url }
    ]);
  }

  return creditsByCommit;
}

function getTrailingReference(subject: string): null | number {
  const groups = TRAILING_REFERENCE_REG_EXP.exec(subject)?.groups;
  const reference = groups?.['Parenthesized'] ?? groups?.['Bare'];
  return reference === undefined ? null : Number(reference);
}

function isReleasingMaintainer(login: string): boolean {
  return login.toLowerCase() === RELEASING_MAINTAINER_LOGIN;
}

async function readMergedPullRequests(repositoryUrl: string, run: RunCreditCommand): Promise<MergedPullRequest[]> {
  const output = await run([
    'gh',
    'pr',
    'list',
    '--repo',
    repositoryUrl,
    '--state',
    'merged',
    '--limit',
    String(PULL_REQUEST_LIMIT),
    '--json',
    'author,number,url'
  ]);
  return JSON.parse(output) as MergedPullRequest[];
}

async function runQuietly(command: readonly string[]): Promise<string> {
  return await execFromRoot([...command], { isQuiet: true });
}
