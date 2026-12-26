import { execFromRoot } from '@mnaoumov/typescript-dev-toolkit/root';

// Clean, generate API docs from release branch sources, build the static site, then check it
const ARGS_START = 2;
await execFromRoot(['node', 'scripts/clean.ts']);
await execFromRoot(['node', 'scripts/setup.ts']);
await execFromRoot(['node', 'scripts/generate-og-images.ts']);
await execFromRoot(['astro', 'build', ...process.argv.slice(ARGS_START)]);
await execFromRoot(['node', 'scripts/check-unrendered-alerts.ts']);
