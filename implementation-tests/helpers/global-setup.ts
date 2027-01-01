/**
 * @file
 *
 * Global setup of the implementation tests: one hidden Obsidian, on a temporary vault, with the built
 * `obsidian-typings/implementations` loaded in it the way a consumer loads it, by a community plugin.
 */

import type { PopulateFilesParams } from 'obsidian-integration-testing';

import {
  glob,
  readFile,
  stat
} from 'node:fs/promises';
import { createSetup } from 'obsidian-integration-testing/vitest-global-setup-plugin';

import { InternalPluginName } from '../../src/obsidian/implementations/constants/InternalPluginName.ts';
import { HOST_PLUGIN_ID } from './host-plugin-id.ts';
import { VAULT_FILES } from './vault-files.ts';

const BUNDLE_PATH = 'dist/cjs/implementations.cjs';
const SOURCE_FILES = 'src/obsidian/implementations/**/*.ts';

export const { setup, teardown } = createSetup({
  enableCommunityPlugins: [HOST_PLUGIN_ID],
  installPlugin: false,
  populate
});

/**
 * Refuses a bundle that is older than a source, whose tests would report on code that is gone.
 *
 * The harness checks this itself only for a plugin it installs. The build writes declaration files beside the sources
 * after the bundle, so those do not count.
 */
async function assertBundleIsFresh(): Promise<void> {
  const { mtimeMs: bundleTime } = await stat(BUNDLE_PATH);
  for await (const path of glob(SOURCE_FILES)) {
    if (path.endsWith('.d.ts')) {
      continue;
    }
    const { mtimeMs: sourceTime } = await stat(path);
    if (sourceTime > bundleTime) {
      throw new Error(`${BUNDLE_PATH} is older than ${path}. Run \`npm run build:generate-index\` and \`npm run build:implementations\` first.`);
    }
  }
}

/**
 * Turns the bundle into the `main.js` of a plugin that exposes the bundle's exports as `implementations`.
 *
 * Obsidian's own plugin loader then runs it, so the bundle gets the `require` a plugin gets.
 */
function composeHostPluginCode(bundleCode: string): string {
  return `${bundleCode}
{
  const implementations = module.exports;
  module.exports = class extends require('obsidian').Plugin {
    implementations = implementations;
  };
}
`;
}

async function populate(): Promise<PopulateFilesParams> {
  await assertBundleIsFresh();
  const pluginDirectory = `.obsidian/plugins/${HOST_PLUGIN_ID}`;

  return {
    ...VAULT_FILES,
    // A core plugin registers its views only while it is enabled, and several are disabled in a new vault.
    '.obsidian/core-plugins.json': JSON.stringify(Object.fromEntries((Object.values(InternalPluginName) as string[]).map((pluginName) => [pluginName, true]))),
    [`${pluginDirectory}/main.js`]: composeHostPluginCode(await readFile(BUNDLE_PATH, 'utf-8')),
    [`${pluginDirectory}/manifest.json`]: JSON.stringify({
      author: 'obsidian-typings',
      description: 'Loads obsidian-typings/implementations for its tests.',
      id: HOST_PLUGIN_ID,
      minAppVersion: '0.0.0',
      name: 'Implementations host',
      version: '1.0.0'
    })
  };
}
