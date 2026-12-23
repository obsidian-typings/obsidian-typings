import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

import { findUnfinishedReleaseRun } from './helpers/duplicate-release.ts';

async function assertGitRepoClean(): Promise<void> {
  try {
    const stdout = await execFromRoot('git status --porcelain --untracked-files=all', { isQuiet: true });
    if (stdout) {
      throw new Error();
    }
  } catch {
    throw new Error('Git repository is not clean. Please commit or stash your changes before releasing a new version.');
  }
}

async function main(): Promise<void> {
  await assertGitRepoClean();
  await execFromRoot('git pull origin --rebase');
  await execFromRoot('git push origin');

  const [, , releaseKind] = process.argv;
  const isBeta = releaseKind === 'beta';
  const shaOutput = await execFromRoot('git rev-parse HEAD', { isQuiet: true });
  const sha = shaOutput.trim();

  // Not a failure: the release that was asked for is on its way, only not from this dispatch.
  const unfinishedRun = await findUnfinishedReleaseRun(sha);
  if (unfinishedRun) {
    console.log(`${sha} is already being released by ${unfinishedRun.url}, so it was not dispatched again.`);
    return;
  }

  // Trigger the release workflow on main directly, passing the exact commit to
  // release as an input. The release branches no longer contain a proxy workflow,
  // and a tag push cannot trigger a workflow that lives only on main, so the
  // workflow is dispatched explicitly here. The SHA is immutable, so no
  // intermediate "release-candidate" tag is needed to point CI at the commit.
  await execFromRoot(`gh workflow run publish-release.yml --ref main -f ref=${sha} -f isBeta=${String(isBeta)}`);
}

await main();
