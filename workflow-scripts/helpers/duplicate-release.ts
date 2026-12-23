/**
 * @file
 *
 * Recognizing that a commit is already being released, or already was.
 *
 * On 2026-12-22 `bootstrap-new-package -- 1.16.2 public` was run twice, 76 seconds apart. The second run found
 * the name claimed and its publisher attached, which is all it asks before it dispatches, so two
 * `publish-release.yml` runs built the same commit side by side. The first published `1.1.0`; the second was
 * refused by npm at the very end and left the workflow red over a release that had gone out.
 *
 * So the question is asked at each end. The dispatching side looks for an unfinished run of the same commit and
 * for a release tag. The workflow serializes the runs of one ref, and a run that finds its commit already
 * released ends green, having changed nothing.
 */

import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

import type { BranchSpec } from './branch-spec.ts';

import { buildScopedTagName } from './npm.ts';

/**
 * Runs one command, given as its arguments, and resolves to its output. {@link runQuietly} in production; a
 * fake in the tests.
 */
export type CommandRunner = (command: string[]) => Promise<string>;

/**
 * The part of a `publish-release.yml` run this file reads.
 */
export interface ReleaseRun {
  /**
   * The run's title, which the workflow's `run-name` makes `Publish Release <ref>`.
   */
  readonly displayTitle: string;

  /**
   * `completed`, or one of the several states before it.
   */
  readonly status: string;

  /**
   * The run's page.
   */
  readonly url: string;
}

/**
 * The tag of the release that was made from a commit, or `null` when there is none.
 *
 * A release adds one commit, the version bump, on top of the commit it was dispatched for, and tags it. So the
 * release of a commit is the release tag whose own commit has that one as its parent.
 *
 * @param sha - The full SHA the release was dispatched for.
 * @param run - Runs a command.
 * @returns The tag name, or `null`.
 */
export async function findReleaseTagOfCommit(sha: string, run: CommandRunner = runQuietly): Promise<null | string> {
  const output = await run(['git', 'for-each-ref', '--format=%(refname:short) %(*parent)', 'refs/tags/obsidian-*']);

  const suffix = ` ${sha}`;
  const tagLine = output.split('\n').map((line) => line.trim()).find((line) => line.endsWith(suffix));
  return tagLine === undefined ? null : tagLine.slice(0, -suffix.length);
}

/**
 * The unfinished `publish-release.yml` run that is releasing a commit, or `null` when there is none.
 *
 * GitHub does not report a run's inputs, so the commit is read from the title, where `run-name` puts it.
 *
 * @param sha - The full SHA to look for.
 * @param run - Runs a command.
 * @returns The run, or `null`.
 */
export async function findUnfinishedReleaseRun(sha: string, run: CommandRunner = runQuietly): Promise<null | ReleaseRun> {
  const output = await run(['gh', 'run', 'list', '--workflow', 'publish-release.yml', '--limit', '20', '--json', 'displayTitle,status,url']);
  const releaseRuns = JSON.parse(output) as readonly ReleaseRun[];
  return releaseRuns.find((releaseRun) => releaseRun.status !== 'completed' && releaseRun.displayTitle.includes(sha)) ?? null;
}

/**
 * Whether `origin` holds a release tag for a release branch.
 *
 * Asked of the remote rather than of npm, because npm took three minutes to show `1.1.0` after publishing it,
 * and a first release dispatched in that window would publish an empty second one.
 *
 * @param branchSpec - The release branch.
 * @param run - Runs a command.
 * @returns Whether the branch has been released.
 */
export async function hasReleaseTag(branchSpec: BranchSpec, run: CommandRunner = runQuietly): Promise<boolean> {
  const output = await run(['git', 'ls-remote', '--tags', 'origin', `refs/tags/${buildScopedTagName(branchSpec, '*')}`]);
  return output.trim() !== '';
}

async function runQuietly(command: string[]): Promise<string> {
  return await execFromRoot(command, { isQuiet: true });
}
