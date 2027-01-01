import { readFileSync } from 'node:fs';
import process from 'node:process';
import { defineConfig } from 'vitest/config';

const SHARED_EXCLUDE = ['node_modules', 'dist'];
const BIG_TIMEOUT_IN_MILLISECONDS = 30_000;
const HOOK_TIMEOUT_MULTIPLIER = 4;
const IMPLEMENTATION_TEST_FILES = 'implementation-tests/**/*.desktop.integration.test.ts';
const SCRIPTS_TEST_FILES = 'scripts/**/*.test.ts';
const isCi = Boolean(process.env['CI']);

export const config = defineConfig({
  test: {
    exclude: SHARED_EXCLUDE,
    globals: false,
    projects: [
      {
        // The scripts tree is plain Node tooling: the repo's own ESLint rules are tested with the typescript-eslint
        // rule tester, which needs the real Node runtime.
        test: {
          environment: 'node',
          exclude: [...SHARED_EXCLUDE],
          include: [SCRIPTS_TEST_FILES],
          name: 'unit-tests:scripts'
        }
      },
      {
        // The runtime code under `src/obsidian/implementations`, in the real Obsidian the branch is for.
        test: {
          environment: 'node',
          environmentOptions: {
            obsidianTransport: {
              // The default is in `dist/`, which is published whole, and a release runs these tests before it publishes.
              failureArtifactsDirectory: 'integration-test-failures',
              isObsidianAppVisible: false,
              // A CI runner has no Obsidian installed, so its shell is downloaded there. A catalyst build has no shell.
              ...(isCi && { obsidianInstallerVersion: 'public-latest' }),
              obsidianVersion: readObsidianVersion(),
              // The shell that is downloaded on a Linux CI runner cannot use Chromium's sandbox.
              shouldDisableSandbox: isCi,
              type: 'obsidian-cdp'
            }
          },
          fileParallelism: false,
          globalSetup: ['implementation-tests/helpers/global-setup.ts'],
          hookTimeout: BIG_TIMEOUT_IN_MILLISECONDS * HOOK_TIMEOUT_MULTIPLIER,
          include: [IMPLEMENTATION_TEST_FILES],
          name: 'integration-tests:desktop',
          setupFiles: ['obsidian-integration-testing/vitest-setup', 'implementation-tests/helpers/setup.ts'],
          testTimeout: BIG_TIMEOUT_IN_MILLISECONDS
        }
      }
    ]
  }
});

/**
 * Reads the Obsidian version of this branch off the link to the branch in its README, which the branch cut writes.
 *
 * The checked-out branch does not tell it: a task branch has a name of its own, and CI can check out a commit.
 */
function readObsidianVersion(): string {
  const version = /\/tree\/release\/obsidian-(?:catalyst|public)\/(?<Version>[\d.]+)"/.exec(readFileSync('README.md', 'utf-8'))?.groups?.['Version'];
  if (version === undefined) {
    throw new Error('README.md has no link to a release branch, so the Obsidian version to test in is unknown.');
  }
  return version;
}
