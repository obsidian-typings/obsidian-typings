import { wrapCliTask } from '@mnaoumov/typescript-dev-toolkit/cli-utils';
import { resolveNativeTscCommand } from '@mnaoumov/typescript-dev-toolkit/native-typescript';
import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

await wrapCliTask(async () => {
  await execFromRoot([...resolveNativeTscCommand(), '--noEmit']);
});
