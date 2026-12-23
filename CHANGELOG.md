# CHANGELOG

## 1.11.0

### Breaking changes

- fix(plugins): enable/disablePlugin take the user flag, and both enable paths return boolean
- fix(metadata-cache): iterateRefsForFile takes a TFile and a predicate over Reference
- fix(file-manager): drop iterateAllRefs, which has no runtime implementation
- fix(app): getSpellcheckLanguages returns null, so widen its declared return

### Other changes

- feat(types): declare SearchView.dom, the ResultDom the global search renders into

## 1.3.0

**Branch:** [`release/obsidian-public/1.13.7`](https://github.com/obsidian-typings/obsidian-typings/tree/release/obsidian-public/1.13.7)

**Commits:** [`obsidian-public-1.13.7-v1.2.0...obsidian-public-1.13.7-v1.3.0`](https://github.com/obsidian-typings/obsidian-typings/compare/obsidian-public-1.13.7-v1.2.0...obsidian-public-1.13.7-v1.3.0)

- fix(table-editor): correct signatures and base class against the 1.13.7 runtime ([`8e9916c`](https://github.com/obsidian-typings/obsidian-typings/commit/8e9916cc49ea546872abe94cee423a4c4eb8aabb))
- feat: type the TableEditor ([`c573ce4`](https://github.com/obsidian-typings/obsidian-typings/commit/c573ce45c87e90e1c3196806631432eba03a34ee)) ([#141](https://github.com/obsidian-typings/obsidian-typings/pull/141), thanks @saberzero1)
