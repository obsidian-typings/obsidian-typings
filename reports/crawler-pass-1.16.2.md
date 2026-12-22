# Crawler pass for Obsidian catalyst 1.16.2

Run on 2026-12-22 against `release/obsidian-catalyst/1.16.2` at `4beda4d6`. That branch was cut from `release/obsidian-catalyst/1.16.1`. It also carried the changes of [the 1.16 triage](crawler-triage-1.16.md).

## Method

The same method as [the 1.16.1 pass](crawler-pass-1.16.1.md). Obsidian 1.16.1 and 1.16.2 were harvested against **one** typings checkout, and the two harvests were compared member by member. Each change was then read in the formatted `obsidian.asar/app.js` of the `obsidian-versions` tags:

| Tag | `app.js` blob |
| --- | --- |
| `catalyst/1.16.1` | `4ca1b763bedc565908a8c64a169279a4514166d1` |
| `catalyst/1.16.2` | `7a42a55682059dcd1c87e024c0d8be455f799a79` |

The removed-name check found five declared names that occur nowhere in the 1.16.2 `app.js`: `ConfirmationModal.nativeInputEl`, `Vault.configTs`, `NativeChrome.canShowAlert`, `Plugins.isDeprecated` and `Plugins.isInstalled`.

Two checks were new in this pass. Both parse the two `app.js` files with the TypeScript compiler and pair their classes by member names, so they also cover classes that the crawler never reaches:

1. The **class diff** lists the members that each class gained or lost. It found members the harvest missed, such as those of the editor search and of the mobile tab switcher.
2. The **signature diff** lists the methods whose parameters, `async` flag or kind of return value changed. A harvest does not compare those. It found the array buffers in `PluginReleaseFiles`, the `boolean` results of `Vault.writeJson` and `Plugins.saveConfig`, and `SwitcherPluginInstance.showFiles`, which returns the modal.

## Result

The 1.16.2 harvest reported 59 types against the unchanged typings, and the 1.16.1 harvest reported 18. After the changes, 1.16.2 reports the same 18 types as 1.16.1. The triage explains them.

## New types

| Types | What they are |
| --- | --- |
| `ManagedPlugins`, `ManagedPluginEntry`, `ManagedPluginCheck` | `Plugins.managed`. The plugins that a policy installs and enables: their files are checked, downloaded and repaired. |
| `ModalWindowHost`, `ModalWindow`, `ModalWindowSheetOptions` | `AppSetting.windowHost`, which shows a modal in a window or a native sheet of its own. |
| `SavedViewStateCallback`, `SavedViewStateVisitor`, `SavedViewStateHolder` | The callbacks of `Workspace.iterateSavedViewStates` and of the `view-state-invalidate` event. |
| `EditorPendingFormatting`, `EditorPendingFormat`, `EditorFormattingInfo`, `EditorFormattingType`, `ToggleMarkdownFormattingOptions` | A format can be turned on at an empty cursor, before any text is typed. |
| `StepperComponent`, `SettingStepperControl` | A number with a button on each side. Obsidian exports the class at runtime, but `obsidian` 1.16.0, the latest package, does not declare it. |
| `MenuSearch`, `MenuSearchOptions`, `MenuSearchTarget`, `MenuSearchBack` | The search of the menu of a suggestion, now shared by the quick switcher and the command palette. |
| `CommandPaletteState` | The state the command palette is restored to when it comes back from the menu of a command. |
| `NativeTabZoom`, `NativeTabZoomCover`, `NativeTabZoomRun` | `NativeChrome.tabZoom`, the native animation of the tab switcher on Android. |
| `PastedTable`, `PastedTableArea`, `TableCellCoordinates` | A table read from the clipboard, pasted into the cells of another. |

## Members added

| Type | Members |
| --- | --- |
| `Workspace` | `iterateSavedViewStates`, `saveAll`, and the events `backlink:in-document-change` and `view-state-invalidate` |
| `WorkspaceLeaf` | `replacedState` |
| `App`, `FileManager`, `FileSystemAdapter` | `replaceFramesWithWebviews`; `duplicateFile`; `findLink` |
| `Vault` | `configQueue`, `unsavedConfig` |
| `Editor` | `dispatchWithPendingToggle`, `getFormattingInfo`, `getInlineFormatting`, `getPendingFormats`, `getPendingFormatting`, `getPendingHighlight`, `insertCalloutRemoves`, `isComposingUnderPendingFormats`, `isWholeCalloutSelected`. `toggleMarkdownFormatting` takes options. |
| `MarkdownView` | `showInlineTitle`, `getBacklinkSetting`, `getBacklinksShown`, `getInlineTitleShown`, `onBacklinkInDocumentChange`, `toggleInlineTitle`, `updateInlineTitleDisplay`, and the static `registerSavedStateReset`. One tab can show or hide the inline title. |
| `MarkdownViewState`, `MarkdownBaseView` | `inlineTitle`; `contextMenuSelection` |
| `Setting` | `addStepper`. `setRowClick` takes an ARIA role. |
| `Command`, `Commands`, `HotkeyManager` | `aliases`, `editorIsActive`, `englishName`; `addPluginCommand`; `isRunningHotkey`, `runningHotkey` |
| `InternalPluginInstance` | `englishName`, on every core plugin |
| `Plugins` | `downloadQueue`, `enabledListUnreadable`, `failedLoads`, `lastDownloadAt`, `loadingPlugins`, `managed`, `manifestQueue`, `downloadManagedPlugins`, `enableAtStartup`, `findPluginLink`, `loadPluginOnce`, `readManifests`, `reloadPlugins`, `retryDownloads`, `shouldDisableAsDeprecated` |
| `CommandPalettePluginInstance`, `CommandPaletteModal` | `settingTab`, `isPinned`, `setPinned`, `togglePinned`; `createCommandMenu`, `getSuggestionMenu`, `onNativePromptAction`, `restore`, `togglePinnedInPlace` |
| `QuickSwitcherModal` | `menuSearch`, `getSwitcher` |
| `BacklinkPluginInstance`, `RandomNotePluginInstance`, `WorkspacesPluginInstance`, `SearchView` | `setBacklinkInDocument`; `getRandomFile`; `updateSavedViews`; `showSearch` |
| `EditorSearchComponent`, `SearchCursor` | `onDocChange`, `onNoteLoad`, `onNoteUnload`; `getIndexAndCount`, `mapChanges` |
| `TableEditor` | `pasteWhenSaved`, `readPastedMarkdown`, `writeGrid`, `writePasted` |
| `NativeChrome`, `MobileTabSwitcher` | `isPageCovered`, `tabZoom`, `canShowNotice`; `pendingCoverId`, `showToken`, `canZoomLeaf`, `fade`, `matchesSnapshotSize`, `stopZoom`, `zoom` |
| `PageSnapshots` | `snapshotTab` takes a function to await before a picture is taken |

## Members removed or changed (breaking)

| Type | Change |
| --- | --- |
| `ConfirmationModal` | `nativeInputEl` is now the array `nativeInputEls`. `pickNativeAction` takes the inputs and their values, and the callback of `NativeChromeMenus.showAlert` receives an array. |
| `Vault` | `configTs` removed. `writeJson` and `writeConfigJson` resolve to whether the file was written. |
| `Workspace` | `backlinkInDocument` removed. The setting is in the options of the backlinks plugin. |
| `Plugins` | `isDeprecated` and `isInstalled` removed. `saveConfig` resolves to whether the list was saved. `loadPlugin` can resolve to `null` or `undefined`, which 1.16.1 did too. `parseManifest` also takes an array buffer. |
| `PluginReleaseFiles` | The files are array buffers, no longer strings. |
| `AppSetting` | `quitRef` and `unloadHandler` moved to `windowHost`. `popout` is read-only. |
| `NativeChrome` | `canShowAlert` removed |
| `SwitcherPluginInstance`, `QuickSwitcherModal` | `searchFileMenu` and `onArrow` removed, replaced by `menuSearch`. `showFiles` takes no state and returns the modal. |
| `MarkdownView`, `MarkdownViewState` | `showBacklinks` and `backlinks` can be `null`, which follows the setting of the backlinks plugin. |
| `CommandPaletteOptions` | `pinned` is optional |
| `TableEditor` | `copySelection` and `pasteSelection` return whether they did anything, which 1.16.1 did too. |

## Findings left as they are

1. The 18 types that both versions report. See [the 1.16 triage](crawler-triage-1.16.md).
2. `SettingStepperControl` is not in the official `SettingControl` union, because a type alias cannot be extended from outside. A definition that uses it needs a cast.
3. `CommandPalettePluginInstance.modal` is `null` while the plugin is disabled, in both versions. It stays declared as always set.

## Not declared

1. The stores that managed plugins are read from and downloaded to.
2. The folder combobox, the callout popover, the bookmark modal and the setup modals of Obsidian Sync.
3. The native and web halves of the tab switcher's zoom, which `MobileTabSwitcher.zoom` starts.
4. The new members of the embedded Markdown component, because the typings declare none of its own.
5. Changes inside the bundled CodeMirror.
