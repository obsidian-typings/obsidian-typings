# The tests of the implementations

`src/obsidian/implementations` is the only code of the package that runs in a user's plugin. Its tests are in `implementation-tests/` on the release branches, beside the sources, and run in a real Obsidian of the version the branch is for. `scripts/vitest-config.ts` reads that version off the link to the branch in `README.md`, so a new branch needs no edit.

Run them with `npm run test:integration`. They load the built `dist/cjs/implementations.cjs`, the file that ships, so build first: `npm run build`, or only `npm run build:generate-index` and `npm run build:implementations` after a change to an implementation. A bundle older than a source is refused. A hidden Obsidian opens a temporary vault, in which a small community plugin loads the bundle.

## What is tested, and what is not

1. **Every constructor getter** has one row in a table test that is compared with the folder, so a new getter without a check fails. The getter must return the class of a live object that the running app made, from `helpers/constructor-samples.ts`. Where the app holds one instance and the getter reads the class off it, the class must define a method of its own, from `helpers/own-methods.ts`.
2. **Each constant** is compared with what the app registers, both ways. All core plugins are enabled in the test vault, because a disabled one registers no view.
3. **Each function and guard with logic** has a test for everything its documentation promises.
4. **`getPlatformEx` and `getDataAdapterEx` have none.** Each only casts a value, so a test would repeat the line it tests.
5. **There is no unit test with mocks.** The danger is that Obsidian changes, and a mock repeats our own belief about it. `CustomArrayDictImpl` is compared with the class of the app, step by step.
6. **Nothing needs Android.** The classes only a mobile vault uses, such as `CapacitorAdapter`, are in the desktop bundle too. A class that only the mobile layout has an instance of, such as `WorkspaceMobileDrawer`, is tested through `withMobileLayout` of `obsidian-integration-testing`, which reloads the window into that layout and back. Such a test has a file of its own, and the class is listed in `MOBILE_LAYOUT_CLASS_NAMES`.
7. **A class the app does not export needs a live instance.** `obsidian.d.ts` declares classes that are `undefined` at run time, so an import compiles and returns nothing. Read the class off an object the getter makes, or off one the app holds. When the app makes one only for a moment, as it makes `Tasks` while it quits, there is no getter.

## When they run

1. **On each push to a release branch**, by `.github/workflows/test-implementations.yml`, which is on the release branches because GitHub takes a push workflow from the pushed branch. A new branch inherits it.
2. **Before each release**, in `publish-release.ts`, over the file it is about to publish. GitHub starts no push workflow for a push another workflow made, so this is also the first run on a branch that CI cut. A failure stops the release: fix the implementation, or record the defect as below.

## A known defect is a test that is expected to fail

A wrong implementation gets an issue or a task of its own, and its test stays, as `it.fails` or as an entry in a list such as `KNOWN_DEFECTS`. Once the implementation is right, that test goes red, and the `it.fails` or the entry goes in the same commit.

## Traps

1. **Never `await` an Obsidian component, and never return one from an async function.** A component has a `then` method that calls back with the component itself, so the promise never settles and the page hangs. Return it inside an object.
2. **A test must not import the generated `src/obsidian/implementations/index.ts`.** `lint` and `build:compile` run before it exists in a fresh checkout. `helpers/implementations.ts` types each function from its own file.
3. **A callback runs in Obsidian, from its source text**, so it reaches nothing outside itself. Pass data and functions through `input`.
4. **The package publishes all of `dist/`**, and the harness saves the screenshot and the state of each failed test there by default, the expected failures included. `scripts/vitest-config.ts` sends them to `integration-test-failures/`, which `git` ignores. Keep it so, because a release runs the tests before it publishes.
5. **The test files run in any order, each in the same window.** A file must leave the window as it found it. CI has no record of earlier runs, so it starts with the largest files, and a local run starts with the files that failed or were slow. Before you push a change, run the suite in the order of CI too: delete `node_modules/.vite/vitest`, then `npm run test:integration`. Run the changed file alone as well: `npx vitest run --project integration-tests:desktop implementation-tests/<file>`.
6. **Close a popout window in the code that opened it.** Up to version 19.2.0, `obsidian-integration-testing` can attach to an open popout instead of the window of the vault. Every later file then fails with `Failed to load obsidian module`, which says nothing about a popout. `iterateRootLeaves()` does not visit a popout's leaves, and `getMostRecentLeaf()` does.
7. **An implementation that needs a leaf creates one with `new WorkspaceLeaf(app)` and never puts it in the workspace.** `createLeafInTabGroup()` returns the most recent tab itself when that tab is empty, so detaching its result closes a tab the user has open, and it throws `No tab group found.` when no tab is open. Detach the new leaf all the same: that closes the empty view it opened.
8. **Call `component.load()` right after `new Component()` in an implementation that renders.** `unload()` does nothing on a component that was never loaded, so its registered cleanup never runs and the render stays in the page. Until 2027-01-01 `evaluateBaseHeadless` and `getBasesQueryConstructor` left an element behind on each call for that reason.
