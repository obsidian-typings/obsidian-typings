# obsidian-typings

TypeScript type definitions for Obsidian's internal/unofficial APIs.

## Topic Files: Read One Before the Work It Names

This file holds only what every edit here needs. The rest is in `.agents/docs/`. When a line below matches your work, read its file before you start:

1. **Changing a mirror of Electron, Pixi, PDF.js, CodeMirror or Lezer, an `integrations/` file, or a `dependencies` or `peerDependencies` entry of the published package:** [third-party-typings.md](.agents/docs/third-party-typings.md)
2. **A step of the release-branch `npm run build` fails, or you change a build step or a `tests/bundle-compat` scenario:** [build-gate.md](.agents/docs/build-gate.md)
3. **Any change under `docs/`, or an Astro or Starlight upgrade:** [docs-site.md](.agents/docs/docs-site.md)
4. **Changing a script, a script helper or an ESLint configuration, on `main` or a release branch:** [scripts-and-eslint.md](.agents/docs/scripts-and-eslint.md)
5. **Adding, updating, pinning or overriding a dependency, or `check:dependencies` fails:** [dependencies.md](.agents/docs/dependencies.md). There are three npm packages here, and a sweep covers all three
6. **Correcting or removing a declaration, or deciding which branches an addition lands on:** [supported-surfaces.md](.agents/docs/supported-surfaces.md)
7. **Generating anything from the git history, or changing how branches are merged:** [branch-history.md](.agents/docs/branch-history.md)
8. **Dispatching a release, changing `publish-release` or the changelog generator, or carrying a contributor's change to the other branch:** [publishing.md](.agents/docs/publishing.md)
9. **Cutting a branch for a new Obsidian version, its crawler pass, `check-obsidian-package-update`, or `main`'s README rows:** [new-obsidian-version.md](.agents/docs/new-obsidian-version.md)
10. **Running or changing `bootstrap-new-package`, or a publish fails with `E403`, `E404`, `E409` or `EOTP`:** [bootstrap-new-package.md](.agents/docs/bootstrap-new-package.md)
11. **Changing the typings of core search, the protocol handler or members that are unset before the layout is ready, or running `npm run probe`:** [runtime-models.md](.agents/docs/runtime-models.md)
12. **Adding or renaming a type under `src/obsidian/internals/`:** [type-names.md](.agents/docs/type-names.md)
13. **Changing `src/obsidian/implementations` or its tests, or `test:integration` fails on a release branch or in a release:** [implementation-tests.md](.agents/docs/implementation-tests.md)

**New text goes into a topic file, not here.** A new topic gets a line above in the same commit. Every agent session loads this whole file, so it stays under 40,000 characters. The folder is `.agents/docs/` and not one under `docs/`, because a push that touches `docs/` rebuilds the site and `lint:md` skips that folder.

## Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/obsidian-typings/obsidian-typings/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/obsidian-typings/obsidian-typings/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the version you used and your operating system.

## File Conventions

### Augmentations (`src/obsidian/augmentations/`)

These augment the official `obsidian` module using module declaration merging.

- Start with `import type` statements, then `export {};`, then `declare module 'obsidian' { ... }`.
- Each member has an `@official` or `@unofficial` tag in its TSDoc.
- The comment of an `@official` member is a **superset** of the official comment, never a replacement. The rule, its exceptions and what to do with a pull request on `obsidian-api` are in [`CONTRIBUTING.md`](CONTRIBUTING.md#the-comment-of-an-official-member); `build:validate-official-tsdoc` checks it.
- Interface-level TSDoc does NOT use `@public`/`@unofficial` (the per-member tags handle it).

### Internals (`src/obsidian/internals/`)

These are standalone exported interfaces for Obsidian's internal objects.

- Use plain `export interface` — no `declare module` or `export {}`.
- Interface-level TSDoc has both `@public` and `@unofficial` tags.
- Individual members do NOT repeat `@unofficial` (the interface-level tag covers them).

### File Organization

- One interface per file, file named after the interface (e.g., `Cli.d.ts` for `Cli`).
- When an interface has helper types (sub-records, entry types, etc.), place them in a directory named after the main interface, each in its own file (e.g., `Cli/Cli.d.ts`, `Cli/CliTreeNode.d.ts`, `Cli/CliHandlerEntry.d.ts`).

### Parallel Folder Structure (Augmentations ↔ Implementations)

- `implementations/constructors/augmentations/` must mirror the subdirectory structure of `augmentations/`.
- If an augmentation type is in `augmentations/{subdir}/Foo.d.ts`, its constructor getter must be in `implementations/constructors/augmentations/{subdir}/getFooConstructor.ts`.
- Types directly under `augmentations/` (not in a subdirectory) keep their getter directly under `implementations/constructors/augmentations/`.
- Enforced by ESLint rule `constructor-getter-placement` (`subdirectoryMismatch` message).

### Shared Conventions

- All imports use `import type` with explicit `.d.ts` extension in relative paths.
- Imports sorted alphabetically: `obsidian` imports first, then local relative imports.
- Multi-member imports from the same module use one `import type` block with members on separate lines.
- Properties use short single-line TSDoc: `/** Description. */`
- Methods use multi-line TSDoc with `@param` and `@returns` tags.
- Simple methods with no parameters can use short single-line TSDoc.
- `@param` format: `@param name - Description.`
- An `@example` code fence must be **closed before the tag block**. An unclosed fence swallows every tag after it, so `@official`, `@since` and `@deprecated` end up inside the code block instead of being tags — API Extractor never sees them and the rendered docs print them as code. Sixteen comments across fourteen declaration files carried this until it was gated in 2026-09, and no gate had reported one: `jsdoc/escape-inline-tags` is enabled over `src` on the release branches and correctly ignores an inline link *inside* a fence, which is exactly where two of them sat. `obsidian-typings/jsdoc-balanced-code-fences` now reports it and fixes it wherever a tag line follows the unclosed fence, which is the one place a closing fence can unambiguously go. It counts fences **per doc comment, not per file**, because a per-file parity count is wrong in both directions: a file with two unclosed fences has an even total, and a declaration whose string literal holds a triple backtick has an odd one — both shapes are present in this tree.
- HTML element variables are suffixed with `El` (e.g., `containerEl`, `styleEl`).
- Function-typed members use method shorthand — `done?(): void`, never `done?: () => void`. `@typescript-eslint/method-signature-style` rejects the property form outright, so this is enforced rather than preferred; a union such as `(() => void) | null` is not a function property signature and stays as it is.
- Bare keyword and colliding global bindings use a `$` prefix (`$event`, `$object`, `$module`), enforced by the shared `typescript-dev-toolkit/no-keyword-identifiers` rule. Preserve API property names, import/export names and parameter-property contracts; update `@param` names with renamed parameters. The release declaration layer enables this syntax-only rule independently of the shared type-aware tooling configuration.
- Inside interfaces, fields (properties) go first in alphabetical order, then methods in alphabetical order. `perfectionist/sort-interfaces` counts a method-shorthand member as a **method**, so a callback written in shorthand sorts into the method block rather than among the fields it reads like.
- A member added to an interface a consumer can **construct** is declared **optional**, even where Obsidian always initializes it. `ViewStateResult.close` and `.layout` are the case in point: `WorkspaceLeaf.setViewState` builds both beside the required `history` and neither is ever absent in practice, so required would model the runtime more closely — and would break every consumer that writes its own `{ history: false }` literal, `obsidian-test-mocks` among them. The pipeline only bumps minor, so that break would ship inside a release branch with no version change to signal it.

## L1. Keep Third-Party Typings Standalone

Copied third-party declarations are intentional. Obsidian exposes APIs from libraries such as Electron, MathJax, Pixi, PDF.js, CodeMirror and Lezer, but a consumer should not have to install every library merely to use these typings. Preserve this standalone-consumption goal; a local copy is not redundant just because an upstream declaration exists.

Do not replace these copies wholesale with upstream imports or add mandatory dependencies or peers as an incidental type-identity fix. A type-only import still requires the upstream declaration package to resolve, and making a peer optional does not make an unconditional import disappear. Preserve Obsidian's actual vendored API and its internal members rather than assuming the current upstream package describes it.

Standalone consumption and interoperability are separate requirements. A copied type crossing into an installed upstream API must remain compatible with that API, including private/protected member identity and the types reached through method signatures. Do not hide incompatibility with `any`, casts, or `skipLibCheck`. Validate both a consumer without the additional third-party packages and a consumer using the real library types. If an approach cannot satisfy both, establish and explain that conflict before changing the dependency contract; do not silently sacrifice standalone consumption.

Read [third-party-typings.md](.agents/docs/third-party-typings.md) before you change a mirror or a boundary: it describes the opt-in `/pixi`, `/electron`, `/pdfjs` and `/lezer` entry points and what each consumer scenario proves.

## Build Gate

The authoritative pre-commit gate for type changes is the **full `npm run build`**, not `build:compile`.

`build:compile` runs with `skipLibCheck` and does not run API Extractor, so it silently passes real defects. The full build additionally runs `build:validate-augmentation-coverage`, `build:validate-official-tsdoc`, `build:validate-types`, `build:extract-api`, `build:validate-bundle-types`, `build:copy-esm-bundle-types` and `build:validate-bundle`. What each one catches, and why, is in [build-gate.md](.agents/docs/build-gate.md).

Always run the full `npm run build` (plus `lint`, `spellcheck`, `format`) before committing type changes.

## Scripts run on plain `node`

Every script, on `main` and on both maintained release branches, runs as `node <script>.ts`, and Node strips the types itself (2026-12-25; `jiti` ran them before). That needs Node 24.12 or newer, which `devEngines.runtime` in each `package.json` enforces for `npm install` and `npm run` in this repository. It does not reach a consumer: npm ignores the `devEngines` of an installed dependency, and the published packages declare no `engines`.

- **Write only syntax Node can strip in a script**: no enum, parameter property or runtime `namespace`, and every relative import carries its `.ts` extension. The shared ESLint configuration reports the first kind. `src/` holds declarations only and is not affected.
- **The workflows run `node ./workflow-scripts/<script>.ts` too**, so their `setup-node` version must stay at 24 or newer.
- **A release branch loads `workflow-scripts/release.ts` from `main`**, so whatever that tree needs from Node, the maintained release branches need as well.
- **`docs/` stays on `@mnaoumov/typescript-dev-toolkit` 5**, because version 10 and later take Starlight 0.43 as a peer and the site is on 0.42. Its lockfile therefore still holds a transitive `jiti`, which no script here uses.

## Gates on `main`

`main` carries no build — it is the docs and tooling branch — so its whole gate is seven root npm scripts: `check:dependencies`, `lint`, `lint:md`, `format:check`, `spellcheck`, `test` and `typecheck`. [`verify.yml`](.github/workflows/verify.yml) runs all seven on every `push` and `pull_request` against `main`, plus three more inside the other two packages — `typecheck` in `workflow-scripts`, `typecheck` and `check:starlight-virtual-modules` in `docs` — and each gate carries `if: ${{ !cancelled() }}` so one push reports every problem it has rather than one per fix. They also fire from the pre-commit hook (`nano-staged` → `lint:fix` + `format` on staged `.ts`/`.mts`, `lint:fix` alone on `.astro`, `spellcheck` on everything staged, `lint:md:fix` on `.md`), which is the fast local pass and was never a substitute for the workflow: `nano-staged` is handed only the **staged** files, so a change that breaks a file it does not touch is invisible; `HUSKY=0` and `NANO_STAGED=0` are documented, supported opt-outs that a gitignored `.env` can park permanently (`wrapCliTask` from `@mnaoumov/typescript-dev-toolkit/cli-utils`, which every entry point runs through, gives every npm script one); `format:check`, `test` and `typecheck` are not in the hook at all; and a contributor has no hook installed until `npm install` has run. The `.astro` entry has no `format` beside it because dprint loads a TypeScript, a JSON and a markdown plugin and none of them formats Astro; it was added with `eslint-plugin-astro` in 2026-09, since before that a staged `.astro` change matched no task but `spellcheck`.

`npm run typecheck` exists in **all three** packages because it has to be run in all three, and the root `tsconfig.json` is the reason twice over. It does `include` `workflow-scripts/**/*.ts`, but it checks those files against the root's dependencies, `lib` and `target` rather than the subpackage's own — a near-miss, not a substitute for `npm run typecheck` inside `workflow-scripts`. It `exclude`s `docs` outright, so there the root gate is not a near-miss but a blank.

`workflow-scripts/tsconfig.json` sets `skipLibCheck: true`, against `@tsconfig/strictest`'s `false`, and the file itself carries the reasoning. In short: `false` earns its keep only where the `.d.ts` files *are* the product, which is the release branches; here it bought a permanently red `tsc --noEmit` on a transitive dependency's own declaration file (`eslint-import-context`, still unfixed upstream), and `skipLibCheck` has no per-package escape hatch. It skips declarations only — nothing about the scripts themselves is checked less strictly.

The `docs/` package has traps of its own in its type check, its Starlight declarations and its Markdown pipeline: [docs-site.md](.agents/docs/docs-site.md).

The script helpers and the in-house ESLint rules come from `@mnaoumov/typescript-dev-toolkit` and `@mnaoumov/typescript-lib`, on `main` and on the release branches: [scripts-and-eslint.md](.agents/docs/scripts-and-eslint.md).

**Do not reintroduce a copy.** When a helper the scripts need is missing from the packages, it gets exported from the package that owns it: `typescript-lib`, `typescript-test-toolkit` or `typescript-dev-toolkit`. What stays local is what is specific to this repo: `scripts/helpers/lint-md.ts` and `md-ignores.ts`, `workflow-scripts/helpers/git.ts`, `json.ts` and the release helpers, and everything under `docs/scripts/helpers/`.

## Switching between `main` and a release branch

`main` and each release branch have a root `package.json` of their own. That split is in `package.json`; `node_modules` does **not** follow it. There is one checkout and one install, and `git checkout` leaves the install exactly as the last `npm ci` built it, so moving between `main` and a release branch leaves the wrong dependency tree on disk. In the direction that has been measured it fails loudly and early: a release-branch `npm run build` against `main`'s install dies at the `lint` step with `Cannot find module 'eslint-plugin-jsdoc'`, because `main` carries neither `eslint-plugin-jsdoc` nor `eslint-plugin-tsdoc` while a release branch's `scripts/eslint-config.ts` requires both. **Run `npm ci` after checking out a release branch, and again after switching back** - the second one is the courtesy that keeps the next session on `main` from meeting the mirror image of this.

## Supported Surfaces

Only the **latest `release/obsidian-public/*`** and the **latest `release/obsidian-catalyst/*`** branches are actively maintained. Older release branches are frozen — type fixes and new modeling land on the two latest branches only. (Referred to by role, not by pinned version, so this stays current across releases.)

1. **A breaking correction lands when it is found.** This repo does not promise semver: every release is a minor, so ask whether a correction is right, not when it would be safe.
2. **An addition lands on both branches only where the member exists on both.** Check it against each branch's own Obsidian bundle.

The reasons and the measurements are in [supported-surfaces.md](.agents/docs/supported-surfaces.md).

## Reading a branch's history

**So read a branch with `--first-parent`, which is one line per landed task.** It turns catalyst's 739 commits ahead of `main` into 343, and public's 708 into 335, and on a multi-commit landing it shows the combined subject instead of the pieces - which is what a reader asking *"has this correction landed?"* wants. **`--no-merges` is the wrong traversal**, for that same reason read backwards: it drops the combined subject and keeps every piece (677 on catalyst), answering a narrower question worse.

Every task lands as a real commit plus an empty `--no-ff` merge, on purpose: [branch-history.md](.agents/docs/branch-history.md).

## Publishing

Releases are published from CI with npm trusted publishing, and there is no npm token in this repo. Never rename `publish-release.yml`: every package's trusted publisher is bound to that filename. Run `npm run check:dependencies` on the release branch before you dispatch a release. The rest is in [publishing.md](.agents/docs/publishing.md), [new-obsidian-version.md](.agents/docs/new-obsidian-version.md) and [bootstrap-new-package.md](.agents/docs/bootstrap-new-package.md).

## Documentation

This is a **multi-branch** repo (`main` + long-lived `release/obsidian-public/*` and `release/obsidian-catalyst/*` branches). This `AGENTS.md` lives **only on `main`** — it is intentionally absent from the release branches to avoid divergence. The topic files in `.agents/docs/` are on `main` only for the same reason. Edit them here.
