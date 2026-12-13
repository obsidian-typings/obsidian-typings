# Crawler pass for Obsidian catalyst 1.16.1

Run on 2026-12-13 against `release/obsidian-catalyst/1.16.1` at `33f3691e`. That branch was cut from `release/obsidian-catalyst/1.16.0`, so it carried the 1.16.0 internals unchanged.

## Method

The same method as [the 1.16.0 pass](crawler-pass-1.16.0.md). Obsidian 1.16.0 and 1.16.1 were harvested against **one** typings checkout. A member-level diff of the two harvests also covered the groups that no declared type is named for. Each change was then read in the formatted `obsidian.asar/app.js` of the `obsidian-versions` tags:

| Tag | `app.js` blob |
| --- | --- |
| `catalyst/1.16.0` | `218234873d2324b0396b46c80c3c7acbb9856e70` |
| `catalyst/1.16.1` | `4ca1b763bedc565908a8c64a169279a4514166d1` |

The removed-name check of the 1.16.0 pass was run too. It lists every member name the typings declare that occurs in the 1.16.0 `app.js` and nowhere in the 1.16.1 one. Beyond the harvest, it found `MobileTabSwitcher.cacheDir` and `.setupCacheDir`, and `MobileTabPreview.previewImgEl`.

## Result

The 1.16.1 harvest reported 27 types against the 1.16.0 typings. After the changes it reports three, the same three as the 1.16.0 harvest. They are explained under [Findings left as they are](#findings-left-as-they-are).

## New types

| Types | What they are |
| --- | --- |
| `PageSnapshots`, `PageSnapshot`, `PageTabSnapshot`, `PageHistorySnapshot`, `PageSnapshotEditorTop` | `Workspace.pageSnapshots`. On mobile, copies of the HTML of each tab and of the pages of each leaf's history. They are drawn in the tab switcher, while the app starts and while the history is swiped. |
| `LinkTarget` | A parsed link with the file it resolves to, taken by `Workspace.handleLinkTargetContextMenu`. |
| `EditorCodeFence` | The opening fence of the code block at the cursor, from `Editor.getCodeFence`. |
| `SuggestModalHeader`, `SuggestModalHeaderBackButton` | The header a suggest modal can show above its input. |
| `MenuAction` | An action of a menu, from `Menu.getActions`. The quick switcher lists them when it searches a file menu. |
| `QuickSwitcherState` | The state the quick switcher is restored to when it comes back from a file menu. |
| `NativeSearchFind` | The find-in-page owner of a `NativeSearch`. |

## Members added

| Type | Members |
| --- | --- |
| `Workspace` | `pageSnapshots`, `addOpenItems`, `addStandardFileItems`, `getSwipedLeaf`, `handleLinkTargetContextMenu`. `handleLinkContextMenu` takes a `source` for the `file-menu` event and returns whether it added items. |
| `WorkspaceLeaf` | `getFileForLinkedViews`, the file the backlinks, outline and similar views follow |
| `WorkspaceTabs` | `resizeObserver` |
| `Editor` | `findCalloutAt`, `findQuoteStart`, `findQuoteEnd`, `getCallout`, `getCodeFence`, `isCalloutHeader`, `isSelectionCodeBlock`, `isSelectionMathBlock`, `pushCalloutRemoval` |
| `SuggestModal` | `headerText`, `inputContainerEl`, `sharedRenderer`, `addHeader`, `drawsSharedRows` |
| `EditorSuggest` | `showPopover`, `closeNativeList` |
| `ConfirmationModal` | `showInputError`, `showNativeProgress` |
| `Menu`, `MenuItem` | `getActions`, `keyScope`; `hasAction` |
| `SwitcherPluginInstance`, `QuickSwitcherModal` | `searchFileMenu`, `show`, `showFiles`; `searchFileMenu`, `restore` |
| `GraphPluginInstance`, `BacklinkPluginInstance`, `OutgoingLinkPluginInstance`, `OutlinePluginInstance`, `PropertiesPluginInstance` | `onLeafMenu`. These plugins add their "Open linked view" item from the `leaf-menu` event now, no longer from `file-menu`. |
| `MarkdownPreviewRenderer`, `MarkdownPreviewView`, `MarkdownEditView`, `MarkdownView` | `measureAttachedSections`, `placeScroll`, `scrollInSection`; `measure`; `measure`; `keepScrollAsWidthChanges`. The view keeps its scroll position when its width changes. |
| `DragManager` | `dragId`, `endedDraggable`, `allowMobileDrop`, `getDraggable` |
| `NativeSearch` | `fieldFocused`, `find`, `hasFocus`, `isFind`, `isShown`, `blur`, `leave`, `stopListeningToPage`, `update` |
| `Commands`, `Keymap`, `FileManager` | `canExecute`; `getActiveScope`; `generateUnresolvedLink` |
| `AppSetting`, `SettingTab`, `Motion` | `scrollToSettingItem`; `loadSettingItems`; `settle` |

## Members removed or changed (breaking)

| Type | Change |
| --- | --- |
| `Workspace` | `getFileResultMenu`, `getLinkResultMenu` and `handleFileContextMenu` removed. The `file-menu` listener of the workspace adds the standard items through `addStandardFileItems`, and links go through `handleLinkTargetContextMenu`. |
| `EditableFileView` | `addFileMenuItems` removed |
| `EditorCallout` | `depth` removed. `findCallout` and `findCalloutAt` no longer return it. |
| `GraphPluginInstance`, `BacklinkPluginInstance` | `onFileMenu` removed, replaced by `onLeafMenu` |
| `BookmarksPluginInstance` | `onFileMenu` takes the menu and one file. In 1.16.0 it took four parameters but read one file only, and it was declared with an array. |
| `SwitcherPluginInstance` | `activeModal` is any `Modal`, because the search of a file menu is opened through it too |
| `SecretStorage` | `unsaved` removed. `catchUp` saves when the secrets were never read. |
| `ControlButtonGroup` | `sizedToButtons` and `setSizedToButtons` removed |
| `AppSetting` | `unregisterHeaderButtons` removed |
| `MobileTabSwitcher`, `MobileTabPreview` | `cacheDir`, `setupCacheDir` and `previewImgEl` removed. The tab switcher draws the tab snapshots of `Workspace.pageSnapshots`. |

## Findings left as they are

1. `Component.app` and `WorkspaceLeaf.setDimension`, which the 1.14.4 triage settled.
2. The `Notice` statics `nativePresenter`, `onPileChange` and `updatePile`, as in [the 1.16.0 pass](crawler-pass-1.16.0.md#findings-left-as-they-are).
3. `ElectronWindow.focusTime` is in the 1.16.0 harvest and not in the 1.16.1 one. The main process sets it, and the 1.16.0 pass found it only after a page reload, so it stays optional.

## Not declared

1. The three page builders new in the `interface` settings tab (`buildNavbarPageDef`, `buildEditorCommandsPageDef`, `buildButtonOrderItems`). The tab itself is not declared.
2. `removeBlocks` of the Markdown editor, which the crawler does not reach.
3. The static `Menu.webMenuDocument`, gone in 1.16.1, was never declared.
