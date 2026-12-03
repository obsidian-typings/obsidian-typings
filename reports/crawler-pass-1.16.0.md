# Crawler pass for Obsidian catalyst 1.16.0

Run on 2026-12-03 against `release/obsidian-catalyst/1.16.0` at `ee70991b`. That branch was cut from `release/obsidian-public/1.15.1`, and had only the official API of `obsidian` 1.16.0 on top of it.

## Method

As in [the earlier passes](crawler-pass-1.15.1.md): Obsidian 1.15.1 and 1.16.0 were harvested against **one** typings checkout, and a member-level diff of the two harvests covered the groups that no declared type is named for. Each change was then read in the formatted `obsidian.asar/app.js` of the `obsidian-versions` tags:

| Tag | `app.js` blob |
| --- | --- |
| `1.15.1` | `8f2855f7021408dee6b0dfcc3a5af0d7cd9d3dd3` |
| `catalyst/1.16.0` | `218234873d2324b0396b46c80c3c7acbb9856e70` |

One check is new. The crawler reaches only what hangs off `app`, so it never sees a canvas, a date property or a clipboard manager. A script listed every member name the typings declare that occurs in the 1.15.1 `app.js` and nowhere in the 1.16.0 one. It finds removals only, and only of names nothing else uses, but it costs seconds. It found the removals in `App`, `MarkdownEditView`, `ClipboardManager`, `CanvasViewCanvas`, `NoteComposerPluginOptions`, `DatePropertyWidgetComponentBase` and `TagTreeItem`.

Line numbers refer to the 1.16.0 blob.

## Result

The 1.16.0 harvest reported 44 types. After the changes it reports four, all explained under [Findings left as they are](#findings-left-as-they-are).

## New types

1.16.0 can draw its toolbars, menus, alerts and notices with native controls on phones. Most new types belong to that.

| Types | Source | What they are |
| --- | --- | --- |
| `ControlButton`, `ControlButtonGroup`, `ViewHeaderButton` and their options | 59637-59820, 64697 | A button whose state sits in one object, so the native side can draw it too. Used by view headers, the settings, Sync and canvas. |
| `NavAction`, `NavActions` and their options | 64392-64480 | The actions of a view. They show as buttons, or in the "More options" menu. |
| `Popover` and its options | 75148 | The element behind suggestion lists, hover popovers and date pickers. |
| `Motion`, `ScreenSlide` and their options | 60176-60319, 107222-107396 | The slide between settings screens. |
| `NativeChrome`, `NativeSearch`, `NativeResults` and their parts | 128061, 131576, 155195 | `app.nativeChrome`, which is `null` outside the mobile apps. Only the members other classes use are declared. |
| `InlineRename` | 118508 | Renames a tree item in place. Replaces the rename members of the file explorer. |
| `TagRename`, `TagRenameResult`, `TagRenameMapping` | 74126 | Renaming a tag across the vault. |
| `EditorCallout`, `MenuSheetState`, `NoteParts`, `PropertiesDisplay`, `MarkdownViewSetViewOptions`, `DatePropertyInput` | 65179, 63203, 74903, 147835, 148088, 81721 | Values the members below use. |
| `PeleModule` and its parts, `Window.pele` | `lib/pele.min.js` 1.13.0 | The library that draws diagrams now. |
| `MermaidApi` | 90262 | The `mermaidAPI` object of the Mermaid compatible object. |

## Members added

| Type | Members |
| --- | --- |
| `App` | `nativeChrome`, `hasFloatingNavigation`, `hasNativeNavbar`, `openMobileFile`, `shareOrOpenFile`; `saveAttachment` takes the note |
| `AppSetting` | The header buttons, the slide, the native search and the hidden tabs. `SettingTab` gets `tabVisibility`. |
| `BacklinkPluginInstance` | `recountQueued`, `onResolved`, `onViewportMenu` |
| `BookmarksPluginInstance` | `findBookmark`, `getViewBookmark`, `openBookmarkModal`, `addBookmarkTabsItem` |
| `Cli` | `hasKnownExtension` |
| `ConfirmationModal`, `ConfirmationButton`, `Modal` | The native alert, the copy and "Done" buttons, `press` |
| `CustomCSS` | `events`, `loadedSnippets`, `loadedTheme` |
| `DataAdapterEx` | `readConcurrent` |
| `DragManager` | `touchEndWin`, `stopEdgeScroll` |
| `EditableFileView`, `TextFileView` | `finishEdits`, `addFileMenuItems`, `addShareMenuItem`, `getMoreOptionsShareFile` |
| `Editor` | Undo and redo checks, callout, code block and quote members |
| `EditorSuggest`, `PopoverSuggest`, `HoverPopover`, `SuggestModal`, `SuggestModalChooser` | `popover`, and the native list members |
| `FileManager` | `renameTag` and its helpers, the new-note memory, `loadTemplate`, `createFileAtPath`, `saveAttachment`, two queues. `insertIntoFile` also takes `NoteParts`, a text split into its content and its properties. |
| `HeaderDom`, `NavigationSearch` | `actions`, `addAction`, `addSearch`, `inMenu`, `headerDom` |
| `ItemView` | `_navActions`, `headerButtons`, `moreButton`, `createNavHeader` and helpers |
| `LinkValue` | `resolveTarget` |
| `MarkdownView` | `propertiesDisplay` and the members around it, `_isSourceView`, `_setView`, `_toggleSourceView`, `onViewportMenu` |
| `Menu`, `MenuItem`, `SheetPresenter` | Bottom sheet, native menu and quick title members |
| `MetadataCache` | `canContainLinks` |
| `MetadataTypeManager` | `registerType`, `unregisterType`, `setUserType` and the lookups behind `Plugin.registerPropertyType`. `setType` now logs a deprecation warning, so it is `@deprecated`. |
| `NoteComposerPluginInstance` | The methods for merging several notes |
| `Notice` | The timer, native and pile members |
| `PlatformEx` | `isFoldable`, `isFoldOpen`, `isFoldHalfOpen` |
| `Plugins` | `parseManifest` |
| `PropertiesPluginInstance`, `AllPropertiesView` | `onPropertyMenu`, `revealProperty` and helpers |
| `QueryController` | `onAppDateFormatChange` |
| `SecretStorage` | `loaded`, `unsaved`, `catchUp`, `reloadIfUnread`, `save` |
| `SyncPluginInstance` | `statusButton`, `unregisterStatusButton`, `addStatusIconMenuItems` |
| `TagView` | The renaming, moving and merging of tags |
| `Tree`, `InfinityScroll`, `TreeCollapsibleItem` | `setAllCollapsed`, `slideChildren` |
| `Workspace`, `WorkspaceLeaf` | Context menu helpers, `getRootLeafCount`, `collapseOpenDrawer`, `onOpenMoreOptionsMenu`, `addMenuSections` |
| `AppVaultConfig`, `ConfigItem` | `newFileTemplate`, `mobileNativeInterface` |

## Members removed or changed (breaking)

| Type | Change |
| --- | --- |
| `App` | Static `getOverrideConfigDir` removed. It is a plain function now. |
| `AppSetting` | `backButtonEl` became `backButton`, a `ControlButton`. |
| `BacklinkComponent`, `BookmarksView`, `OutlineView`, `SearchView`, `TagView`, `FileExplorerView` | The button elements and toggles of the navigation header removed. The actions sit in `NavActions`. |
| `FileExplorerView`, `SearchView`, `TagView` | Extend `ItemView`, no longer `View` directly. |
| `BookmarksPluginInstance` | `bookmarkLookup` is a `Map`. `urlBookmarkLookup` removed. |
| `CanvasViewCanvas` | `undoBtnEl`, `redoBtnEl` became `undoButton`, `redoButton`. They and `quickSettingsButton` are `ControlButton`s. |
| `ClipboardManager` | `getPath` became `getSourceFile`. `insertAttachmentEmbed` and `saveAttachment` removed. |
| `DatePropertyWidgetComponentBase` | Rebuilt around `dateInput`. `inputEl`, `date`, `dirty`, `hoverPopup`, `buildInput`, `format`, `parse` removed. |
| `FileManager` | `insertIntoHeadingSection` and `HeadingSectionParts` removed. |
| `ItemView` | `onMoreOptions` removed. `WorkspaceLeaf.onOpenMoreOptionsMenu` opens the menu. |
| `MarkdownEditView`, `MarkdownScrollableEditView` | `updateBottomPadding` removed. |
| `Mermaid` | `loadMermaid()` returns a small object over Pele with only `initialize`, `parse`, `render` and `mermaidAPI`. The other nine members, and the seven types only they used, removed. |
| `NoteComposerPluginInstance` | `getSelectionUnderHeading` became `getHeadingRange`, with offsets in `HeadingInfo`. The option `askBeforeMerging` removed. |
| `TagTreeItem` | `tagView` removed. Use `tree.view`. |

## The leads from the API

1. **Pele**: `pele` is a global script loaded on demand, like PixiJS, so `Window.pele` is optional. `pele.mount` draws the diagrams in notes.
2. **`FileManager.createNewNote`** does not replace `createNewMarkdownFile` or `createNewMarkdownFileFromLinktext`. Both are still there. It adds the template and the default folder, and remembers the note as new.
3. **`Plugin.registerPropertyType`** goes to `MetadataTypeManager.registerType(pluginId, property, type)`. The first plugin to register a property wins. The type is not saved to `types.json`.

## Findings left as they are

1. `Component.app` (derived attribution) and `WorkspaceLeaf.setDimension` (inherited from `WorkspaceItem`) are the two findings the 1.14.4 triage settled.
2. `Notice` still reports `nativePresenter`, `onPileChange` and `updatePile`. They are statics, declared in `namespace Notice`. The crawler matches `window.Notice` with the instance type.
3. `ElectronWindow.focusTime` and `.loaded` are in the 1.15.1 harvest too. The main process sets them on its own window object, so they are no change of 1.16.0, and were left for a pass over `ElectronWindow`. That pass was made on 2026-12-03, and both are declared optional on both branches. A probe of 1.15.1 and 1.16.0 found neither on a cold start, in the main window or in a popout, and both after a page reload, because `@electron/remote` copies the members of the window once. `loaded` is set only on vault windows.

## Not declared

The native interface is only declared as far as other classes use it. Its private classes run on phones, where this pass did not look at live objects.
