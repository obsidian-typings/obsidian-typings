import { defineConfig } from 'vitest/config';

const DOCS_TEST_FILES = 'docs/scripts/**/*.test.ts';
const SCRIPTS_TEST_FILES = 'scripts/**/*.test.ts';
const SHARED_EXCLUDE = ['node_modules', 'dist'];
// These tests start real `node` children (`workflow-scripts/helpers/exec.test.ts`) or load the TypeScript compiler
// through ts-morph (`docs/scripts/helpers/api-doc-jsdoc.test.ts`), and vitest's 5 s default is shorter than either on a
// loaded machine: on 2026-12-06, with five bulk items on two processors, three `npm test` runs failed a different case
// each on the 5 s timeout (5033 ms, 5162 ms, then the first ts-morph case) while every assertion held. Inline project
// configs do not inherit the root `test` options, so each project sets it.
const TEST_TIMEOUT_IN_MILLISECONDS = 30_000;
const WORKFLOW_SCRIPTS_TEST_FILES = 'workflow-scripts/**/*.test.ts';

export const config = defineConfig({
  test: {
    exclude: SHARED_EXCLUDE,
    globals: false,
    projects: [
      {
        // `workflow-scripts` is a separate npm package, but it is tested from HERE rather than with a vitest of
        // its own: a second install under `workflow-scripts/node_modules` would hand a test importing `vitest` a
        // different instance from the runner executing it. Its own imports (`semver`) still resolve through its
        // own install, which `verify.yml` performs before `npm test`. Only `main` has this project -- the
        // release branches `.gitignore` `/workflow-scripts`.
        test: {
          environment: 'node',
          exclude: [...SHARED_EXCLUDE, 'workflow-scripts/node_modules'],
          include: [WORKFLOW_SCRIPTS_TEST_FILES],
          name: 'unit-tests:workflow-scripts',
          testTimeout: TEST_TIMEOUT_IN_MILLISECONDS
        }
      },
      {
        // `docs` is the third npm package, tested from here for the same reason `workflow-scripts` is: its
        // tests take `vitest` from the root install, and its own imports (`unist-util-visit`) resolve through
        // its own install, which `verify.yml` also performs before `npm test`.
        test: {
          environment: 'node',
          exclude: [...SHARED_EXCLUDE, 'docs/node_modules'],
          include: [DOCS_TEST_FILES],
          name: 'unit-tests:docs',
          testTimeout: TEST_TIMEOUT_IN_MILLISECONDS
        }
      },
      {
        // The root package's own tooling, such as the markdown link checker in `scripts/helpers/lint-md.ts`.
        test: {
          environment: 'node',
          include: [SCRIPTS_TEST_FILES],
          name: 'unit-tests:scripts',
          testTimeout: TEST_TIMEOUT_IN_MILLISECONDS
        }
      }
    ]
  }
});
