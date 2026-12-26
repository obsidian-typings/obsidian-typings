import { wrapCliTask } from '@mnaoumov/typescript-dev-toolkit/cli-utils';
import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

await wrapCliTask(async () => {
  await execFromRoot('git fetch origin');
  await execFromRoot('git checkout origin/main -- workflow-scripts');
  await execFromRoot('git restore --staged workflow-scripts');

  // The file exists only after the checkout above, so its path is built at run time: a literal one fails the type check.
  await import(new URL('../workflow-scripts/release-beta.ts', import.meta.url).href);
});
