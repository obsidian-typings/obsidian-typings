/**
 * @file
 *
 * Recognizing that a commit or a branch was already released.
 *
 * On 2026-12-22 `bootstrap-new-package -- 1.16.2 public` was run twice, 76 seconds apart. The second run found
 * the name claimed and its publisher attached, which is all it asks before it dispatches, so two
 * `publish-release.yml` runs built the same commit side by side. The first published `1.1.0`; the second was
 * refused by npm at the very end and left the workflow red over a release that had gone out.
 *
 * So the question is asked at each end. The first-release hand-back looks for a release tag before it
 * dispatches. The workflow serializes the runs of one ref, and a run that finds its commit already released ends
 * green, having changed nothing.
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
