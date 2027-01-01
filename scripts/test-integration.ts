import { wrapCliTask } from '@mnaoumov/typescript-dev-toolkit/cli-utils';
import { resolveToolCommand } from '@mnaoumov/typescript-dev-toolkit/package-manager';
import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

/*
 * The tests load the built `dist/cjs/implementations.cjs`, so they run after `npm run build`. It is not built here,
 * because `publish-release.ts` must test the very file it is about to publish.
 */
await wrapCliTask(async () => {
  await execFromRoot([...resolveToolCommand({ tool: 'vitest' }), 'run', '--project', 'integration-tests:desktop']);
});
