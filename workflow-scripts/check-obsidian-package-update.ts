import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';
import process from 'node:process';
import { setTimeout as sleep } from 'node:timers/promises';
import { compare } from 'semver';

import type {
  BranchSpec,
  Channel
} from './helpers/branch-spec.ts';
import type { PackageRegistryState } from './helpers/npm.ts';
import type { SkippedRelease } from './helpers/obsidian-releases.ts';

import { selectLatestBranch } from './helpers/base-branch.ts';
import { generateBranchName } from './helpers/branch-spec.ts';
import { restoreWorkflowScripts } from './helpers/checkout.ts';
import { commit } from './helpers/git.ts';
import { assertRunningInGitHubActions } from './helpers/github-actions.ts';
import {
  closeIssue,
  composeFirstReleaseComment,
  fileIssueOnce,
  getFirstReleaseIssueTitle,
  getGitHubIssuesContext,
  listOpenFirstReleaseIssues
} from './helpers/github-issues.ts';
import { readPackageJson } from './helpers/json.ts';
import {
  getPackageRegistryState,
  getScopedPackageName
} from './helpers/npm.ts';
import {
  fetchApiVersions,
  fetchChangelogUrl,
  fetchLatestAppVersions,
  planReleaseBranches,
  selectApiVersion
} from './helpers/obsidian-releases.ts';
import { generateMainReadme } from './helpers/readme-generator.ts';
import { cutReleaseBranch } from './helpers/release-branch.ts';
import { getLatestVersion } from './helpers/version.ts';

/**
 * Cuts a release branch for every Obsidian version that has none, and files what it cannot finish.
 *
 * This is the half the workflow was missing. It used to watch the npm `obsidian` API package alone, which is
 * published far less often than the app: `1.14.4` stayed its `latest` while the app shipped `1.14.5` public
 * and `1.15.0` catalyst, every three-hourly run logged "no file changes" and went green, and nothing cut a
 * branch for either version until somebody noticed by hand.
 *
 * What it cannot do is claim a new package name on npm, which needs a maintainer's 2FA (see
 * `bootstrap-new-package.ts`), or bring the typings in line with the new build's internals, which is the
 * crawler's job and is run by a maintainer. Both are filed as one issue per branch.
 */
/**
 * Closes every open first-release issue whose package is already released.
 *
 * `publish-release` closes the issue itself when it publishes, so this catches what that misses: a release
 * published before the close existed, or a close that failed after the publish. It reads the registry rather
 * than any run's outcome, so an issue whose package is still unreleased stays open.
 */
async function closeIssuesOfReleasedBranches(): Promise<void> {
  const context = getGitHubIssuesContext();

  if (!context) {
    console.warn('No GITHUB_TOKEN or GITHUB_REPOSITORY, so no first-release issue is checked.');
    return;
  }

  for (const { branchSpec, issue } of await listOpenFirstReleaseIssues(context)) {
    const packageName = getScopedPackageName(branchSpec);

    if (await getPackageRegistryState(packageName) !== 'released') {
      console.log(`${packageName} is not released yet, so ${issue.html_url} stays open.`);
      continue;
    }

    const versionOutput = await execFromRoot(`npm view ${packageName} version`, { isQuiet: true });
    const version = versionOutput.trim();
    await closeIssue(context, issue, composeFirstReleaseComment(context.repo, branchSpec, version));
  }
}

async function cutBranchesForNewObsidianVersions(): Promise<void> {
  const latestAppVersions = await withRetry('fetch the latest Obsidian app versions', fetchLatestAppVersions);
  const latestBranchVersions: Record<Channel, string> = {
    catalyst: await getLatestVersion('catalyst'),
    public: await getLatestVersion('public')
  };

  const plan = planReleaseBranches(latestBranchVersions, latestAppVersions);

  for (const skippedRelease of plan.skipped) {
    await reportSkippedRelease(skippedRelease);
  }

  if (plan.branchesToCut.length === 0) {
    console.log(`Every Obsidian app version has a release branch: public ${latestAppVersions.public}, catalyst ${latestAppVersions.catalyst}.`);
    return;
  }

  for (const branchSpec of plan.branchesToCut) {
    const baseBranchVersions = { ...latestBranchVersions };
    const changelogUrl = await fetchChangelogUrl(branchSpec.obsidianVersion);
    const registryState = await cutReleaseBranch(branchSpec, changelogUrl);
    latestBranchVersions[branchSpec.channel] = branchSpec.obsidianVersion;

    if (registryState === 'released') {
      // `npm run release` exists only on a release branch, which is where `cutReleaseBranch` leaves us.
      await execFromRoot('npm run release');
    } else {
      await reportBranchNeedingPackage(branchSpec, registryState, baseBranchVersions);
    }

    // Opens with `git checkout main`, so it goes after anything that has to run on the new branch.
    await generateMainReadme();
  }
}

async function main(): Promise<void> {
  /*
   * This script is unattended automation, not a command: it resets the local release branch onto its remote
   * tip, commits as `github-actions[bot]`, rebases, pushes, and dispatches `publish-release.yml`. Nothing
   * about that is ever wanted in a developer checkout, where the reset could also discard local unpushed
   * commits -- `create-new-release-branch` could be fixed without such a guard precisely because it never
   * touches an existing branch, and this one has to be *on* the branch it commits to.
   */
  assertRunningInGitHubActions(
    'check-obsidian-package-update',
    'switch this checkout onto a release branch, reset that branch onto its remote tip, commit as'
      + ' github-actions[bot], rebase, push, and dispatch a release'
  );

  /*
   * Reconcile `main`'s "Latest <channel> release" rows with the registry before touching anything else.
   *
   * Those rows are written once, by `create-new-release-branch.ts` at the moment a branch is cut -- which is
   * precisely the moment the branch's npm package does NOT exist yet, because claiming it is a manual step
   * handed back to a human. So the row is written without its per-version npm badge and there is nothing that
   * would ever put the badge back: the next `generateMainReadme()` call is the next branch cut, which writes a
   * badge-less row for the NEXT version. Left alone, the badge simply never returns.
   *
   * This is the cheapest place to close that, and it costs nothing when there is nothing to do:
   * `generateMainReadme()` returns before committing when the README it would write is the one already there,
   * so the usual 3-hourly run makes two registry requests and stops. It goes first because it is the only part
   * of this script that wants to be on `main`: the loop below checks out a release branch and stays there.
   */
  await generateMainReadme();

  // A GitHub or registry hiccup here must not stop the branch cut below, and the next run tries again.
  try {
    await closeIssuesOfReleasedBranches();
  } catch (error) {
    console.warn(`::warning::Could not close the first-release issues of released branches: ${String(error)}`);
  }

  // Before the npm loop, so a branch cut here is the latest branch that loop checks out.
  await cutBranchesForNewObsidianVersions();

  // Every three hours, so a transient registry failure would otherwise be a regular red run.
  const apiVersions = await withRetry('fetch the obsidian API versions', fetchApiVersions);

  for (const channel of ['public', 'catalyst'] as const) {
    await updateApiVersion(channel, apiVersions);
  }
}

async function reportBranchNeedingPackage(
  branchSpec: BranchSpec,
  registryState: Exclude<PackageRegistryState, 'released'>,
  baseBranchVersions: Readonly<Record<Channel, string>>
): Promise<void> {
  const branchName = generateBranchName(branchSpec);
  const packageName = getScopedPackageName(branchSpec);
  const { channel, obsidianVersion } = branchSpec;
  const baseBranchName = generateBranchName(selectLatestBranch(baseBranchVersions.catalyst, baseBranchVersions.public));

  const packageSteps = registryState === 'missing'
    ? [
      `\`${packageName}\` does not exist on npm yet. CI publishes through trusted publishing, which can only be attached to a`,
      'package that already exists, so the name has to be claimed from a maintainer\'s machine, with 2FA. From `main`:',
      '',
      '```bash',
      'npm login',
      'git fetch origin',
      `npm run bootstrap-new-package -- ${obsidianVersion} ${channel}`,
      '```',
      '',
      'Skip `npm login` if `npm whoami` already names you; the script also offers it when the login is missing.',
      'It publishes a placeholder, attaches the trusted publisher, and then dispatches the first release.'
    ]
    : [
      `\`${packageName}\` holds only the bootstrap placeholder, so its trusted publisher may not be attached yet. From \`main\`:`,
      '',
      '```bash',
      'npm login',
      'git fetch origin',
      `npm run bootstrap-new-package -- ${obsidianVersion} ${channel}`,
      '```',
      '',
      'Skip `npm login` if `npm whoami` already names you. It skips the claimed name, attaches the publisher if it is missing, and then dispatches the first release.'
    ];

  await fileIssueOnce(
    getFirstReleaseIssueTitle(branchName),
    [
      `Obsidian ${obsidianVersion} ${channel} was released, so \`check-obsidian-package-update\` cut \`${branchName}\` from`
      + ` \`${baseBranchName}\`. Publishing its first release takes a step it cannot take by itself.`,
      '',
      ...packageSteps,
      '',
      'This issue closes itself once the first release is on npm.',
      '',
      `It does not cover the typings: the branch carries \`${baseBranchName}\`'s typings unchanged until a crawler`
      + ` pass against Obsidian ${obsidianVersion} updates them, which is tracked separately.`
    ].join('\n')
  );
}

async function reportFailedApiUpdate(branchName: string, apiVersion: string): Promise<void> {
  const runUrl = `https://github.com/${process.env['GITHUB_REPOSITORY'] ?? ''}/actions/runs/${process.env['GITHUB_RUN_ID'] ?? ''}`;

  await fileIssueOnce(
    `${branchName} does not build with obsidian ${apiVersion}`,
    [
      `The npm \`obsidian\` package ${apiVersion} was published, but \`npm run build\` fails on \`${branchName}\` with it,`
      + ` so \`check-obsidian-package-update\` did not move the branch onto it. [The run's log](${runUrl}) says which step failed.`,
      '',
      'The usual cause is a new export with no file under `src/obsidian/augmentations/`. On the branch, run:',
      '',
      '```bash',
      `npm install --save-exact obsidian@${apiVersion}`,
      'npm run build',
      '```',
      '',
      'Declare what is new in `obsidian.d.ts`, commit it together with the version bump, then run `npm run release` and close this issue.',
      'Until then the branch still builds and releases with the API version it had.'
    ].join('\n')
  );
}

async function reportSkippedRelease(skippedRelease: SkippedRelease): Promise<void> {
  const { channel, obsidianVersion } = skippedRelease.branchSpec;

  await fileIssueOnce(
    `Obsidian ${obsidianVersion} ${channel} has no release branch`,
    [
      `Obsidian ${obsidianVersion} ${channel} was released, but \`check-obsidian-package-update\` could not cut`
      + ` \`${generateBranchName(skippedRelease.branchSpec)}\` for it:`,
      '',
      `> ${skippedRelease.reason}`,
      '',
      'A new release branch is always cut from the latest one, so a version that ranks below it has nothing to be'
      + ' cut from. Decide whether this version needs typings of its own; close this issue if it does not.'
    ].join('\n')
  );
}

/**
 * Moves the latest release branch of a channel onto the newest `obsidian` API package it can use, and releases it.
 *
 * The bump is built before it is committed. A new API version usually adds an export, and an export with no file
 * under `src/obsidian/augmentations/` fails the build, which a release only finds out after the bump is already on
 * the branch. On 2026-12-03 `obsidian` 1.16.0 broke both latest branches that way, and with them the first release
 * of the branch that had just been cut. So a bump that does not build is dropped and filed as an issue, and the
 * branch stays releasable on the API version it had.
 *
 * @param channel - The channel.
 * @param apiVersions - Every published version of the `obsidian` package.
 */
async function updateApiVersion(channel: Channel, apiVersions: readonly string[]): Promise<void> {
  const latestBranchVersion = await getLatestVersion(channel);
  const latestBranch = generateBranchName({ channel, obsidianVersion: latestBranchVersion });

  /*
   * The branch NAME is chosen by reading the remote refs (`getLatestVersion` lists
   * `origin/release/obsidian-<channel>/*`), so the branch CONTENT has to come from the same place. The bare
   * `git checkout "<branch>"` this replaced took whatever the LOCAL ref happened to be, and was correct
   * only by accident: a fresh CI clone has no local `release/...` branch, so git's DWIM (do-what-I-mean)
   * shortcut creates one at the remote tip. `-B` states that intent instead of relying on it, and it is safe
   * here only because `assertRunningInGitHubActions()` has ruled out the checkout where the local ref might
   * carry unpushed work of its own. It also fixes the read below -- `readPackageJson()` decides whether an
   * update is needed at all, and was deciding it against that possibly-stale local content.
   *
   * `--track` is insurance rather than a requirement, and the distinction was measured rather than assumed.
   * `npm run release` ends in `git pull origin --rebase`, which needs `branch.<name>.merge` set or it dies
   * with `you must specify a branch on the command line`. Git's default `branch.autoSetupMerge=true` already
   * sets it here, because the start point is a remote-tracking ref -- so on a stock runner `--track` changes
   * nothing. Under `branch.autoSetupMerge=false` it is the difference between that failure and a working
   * pull. Cheap, explicit, and the same shape `publish-release.ts` uses to leave its own detached checkout.
   *
   * `helpers/checkout.ts`'s `checkout()` is deliberately left alone: its remaining caller is
   * `npm run checkout`, where cutting from the local ref is exactly what you want when you have local work.
   */
  await execFromRoot(`git checkout -B "${latestBranch}" --track "origin/${latestBranch}"`);
  await restoreWorkflowScripts();

  const packageJson = await readPackageJson();
  const usedApiVersion = packageJson.devDependencies?.['obsidian'] ?? packageJson.dependencies?.['obsidian'] ?? '0.0.0';
  const apiVersion = selectApiVersion(apiVersions, latestBranchVersion);

  if (apiVersion === null || compare(apiVersion, usedApiVersion) <= 0) {
    console.log(`${latestBranch} needs no newer obsidian API version: it uses ${usedApiVersion}, the newest for it is ${String(apiVersion)}.`);
    return;
  }

  await execFromRoot(`npm install --save-exact obsidian@${apiVersion}`);
  await execFromRoot('git add package.json package-lock.json');

  const stagedFileNames = await execFromRoot('git diff --staged --name-only', { isQuiet: true });
  const hasChanges = stagedFileNames.trim() !== '';
  if (!hasChanges) {
    console.log(`No file changes after npm install obsidian@${apiVersion}, skipping release.`);
    return;
  }

  try {
    await execFromRoot('npm run build');
  } catch (error) {
    console.warn(`::warning::${latestBranch} does not build with obsidian ${apiVersion}: ${String(error)}`);
    // Nothing of the bump may reach the next channel's checkout. Safe for the same reason `-B` above is.
    await execFromRoot('git reset --hard');
    await reportFailedApiUpdate(latestBranch, apiVersion);
    return;
  }

  await commit(`chore: update obsidian API version to ${apiVersion}`);
  // `npm run release` dispatches the release workflow (publish-release.yml) on main itself.
  await execFromRoot('npm run release');
}

async function withRetry<T>(description: string, function_: () => Promise<T>): Promise<T> {
  const ATTEMPTS = 3;
  const BASE_DELAY_IN_MILLISECONDS = 2000;

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      return await function_();
    } catch (error) {
      if (attempt === ATTEMPTS) {
        throw error;
      }

      const delayInMilliseconds = BASE_DELAY_IN_MILLISECONDS * attempt;
      console.warn(
        `Failed to ${description} (attempt ${String(attempt)}/${String(ATTEMPTS)}), retrying in ${String(delayInMilliseconds)} ms:`,
        error
      );
      await sleep(delayInMilliseconds);
    }
  }

  throw new Error(`Failed to ${description}`);
}

await main();
