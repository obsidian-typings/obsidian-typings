import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';
import dedent from 'dedent';
import { writeFile } from 'node:fs/promises';
import { inc } from 'semver';

import type { ApiSurfaceDiff } from './helpers/api-surface.ts';
import type { BranchSpec } from './helpers/branch-spec.ts';
import type { PackageRegistryState } from './helpers/npm.ts';
import type {
  ComposeWrapperChangelogSectionParams,
  WrapperDependency
} from './helpers/wrapper-changelog.ts';

import {
  diffApiSurfaces,
  readApiSurface
} from './helpers/api-surface.ts';
import { parseBranchSpec } from './helpers/branch-spec.ts';
import {
  CHANGELOG_FILE_NAME,
  composeChangelogSection,
  composeReleaseNotes,
  getBreakingChanges,
  getChangelogEntries,
  prependChangelogSection,
  readChangelog,
  RELEASE_NOTES_FILE_NAME,
  REPOSITORY_URL,
  resolveCommitRange,
  writeChangelog,
  writeReleaseNotes
} from './helpers/changelog.ts';
import {
  assertContributorsCredited,
  readContributorCredits
} from './helpers/contributor-credits.ts';
import { findReleaseTagOfCommit } from './helpers/duplicate-release.ts';
import {
  annotateTag,
  commit,
  getBranchNames
} from './helpers/git.ts';
import { assertRunningInGitHubActions } from './helpers/github-actions.ts';
import {
  closeFirstReleaseIssue,
  getGitHubIssuesContext
} from './helpers/github-issues.ts';
import {
  editPackageJson,
  editPackageLockJson,
  toJson
} from './helpers/json.ts';
import {
  buildScopedTagName,
  getLatestWrapperPackageName,
  getPackageRegistryState,
  getPlaceholderPublishRefusal,
  getScopedPackageName,
  getTrustedPublisherInstructions,
  hasTrustedPublisher,
  LEGACY_PACKAGE_NAME,
  REPOSITORY
} from './helpers/npm.ts';
import { getLatestVersion } from './helpers/version.ts';
import {
  composeWrapperChangelogSection,
  readPublishedChangelog
} from './helpers/wrapper-changelog.ts';

/**
 * The npm error code for a provenance entry sigstore refused as a duplicate, the one failure
 * {@link publishPackage} retries.
 */
const TLOG_CREATE_ENTRY_ERROR_CODE = 'TLOG_CREATE_ENTRY_ERROR';

/**
 * What {@link updateLatestWrapper} needs.
 */
interface LatestWrapperOptions extends WrapperReleaseOptions {
  /**
  The channel whose `-latest` wrapper is published.
  */
  readonly channel: BranchSpec['channel'];

  /**
  The wrapper version currently published, whose changelog this one extends.
  */
  readonly currentWrapperVersion: string;

  /**
  The wrapper version this run publishes.
  */
  readonly wrapperVersion: string;
}

/**
 * What {@link updateLegacyWrapper} needs.
 */
interface LegacyWrapperOptions extends WrapperReleaseOptions {
  /**
  The legacy package version currently published, whose changelog this one extends.
  */
  readonly currentLegacyVersion: string;

  /**
  The version this run publishes, which is the public `-latest` wrapper's own.
  */
  readonly version: string;
}

/**
 * What {@link updateNpmVersions} records about the version it bumped to.
 */
interface NpmVersionsUpdate {
  /**
  The breaking-change subjects of the release, for the wrappers' changelogs.
  */
  readonly breakingChangeSubjects: readonly string[];

  /**
  The version the per-version package is about to publish.
  */
  readonly nextVersion: string;
}

/**
 * What a wrapper's changelog entry needs to know about the versioned release this run published.
 */
interface WrapperReleaseOptions {
  /**
  The breaking-change subjects of that release, as `updateChangelog` collected them.
  */
  readonly breakingChangeSubjects: readonly string[];

  /**
  The versioned package that release published, which every wrapper ends up resolving to.
  */
  readonly scopedDependency: WrapperDependency;

  /**
  The tag that release wrote, which names its GitHub release page.
  */
  readonly tagName: string;
}

/**
 * Refuses the run when npm will not let this workflow publish one of the packages it is about to publish.
 *
 * Every package published from here needs its own trusted publisher attached -- one `npm trust github` call,
 * or the npmjs.com form it writes the same record as, once per package name. It is the half of the
 * new-package hand-back that gets skipped, and skipping it is invisible until the publish: `npm publish` asks
 * for an OIDC credential, is refused, silently carries on without one, and the registry answers the
 * unauthorized `PUT` with `404 Not Found` on a package that plainly exists. {@link hasTrustedPublisher} asks
 * that same question up front.
 *
 * It asks it the only way CI can. `npm trust list` reads the configuration directly, but it is authenticated,
 * and this job holds no npm credential at all -- that is the entire point of trusted publishing. So the OIDC
 * exchange stays the predicate here, and `readTrustedPublisherState` is for the local scripts.
 *
 * All three names are checked, not just the first. The versioned package publishes first, so it is the one
 * that failed on 2026-09-14 -- but a `-latest` wrapper missing its publisher would fail *after* the versioned
 * package had already gone out, which is the expensive half of this run to redo.
 *
 * A name the check cannot answer for is reported and allowed through: see {@link hasTrustedPublisher} for why
 * only a definite "no" stops the run.
 */
async function assertCanPublish(branchSpec: BranchSpec, isLatest: boolean): Promise<void> {
  const packageNames = getPackageNamesToPublish(branchSpec, isLatest);
  const refused: string[] = [];
  const unknown: string[] = [];

  for (const packageName of packageNames) {
    const isAllowed = await hasTrustedPublisher(packageName);

    if (isAllowed === null) {
      unknown.push(packageName);
    } else if (!isAllowed) {
      refused.push(packageName);
    }
  }

  if (unknown.length > 0) {
    console.warn(
      `Could not check the trusted publisher for ${unknown.join(', ')} -- publishing anyway, and the publish itself will say.`
    );
  }

  if (refused.length === 0) {
    return;
  }

  const reasons: string[] = [];

  for (const packageName of refused) {
    reasons.push(await describeMissingPublishRight(packageName));
  }

  throw new Error([
    `npm refused to issue this workflow a publish credential for ${refused.join(', ')}.`,
    '',
    'Nothing has been changed by this run: no version bump, no tag, no publish. Fix the cause below and',
    'dispatch it again.',
    ...reasons
  ].join('\n'));
}

/**
 * Closes the branch's first-release issue, now that its package is on npm, and only warns when that fails.
 *
 * It runs after the publish and the push, so an issue whose release failed stays open. A failure here must not
 * fail the release it reports on: the version is already spent, and `check-obsidian-package-update` closes a
 * first-release issue of a released package on its next run anyway.
 */
async function closeFirstReleaseIssueQuietly(branchSpec: BranchSpec, version: string): Promise<void> {
  const context = getGitHubIssuesContext();

  if (!context) {
    console.warn('No GITHUB_TOKEN or GITHUB_REPOSITORY, so the first-release issue is left as it is.');
    return;
  }

  try {
    await closeFirstReleaseIssue(context, branchSpec, version);
  } catch (error) {
    console.warn(`::warning::Could not close the first-release issue: ${String(error)}`);
  }
}

/**
 * Names the reason this workflow cannot publish a package, by asking the registry which of the two steps of
 * the hand-back is missing.
 *
 * The two are not distinguishable from npm's own answer -- a refused publish and an unclaimed name produce
 * the same `E404` -- but they are trivially distinguishable from the registry afterwards, and they have
 * completely different remedies. Shared by the preflight and by a publish that failed anyway, so an operator
 * meets one wording rather than two.
 */
async function describeMissingPublishRight(packageName: string): Promise<string> {
  let registryState: PackageRegistryState;

  try {
    registryState = await getPackageRegistryState(packageName);
  } catch {
    return `\n${packageName}: the registry could not be asked what it knows about this name, so the cause is unclear.`;
  }

  if (registryState === 'missing') {
    return `\n${dedent`
      ${packageName} does not exist on npm at all.

      CI cannot create it: a trusted publisher can only be attached to a package that already exists, and
      this workflow holds no credential capable of claiming a name. Claim it locally with
      \`npm run bootstrap-new-package\`, attach its publisher, then dispatch this workflow again.
    `}`;
  }

  return [
    '',
    `${packageName} exists on npm, so what is missing is its trusted publisher.`,
    getTrustedPublisherInstructions(packageName)
  ].join('\n');
}

/**
 * Writes this release's section into `CHANGELOG.md`, and the same section out for the GitHub release body.
 *
 * Both destinations get one generated section, deliberately. They are the two places a consumer looks -- the
 * published tarball and the releases page -- and until 2026-09-23 neither held anything: the tarball shipped
 * a three-line stub pointing at a `main` file last touched in March, and the release body was empty because
 * `publish-release.yml` handed `softprops/action-gh-release` neither a `body` nor `generate_release_notes`.
 * Generating twice would be two chances to disagree about one release.
 *
 * The previous release's tag is derived from the version this branch currently holds, which is exactly the
 * version the previous run published. See `resolveCommitRange` for what happens on a branch's first release,
 * where no such tag exists.
 */
/**
 * What the declared surface gained and lost since `baseTagName`, by name, or `null` when it cannot be compared.
 *
 * A failure here must not cost a release that is otherwise ready, so it is reported and the section goes out
 * without the list.
 */
async function getApiSurfaceDiff(baseTagName: null | string): Promise<ApiSurfaceDiff | null> {
  if (baseTagName === null) {
    return null;
  }

  try {
    return diffApiSurfaces(await readApiSurface(baseTagName), await readApiSurface('HEAD'));
  } catch (error) {
    console.warn(`Could not compare the declared API with ${baseTagName}; the changelog goes out without that list.`, error);
    return null;
  }
}

function getNextWrapperVersion(packageName: string, currentVersion: string, isBeta: boolean): string {
  const nextVersion = isBeta ? inc(currentVersion, 'preminor', 'beta') : inc(currentVersion, 'minor');
  if (!nextVersion) {
    throw new Error(`Failed to increment wrapper version for ${packageName} (current: ${currentVersion})`);
  }
  return nextVersion;
}

/**
Every package name this run will publish, in the order it will publish them.
*/
function getPackageNamesToPublish(branchSpec: BranchSpec, isLatest: boolean): string[] {
  const packageNames = [getScopedPackageName(branchSpec)];

  if (isLatest) {
    packageNames.push(getLatestWrapperPackageName(branchSpec.channel));

    if (branchSpec.channel === 'public') {
      packageNames.push(LEGACY_PACKAGE_NAME);
    }
  }

  return packageNames;
}

/**
The version npm currently serves for `packageName`, which a wrapper's next version and changelog build on.
*/
async function getPublishedVersion(packageName: string): Promise<string> {
  const versionOutput = await execFromRoot(`npm view ${packageName} version`, { isQuiet: true });
  return versionOutput.trim();
}

async function main(): Promise<void> {
  /*
   * First, because everything below it is irreversible and none of it belongs in a developer checkout. The
   * branch resolution underneath used to stand in for this by accident -- on a developer branch no remote ref
   * points at HEAD, so it threw -- but that check exists to work out which release branch CI dispatched
   * against, and it passes on the one checkout where a hand-run would do the most damage: a release branch
   * whose tip equals origin's, which is the ordinary state right after `npm run checkout`.
   */
  assertRunningInGitHubActions(
    'publish-release',
    'bump the version on this branch, commit and tag it, publish every package of this release to npm, and'
      + ' push the commit and the tag'
  );

  const isBeta = process.env['IS_BETA'] === 'true';

  /*
   * Which release branch CI dispatched against -- the workflow checks out a commit SHA, leaving the runner
   * detached, so the branch has to be recovered from the refs that point at it. Exactly one is expected, and
   * neither other answer is actionable: none means the commit is on no published branch, several means
   * nothing here can choose between them.
   */
  const branchNames = await getBranchNames('HEAD');
  const branchName = branchNames[0];

  /*
   * The second of two dispatches of one commit. The workflow's `concurrency` group held it until the first one
   * ended, and the first one pushed its version bump, so the branch has moved off this commit. The release that
   * was asked for exists, so this run ends green. It writes no `tagName`, which skips the steps after this one.
   */
  if (branchNames.length === 0) {
    const headShaOutput = await execFromRoot('git rev-parse HEAD', { isQuiet: true });
    const headSha = headShaOutput.trim();
    const releaseTagName = await findReleaseTagOfCommit(headSha);
    if (releaseTagName !== null) {
      console.log(`::notice::${headSha} was already released as ${releaseTagName}, so this run has nothing to publish.`);
      return;
    }
  }

  if (branchNames.length !== 1 || !branchName) {
    throw new Error(
      branchNames.length === 0
        ? 'No remote branch points at HEAD, so there is no release branch to publish from.'
        : `Expected exactly 1 remote branch pointing at HEAD, got ${String(branchNames.length)}: ${branchNames.join(', ')}.`
    );
  }

  // Checkout the branch so we're not in detached HEAD state (CI checks out the commit SHA, leaving us detached)
  await execFromRoot(`git checkout -B ${branchName} --track origin/${branchName}`);

  const branchSpec = parseBranchSpec(branchName);

  const latestVersion = await getLatestVersion(branchSpec.channel);
  const isLatest = branchSpec.obsidianVersion === latestVersion;

  // Before anything this run cannot take back. The version bump's commit and tag now stay local until the
  // publish that spends the version has succeeded (see `pushRelease`), so a refused publish costs nothing
  // but the run -- and this preflight is what makes even that cheap. It sits above `npm install` and
  // `npm run build`, not merely above the publish, because there is no reason to spend six minutes building
  // an artifact that was never going to be published, and because a bare `E404` does not say that the cause
  // is a form nobody filled in. It is not a hypothetical: it is what both dispatches did on 2026-09-14,
  // when the bump was pushed first and each attempt burned a minor version on top of the wasted build.
  await assertCanPublish(branchSpec, isLatest);

  await execFromRoot('npm install');

  /*
   * A step of its own rather than one of `npm run build`: `check-obsidian-package-update.ts` reads a failed build as
   * "does not build with this `obsidian` version" and drops the bump, so an advisory would be blamed on Obsidian.
   * After the install, because the check needs `node_modules` to see which install scripts npm blocked.
   * `--if-present`, because the older release branches do not have the script.
   */
  await execFromRoot('npm run --if-present check:dependencies');
  await execFromRoot('npm run build');

  /*
   * Runs the built implementations, the only code the package ships, in a real Obsidian of this version. It is also
   * the first such run on a branch CI cut, because GitHub starts no push workflow for a push another workflow made.
   * Electron needs a display, which `xvfb-run` gives it. `--if-present`, because the older release branches do not
   * have the script.
   */
  await execFromRoot('xvfb-run -a npm run --if-present test:integration');

  const {
    breakingChangeSubjects,
    nextVersion
  } = await updateNpmVersions(branchName, branchSpec, isBeta);
  const scopedTagName = buildScopedTagName(branchSpec, nextVersion);

  const scopedPackageName = getScopedPackageName(branchSpec);
  const zipFileName = `obsidian-typings-${nextVersion}-obsidian-${branchSpec.obsidianVersion}-${branchSpec.channel}.zip`;

  await publishScopedPackage(scopedPackageName);

  // The moment the version stops being reversible, and therefore the moment the refs describing it belong in
  // the remote. Everything below this line -- the zip, both wrappers, the GitHub release -- can fail without
  // costing a version number: the wrappers carry their own, derived from what is already published.
  await pushRelease(nextVersion, scopedPackageName, scopedTagName);

  /*
   * Written here, the moment the tag is on the remote, rather than at the end. `Create Release` runs whenever
   * `tagName` is set, so a failure below -- the zip, either wrapper -- still gets the pushed tag its GitHub
   * release. Written last, it lost one: on 2026-10-16 `obsidian-public-1.14.4-v1.9.0` was published and tagged,
   * the `-latest` wrapper's publish then died on a transient sigstore 409, and the release was never created.
   * A missing zip only costs the release that one asset; the action warns about an unmatched file and goes on.
   */
  await writeOutput({
    isBeta,
    releaseName: `${nextVersion} (${scopedPackageName})`,
    releaseNotesFileName: RELEASE_NOTES_FILE_NAME,
    tagName: scopedTagName,
    // The release page names this as the release's branch. Left unset, the action fell back to the default
    // branch, so every release page said `main` about a tag that is on a release branch alone.
    targetCommitish: branchName,
    zipFileName
  });

  await closeFirstReleaseIssueQuietly(branchSpec, nextVersion);

  /*
   * Everything below this line reads `README.md` off the worktree, and every one of them wants main's -- the
   * full docs -- rather than the per-version one `readme-generator.ts` writes onto a release branch from
   * `README.template.md`. Only the scoped package published above carries the branch README, which is the
   * whole reason this restore sits here rather than further up.
   *
   * Its position is load-bearing, and has already been silently wrong once. `6f8c1725` moved this call below
   * the publish so the versioned package would keep the branch README, and the zip went with it: back then
   * the zip was packed inside the same function as the publish, so one move changed two artifacts. The
   * comment naming the zip was written by that same commit, so main's README was always the intent and only
   * the code disagreed. Every release zip from 2026-05-15 until this fix shipped the branch one.
   */
  await execFromRoot('git restore --source=origin/main --worktree -- ./README.md');

  await packZipArtifact(zipFileName);

  if (!isLatest) {
    return;
  }

  const latestWrapperName = getLatestWrapperPackageName(branchSpec.channel);
  const currentWrapperVersion = await getPublishedVersion(latestWrapperName);
  const wrapperVersion = getNextWrapperVersion(latestWrapperName, currentWrapperVersion, isBeta);
  const wrapperRelease: WrapperReleaseOptions = {
    breakingChangeSubjects,
    scopedDependency: { name: scopedPackageName, version: nextVersion },
    tagName: scopedTagName
  };

  await updateLatestWrapper({
    ...wrapperRelease,
    channel: branchSpec.channel,
    currentWrapperVersion,
    wrapperVersion
  });

  if (branchSpec.channel === 'public') {
    await updateLegacyWrapper({
      ...wrapperRelease,
      currentLegacyVersion: await getPublishedVersion(LEGACY_PACKAGE_NAME),
      version: wrapperVersion
    });
  }
}

/**
Packs the release artifact the GitHub release attaches. Runs after the publish, and costs nothing if it fails.
*/
async function packZipArtifact(zipFileName: string): Promise<void> {
  await execFromRoot('mkdir build');
  await execFromRoot('cp -r dist build');
  await execFromRoot('cp README.md LICENSE CHANGELOG.md package.json build');
  await execFromRoot(['zip', '-r', zipFileName, '.'], { cwd: 'build' });
}

/**
 * Publishes the package prepared in `cwd` (the repository root when omitted), diagnosing a failure rather
 * than passing npm's own message through.
 *
 * npm's output is already in the log above whatever this throws; what it does not say is what to do about it.
 * The one cause worth naming is a missing publish right, because npm reports it as `E404` against a name that
 * plainly exists -- it answers an *unauthorized* `PUT` with **404**, not 401, since it will not confirm the
 * existence of something you may not read -- and that reads as a registry bug to whoever is looking at it.
 */
async function publishPackage(packageName: string, cwd?: string): Promise<void> {
  const publishOptions = cwd === undefined ? {} : { cwd };
  try {
    try {
      await execFromRoot('npm publish', publishOptions);
    } catch (error) {
      /*
       * One retry, for one transient: sigstore answering `409 an equivalent entry already exists in the
       * transparency log`, which is what killed the `-latest` wrapper's publish on 2026-10-16. npm writes the
       * provenance entry before it uploads anything, so the failed attempt published nothing, and a second
       * attempt signs afresh and logs a new entry. Every other failure is passed on unchanged.
       */
      if (!(error instanceof Error) || !error.message.includes(TLOG_CREATE_ENTRY_ERROR_CODE)) {
        throw error;
      }

      console.warn(`Publishing ${packageName} hit ${TLOG_CREATE_ENTRY_ERROR_CODE}; retrying once.`);
      await execFromRoot('npm publish', publishOptions);
    }
  } catch (error) {
    // The version is taken, so the publish right is not what is missing. Naming the trusted publisher here sent
    // the reader of the 2026-12-22 double dispatch off to attach one the package already had.
    if (error instanceof Error && getPlaceholderPublishRefusal(error.message) !== null) {
      throw new Error(
        `Publishing ${packageName} failed: npm already holds this version, staged or published. Another run most likely released it.`,
        { cause: error }
      );
    }

    throw new Error(
      `Publishing ${packageName} failed.${await describeMissingPublishRight(packageName)}`,
      { cause: error }
    );
  }
}

/**
Publishes the per-version package. This is the call that spends `package.json`'s version for good.
*/
async function publishScopedPackage(scopedPackageName: string): Promise<void> {
  // Publish as scoped package
  await editPackageJson((packageJson) => {
    packageJson.name = scopedPackageName;
  });

  // No `--access public`, and no `--provenance`. Every package this script publishes already exists and is
  // already public, so npm carries the existing access forward and the flag only re-asserts what is already
  // true -- while counting as a package-access change, the category npm now gates behind an interactive 2FA
  // challenge. Trusted publishing attaches provenance on its own, so the flag is redundant there too. A
  // package that does *not* exist yet cannot be published from CI at all; see `bootstrap-new-package.ts`.
  await publishPackage(scopedPackageName);

  // Restore original name for zip artifact
  await editPackageJson((packageJson) => {
    packageJson.name = 'obsidian-typings';
  });
}

/**
 * Pushes the version-bump commit and its tag, once the publish that spends that version has succeeded.
 *
 * This ordering is the whole of the fix: `npm publish` ships whatever `package.json` holds, so the bump
 * cannot move *after* the publish -- but the half that is hard to undo can. Committing and tagging locally
 * and pushing here means a refused publish leaves nothing but refs this runner discards, where it used to
 * leave a spent minor version and a tag pointing at a release that never happened. Both dispatches on
 * 2026-09-14 did exactly that.
 *
 * The failure this leaves is the mirror image, and is narrower by everything that used to sit between the
 * bump and the publish -- an `npm install`, a full build, and the publish itself. It is also the direction
 * that cannot be allowed to pass quietly: npm holds a version that no branch records, and a runner's
 * checkout does not outlive its job, so the commit and the tag are gone with it. Hence the diagnosis rather
 * than the raw git error, and hence a reconstruction that assumes nothing survived.
 */
async function pushRelease(nextVersion: string, scopedPackageName: string, scopedTagName: string): Promise<void> {
  try {
    await execFromRoot('git push origin --follow-tags');
  } catch (error) {
    throw new Error(
      dedent`
        ${scopedPackageName}@${nextVersion} IS PUBLISHED, but pushing the commit and tag that record it failed.

        An npm version cannot be republished, and this runner's checkout goes away with the job, taking the
        commit and the tag ${scopedTagName} with it. Re-dispatching without fixing this publishes nothing: the
        run reads the branch's unchanged package.json, computes ${nextVersion} again, and npm answers E403.

        Reconstruct both refs by hand, from a fresh checkout of the release branch:

          npm version ${nextVersion} --no-git-tag-version
          git commit -am "chore(release): ${nextVersion}"
          git tag -a ${scopedTagName} -m "${nextVersion}"
          git push origin --follow-tags
      `,
      { cause: error }
    );
  }
}

async function updateChangelog(branchName: string, branchSpec: BranchSpec, currentVersion: string, nextVersion: string): Promise<string[]> {
  const commitRange = await resolveCommitRange(buildScopedTagName(branchSpec, currentVersion));
  const breakingChanges = await getBreakingChanges(commitRange);
  const entries = await getChangelogEntries(commitRange);
  const creditsByCommit = await readContributorCredits({ entries, gitRange: commitRange.gitRange, repositoryUrl: REPOSITORY_URL });
  const section = composeChangelogSection({
    apiSurfaceDiff: await getApiSurfaceDiff(commitRange.baseTagName),
    branchName,
    breakingChanges,
    commitRange,
    creditsByCommit,
    entries,
    tagName: buildScopedTagName(branchSpec, nextVersion),
    version: nextVersion
  });

  assertContributorsCredited(section, creditsByCommit);

  await writeReleaseNotes(composeReleaseNotes(section, commitRange.baseTagName, buildScopedTagName(branchSpec, nextVersion)));
  await writeChangelog(prependChangelogSection(await readChangelog(), section));
  return breakingChanges.map((entry) => entry.subject);
}

async function updateLatestWrapper(options: LatestWrapperOptions): Promise<void> {
  const {
    channel,
    currentWrapperVersion,
    scopedDependency,
    wrapperVersion
  } = options;
  const wrapperName = getLatestWrapperPackageName(channel);
  const scopedPackageName = scopedDependency.name;

  // Create a temporary directory for the wrapper package
  await execFromRoot('mkdir -p .wrapper-tmp');

  const wrapperPackageJson = {
    dependencies: {
      [scopedPackageName]: `^${scopedDependency.version}`
    },
    description: `Latest obsidian-typings for Obsidian ${channel} releases.`,
    exports: {
      '.': {
        import: { types: './types.d.mts' },
        require: { types: './types.d.cts' }
      },
      './electron': {
        import: { types: './electron.d.mts' },
        require: { types: './electron.d.cts' }
      },
      './implementations': {
        import: { default: './implementations.mjs', types: './implementations.d.mts' },
        require: { default: './implementations.cjs', types: './implementations.d.cts' }
      },
      './lezer': {
        import: { types: './lezer.d.mts' },
        require: { types: './lezer.d.cts' }
      },
      './pdfjs': {
        import: { types: './pdfjs.d.mts' },
        require: { types: './pdfjs.d.cts' }
      },
      './pixi': {
        import: { types: './pixi.d.mts' },
        require: { types: './pixi.d.cts' }
      }
    },
    license: 'MIT',
    main: '',
    name: wrapperName,
    repository: REPOSITORY,
    type: 'module',
    types: './types.d.cts',
    version: wrapperVersion
  };

  await execFromRoot(`cat > .wrapper-tmp/package.json << 'EOF'\n${toJson(wrapperPackageJson)}\nEOF`);
  await execFromRoot('cp README.md .wrapper-tmp/README.md');
  await writeWrapperChangelog('.wrapper-tmp', wrapperName, currentWrapperVersion, {
    ...options,
    resolutionChain: [scopedDependency],
    version: wrapperVersion
  });
  await execFromRoot(`echo 'export type * from "${scopedPackageName}";' > .wrapper-tmp/types.d.mts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}";' > .wrapper-tmp/types.d.cts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/pixi";' > .wrapper-tmp/pixi.d.mts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/pixi";' > .wrapper-tmp/pixi.d.cts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/electron";' > .wrapper-tmp/electron.d.mts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/electron";' > .wrapper-tmp/electron.d.cts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/pdfjs";' > .wrapper-tmp/pdfjs.d.mts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/pdfjs";' > .wrapper-tmp/pdfjs.d.cts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/lezer";' > .wrapper-tmp/lezer.d.mts`);
  await execFromRoot(`echo 'export type * from "${scopedPackageName}/lezer";' > .wrapper-tmp/lezer.d.cts`);
  await execFromRoot(`echo 'export * from "${scopedPackageName}/implementations";' > .wrapper-tmp/implementations.d.mts`);
  await execFromRoot(`echo 'export * from "${scopedPackageName}/implementations";' > .wrapper-tmp/implementations.d.cts`);
  await execFromRoot(`echo 'module.exports = require("${scopedPackageName}/implementations");' > .wrapper-tmp/implementations.cjs`);
  await execFromRoot(`echo 'export * from "${scopedPackageName}/implementations";' > .wrapper-tmp/implementations.mjs`);

  await publishPackage(wrapperName, '.wrapper-tmp');
  await execFromRoot('rm -rf .wrapper-tmp');
}

async function updateLegacyWrapper(options: LegacyWrapperOptions): Promise<void> {
  const {
    currentLegacyVersion,
    scopedDependency,
    version
  } = options;
  const latestWrapperName = getLatestWrapperPackageName('public');

  await execFromRoot('mkdir -p .legacy-tmp');

  const legacyPackageJson = {
    dependencies: {
      [latestWrapperName]: `^${version}`
    },
    description: 'TypeScript type definitions for Obsidian\'s internal/unofficial APIs. Wrapper for @obsidian-typings/obsidian-public-latest.',
    exports: {
      '.': {
        import: { types: './types.d.mts' },
        require: { types: './types.d.cts' }
      },
      './electron': {
        import: { types: './electron.d.mts' },
        require: { types: './electron.d.cts' }
      },
      './implementations': {
        import: { default: './implementations.mjs', types: './implementations.d.mts' },
        require: { default: './implementations.cjs', types: './implementations.d.cts' }
      },
      './lezer': {
        import: { types: './lezer.d.mts' },
        require: { types: './lezer.d.cts' }
      },
      './pdfjs': {
        import: { types: './pdfjs.d.mts' },
        require: { types: './pdfjs.d.cts' }
      },
      './pixi': {
        import: { types: './pixi.d.mts' },
        require: { types: './pixi.d.cts' }
      }
    },
    license: 'MIT',
    main: '',
    name: LEGACY_PACKAGE_NAME,
    repository: REPOSITORY,
    type: 'module',
    types: './types.d.cts',
    version
  };

  await execFromRoot(`cat > .legacy-tmp/package.json << 'EOF'\n${toJson(legacyPackageJson)}\nEOF`);
  await execFromRoot('cp README.md .legacy-tmp/README.md');
  await writeWrapperChangelog('.legacy-tmp', LEGACY_PACKAGE_NAME, currentLegacyVersion, {
    ...options,
    resolutionChain: [{ name: latestWrapperName, version }, scopedDependency]
  });
  await execFromRoot(`echo 'export type * from "${latestWrapperName}";' > .legacy-tmp/types.d.mts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}";' > .legacy-tmp/types.d.cts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/pixi";' > .legacy-tmp/pixi.d.mts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/pixi";' > .legacy-tmp/pixi.d.cts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/electron";' > .legacy-tmp/electron.d.mts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/electron";' > .legacy-tmp/electron.d.cts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/pdfjs";' > .legacy-tmp/pdfjs.d.cts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/pdfjs";' > .legacy-tmp/pdfjs.d.mts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/lezer";' > .legacy-tmp/lezer.d.mts`);
  await execFromRoot(`echo 'export type * from "${latestWrapperName}/lezer";' > .legacy-tmp/lezer.d.cts`);
  await execFromRoot(`echo 'export * from "${latestWrapperName}/implementations";' > .legacy-tmp/implementations.d.mts`);
  await execFromRoot(`echo 'export * from "${latestWrapperName}/implementations";' > .legacy-tmp/implementations.d.cts`);
  await execFromRoot(`echo 'module.exports = require("${latestWrapperName}/implementations");' > .legacy-tmp/implementations.cjs`);
  await execFromRoot(`echo 'export * from "${latestWrapperName}/implementations";' > .legacy-tmp/implementations.mjs`);

  await publishPackage(LEGACY_PACKAGE_NAME, '.legacy-tmp');
  await execFromRoot('rm -rf .legacy-tmp');
}

async function updateNpmVersion(nextVersion: string): Promise<void> {
  await editPackageJson((packageJson) => {
    packageJson.version = nextVersion;
  });

  await editPackageLockJson((packageLockJson) => {
    packageLockJson.version = nextVersion;

    const defaultPackage = packageLockJson.packages?.[''];
    if (defaultPackage) {
      defaultPackage.version = nextVersion;
    }
  });

  // `CHANGELOG.md` rides in the release commit rather than in one of its own: it describes exactly the
  // version this commit sets, and `package.json`'s `files` array publishes it, so a release whose tarball
  // carried a changelog the branch did not would be the same lie in the other direction.
  await execFromRoot(`git add package.json package-lock.json ${CHANGELOG_FILE_NAME}`);
  await commit(`chore(release): ${nextVersion}`);
}

/**
 * Records the next version in the working tree, LOCALLY -- bumped, committed and tagged, nothing pushed.
 *
 * `npm publish` ships what `package.json` holds, so this has to run before the publish. Nothing it does
 * reaches the remote: {@link pushRelease} does that afterwards, and only if the publish went through.
 */
async function updateNpmVersions(branchName: string, branchSpec: BranchSpec, isBeta: boolean): Promise<NpmVersionsUpdate> {
  const currentVersionOutput = await execFromRoot('node -p "require(\'./package.json\').version"', { isQuiet: true });
  const currentVersion = currentVersionOutput.trim();
  const nextVersion = isBeta ? inc(currentVersion, 'preminor', 'beta') : inc(currentVersion, 'minor');
  if (!nextVersion) {
    throw new Error('Failed to increment version');
  }

  // Strictly BEFORE the release commit, and the ordering is the whole of it: the range ends at `HEAD`, so a
  // changelog generated after the bump would open every release with its own `chore(release):` line.
  const breakingChangeSubjects = await updateChangelog(branchName, branchSpec, currentVersion, nextVersion);

  await updateNpmVersion(nextVersion);

  const scopedTagName = buildScopedTagName(branchSpec, nextVersion);
  await annotateTag(scopedTagName, nextVersion);

  return { breakingChangeSubjects, nextVersion };
}

async function writeOutput($object: Record<string, unknown>): Promise<void> {
  const githubOutput = process.env['GITHUB_OUTPUT'] ?? '';
  if (!githubOutput) {
    console.warn('GITHUB_OUTPUT is not set');
    return;
  }

  const lines = Object.entries($object).map(([key, value]) => `${key}=${String(value)}`);
  await writeFile(githubOutput, lines.join('\n'), 'utf-8');
}

/**
 * Writes a wrapper's `CHANGELOG.md` into the folder it is published from: the file its currently published
 * version carries, with this version's section on top. See `helpers/wrapper-changelog.ts` for what the section
 * says and why.
 */
async function writeWrapperChangelog(
  folderName: string,
  packageName: string,
  currentVersion: string,
  sectionOptions: ComposeWrapperChangelogSectionParams
): Promise<void> {
  const section = composeWrapperChangelogSection(sectionOptions);
  const changelog = prependChangelogSection(await readPublishedChangelog(packageName, currentVersion), section);
  await writeFile(`${folderName}/${CHANGELOG_FILE_NAME}`, changelog, 'utf-8');
}

await main();
