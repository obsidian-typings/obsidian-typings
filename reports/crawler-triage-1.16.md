# Crawler triage for Obsidian 1.16

Run on 2026-12-22. This is a full triage of what the crawler reports, not a difference between two versions. Since [the 1.16.1 pass](crawler-pass-1.16.1.md) the crawler samples by kind, names classes that are held only as constructor values, and compares the static members of each export. So it names many groups it could not name before, and their undeclared members were never triaged.

## Method

Each harvest came from a live, isolated Obsidian of that version. The findings were then read in the formatted `obsidian.asar/app.js` of the `obsidian-versions` tags:

| Harvest | Typings branch | `app.js` tag and blob |
| --- | --- | --- |
| 1.16.1 | `release/obsidian-catalyst/1.16.2` | `catalyst/1.16.2`, `7a42a55682059dcd1c87e024c0d8be455f799a79` |
| 1.15.1 | `release/obsidian-public/1.15.1` | `1.15.1`, `8f2855f7021408dee6b0dfcc3a5af0d7cd9d3dd3` |

The 1.16.1 harvest was used on the 1.16.2 branch on purpose, so that the change from 1.16.1 to 1.16.2 stays the subject of its own pass. Each member was checked in the 1.16.2 source before it was declared.

## Result

The 1.16.1 harvest reported 69 declared types before the changes and 18 after them. The 1.15.1 harvest reported 64 before and the same 18 after. They are explained under [Findings left as they are](#findings-left-as-they-are). The Sync and Publish classes among them were declared later the same day, see [Sync and Publish](#sync-and-publish). So were the `MarkdownPreviewRenderer` fields and the settings tabs, see [Preview renderer and settings tabs](#preview-renderer-and-settings-tabs).

## Corrected

1. `SettingTab.setting` and the constructor parameter are `AppSetting`, not the `Setting` row class. The wrong type made the crawler report about 120 `AppSetting` members as missing from `Setting`.
2. `CodeMirrorEditor.resizeImage` takes `'grow'` or `'shrink'` and a number of steps. It was declared with a numeric delta.
3. The `allProperties` constructor parameter of `BasesQueryResult` is a list of property ids.

## Members removed (breaking)

None of these exists on its class in either version.

| Type | Members |
| --- | --- |
| `MarkdownView` | `collapseProperties`, `editProperty`, `focusMetadata`, `shiftFocusAfter`, `shiftFocusBefore`, `toggleCollapseProperties`. Use `focusAfterMetadata` and `focusBeforeMetadata`, or `metadataEditor`. `FocusMetadataOptions` went with them. |
| `FilePropertiesView` | `shiftFocusAfter`, `shiftFocusBefore`. The class has `focusAfterMetadata` and `focusBeforeMetadata`, which do nothing. |
| `WebviewerPluginInstance` | `pendingIgnoredURLs`, `openUrlExternally` |

## Statics added

`BasesEntry.FILE_PROPERTIES`, `BasesView.getGroupId`, `ConfirmationButton.create`, `FileSystemAdapter.existsSync`, `MarkdownView.VIEW_TYPE`, `MenuItem.create`, `ObjectValue.fromFrontMatter`, `SuggestModal.closing`, `WorkspaceTabs.createFrom`, `Menu.nativePresenter` and `.useNativeMenu`, `MarkdownRenderer.postProcess` and `.toggleCheckbox`, and these two groups:

1. `Keymap`: `global`, `compileModifiers`, `decompileModifiers`, `getModifiers`, `hasShift`, `init`, `isMatch`, `isModifierKey`
2. `MarkdownPreviewRenderer`: `postProcessors`, `recyclers`, `belongsToMe`, `registerRecycler`, `unregisterRecycler`

## Members added

| Area | Types |
| --- | --- |
| Core plugin instances | bases, daily notes, editor status, file recovery, footnotes, outgoing links, outline, page preview, properties, random note, slash command, slides, tag pane, templates, unique note creator, web viewer, word count |
| Switcher and native results | `QuickSwitcherModal`, `FileSuggestModal`, `NativeResults` |
| Views | `MarkdownView` (`initialScope`, `titleHistory`), `TextFileView._pendingSave`, `FilePropertiesView`, `GraphView.showSearch`, `LocalGraphView.renderedFile`, `OutlineView.cachedFile`, the Bases file view's `showSearch` |
| Bases | `QueryController` (`displayMenu`, `groupFolds`, `groupMenu`), `BasesViewConfig`, `BasesQueryResult`, `BasesEntry` |
| Settings | `SettingGroup` (`searchContainerEl`, `settings`), `ButtonComponent.isClickRunning`, `SecretComponent`, `SliderComponent` |
| Editor | `CodeMirrorEditor` (`_handlers`, `cm6Query`, `livePreview`, `virtualSelection`) |
| Other | `CapacitorAdapterFs.appendBinary` |

The candidate fields, which the crawler sees assigned by a method and never observes, were each confirmed in the source and declared: `AbstractInputSuggest.runnable`, `ConfirmationButton.isInitialFocus`, the five `FileValue._cached*` fields, `HoverPopover.observer`, `Modal.onCloseCallback`, `MomentFormatComponent.defaultFormat`, `ProgressBarComponent.value`, and `WorkspaceWindow.childWindowCleanup` and `.size`.

## Sync and Publish

These two class families were declared in a change of their own:

1. `SyncPluginInstance` is also an `Events`, with the events `new-log` and `status-change`. New types cover its server connection, encryption provider, retry delay, activity log and history.
2. `SyncView` extends `ItemView`, not `View`. The wrong base made the crawler report the `ItemView` members as missing.
3. `PublishModal` holds one section object per step. All of them share the `PublishSection` base, which the callback of `PublishPluginInstance.openModal` must return. That is a breaking change.
4. The file lists hold file rows and folder rows, which share the `PublishTreeItem` base.

What the server sends was typed from the fields that `app.js` reads. A response that it ignores is `unknown`. On the same harvests the six types report nothing more, except the optional `SyncView.previousRefreshDate`, which is set only once the list has been built.

## Preview renderer and settings tabs

1. `MarkdownPreviewRenderer` has its 29 instance fields. `RendererSection` is complete, and the renderer's methods take it instead of `unknown`.
2. `ReadViewRenderer` was removed. It declared `MarkdownPreviewRenderer` a second time, for `MarkdownPreviewView.renderer`.
3. Each built-in settings tab has its own type in `internals/setting-tabs/`, and `BuiltInSettingTabsMapping` maps the tab ids to them. `AppSetting.openTabById` and `.findTabById` return that type for a literal id.
4. A core plugin's tab is an `InternalPluginInstanceSettingTab<Instance>`, because it adds only `plugin` and `instance`. Sync has `SyncSettingTab`. These tabs extend `SettingTab`, not `PluginSettingTab`, so `InternalPlugin.addSettingTab` takes the former.
5. `FootnoteSuggest` was added. `FileSuggest`, the `[[` suggest, already held `suggestManager`.
6. These were removed, because neither version has them: `SettingTab.installedPluginsEl` and `HotkeysSettingTab.updateHotkeyVisibility`. `setQuery` or `renderHotkeyList` replaces the latter. `SettingTab.plugin` moved to the tabs that have it.

A new member of a built-in tab goes on that tab's type, never on `SettingTab`. The crawler still reports the group, because it names every built-in tab `SettingTab` by path. To check a new version, look each reported name up in `internals/setting-tabs/`: on both harvests, every one is declared there.

## Names that occur nowhere in the source

A later pass on the same day looked up every declared member name in the 1.16.2 `app.js`, and read each name with no occurrence in its owning class. Both maintained branches model 1.16.2 by then, so both took the same change.

| Type | Change |
| --- | --- |
| `Editor` | `afterIndent` and `insertMathJax` removed, `triggerWikiLink` renamed to `triggerWikilink` |
| `Menu` | `submenuConfig`, `onMenuClick` and `onMouseOver` removed. `submenuConfigs` is the real field. |
| `FileView`, `GetRecentFilesOptions` | `getSyncViewState` and `showCanvas` removed |
| `PlatformEx` | `mobileDeviceHeight` and `mobileKeyboardHeight` removed |
| `AppVaultConfig` | `emacsyKeys`, `fileSortOrder`, `legacyEditor` and `slidingSidebar` removed, `mobileNavbarCommands` and `mobileToolbarButtons` added |
| `AbstractFileTreeItem` | `startRename` and `stopRename` removed, `isFullTimeShown` renamed to `isFullTitleShown` |
| `Multiselect` | `onOptionContextmenu` and `setOptionContextmenuHandler` removed |
| `CodeMirrorEditor`, `CodeMirrorEditorOperation` | `getDeletedText`, `mapPos`, `changes` and `deletedText` removed. The operation holds a linked list of changes in `change`. |
| `WidgetType` | `become` and `noReuse` removed. They were hooks of Obsidian's own CodeMirror build. The base class has neither, and the editor reads neither. Four widgets of the app still define `noReuse`, with no effect. |
| `MarkdownBaseView`, `IFramedMarkdownEditor` | `cleanupLivePreview` replaced by `cleanupFns`, `cleanup` and `onCleanup`. The iframe editor's own field is `styleRelayCleanup`. |
| `BasesQuery` | `setGlobalFilters` and `setViewFilters` replaced by `setFilters` |
| `ReleaseNotesView` | `fetchReleaseNotes` replaced by `renderReleaseNotes` |
| `WebviewerOpenUrlEventDetail` | `newLeaf` replaced by `leaf` |
| `Workspace` | The event `browser:update-history` renamed to `webviewer:update-history` |
| The property widget combobox, `SearchQuotedTextMatcher`, `SearchTextMatcher` | Declared again from their classes |

The name check has false hits and blind spots:

1. A name can live outside `app.js`. `ElectronWindow.focusTime` is set by `main.js`, `_browserViews` and `devToolsWebContents` belong to Electron, and the Vim, Pixi, PDF.js, Prism and other library types come from files of their own.
2. `SearchMatcherGuards` is a type of this repository.
3. A stale name that some other class still uses is not reported. `WidgetType.noReuse` was found only by reading the class next to `become`.

## Only on catalyst

These do not exist in 1.15.1, so the public branch does not declare them:

1. `Keymap.hasShift`, `Menu.nativePresenter`, `ButtonComponent.isClickRunning`, `ConfirmationButton.pending`, `TextFileView._pendingSave`, `MarkdownView.titleHistory`
2. `FileSuggestModal.attachRowEvents`, the additions to `QuickSwitcherModal`, and `NativeResults` with its helper types
3. `BasesPluginInstance.getViewIcon`, `PropertiesPluginInstance.onPropertyMenu` and `.revealProperty`, and the `onLeafMenu` of the linked views
4. `SyncView.isSharedVault` and `.setHideMyChanges`, and `SyncServer.getSocket`
5. The native search and the filter menu of `HotkeysSettingTab`, `KeychainSettingTab.addButtonEl` and `.nativeSearch`, and `buildButtonOrderItems`, `buildEditorCommandsPageDef` and `buildNavbarPageDef` of `InterfaceSettingTab`. `buildToolbarPageDef` is in both, but builds the page of toolbar commands in 1.15.1 and the page of native editor toolbar buttons in 1.16.2.
6. The `animate` and `keepTab` parameters of the `AppSetting` navigation methods

## Only on public

The 1.15.1 harvest found these. They are gone or already declared on catalyst:

1. `onFileMenu` of `OutgoingLinkPluginInstance`, `OutlinePluginInstance` and `PropertiesPluginInstance`, which `onLeafMenu` replaced in 1.16.1
2. `Vault.validateConfigDir`, a static that 1.16.2 does not have
3. `NoteComposerPluginInstance.extractSection`, `.getHeadingRange`, `.getPathlessLinkUpdatesForSource` and `.rewriteLinksForDestination`. The stale `getSelectionUnderHeading` was removed, and `HeadingInfo` now holds `startOffset` and `endOffset`.
4. `PublishPluginInstance.computeHash` and `.getHash`

## Findings left as they are

| Finding | Why |
| --- | --- |
| `SettingTab` | False. The members belong to the built-in tabs, which are subclasses and have their own types. |
| `InternalPluginSettingTab.instance` | False. It belongs to `InternalPluginInstanceSettingTab`. |
| `EditorSuggest.suggestManager`, `.runnable` | False. They belong to the link and footnote suggests, `FileSuggest` and `FootnoteSuggest`, which are subclasses. |
| `Events` | False. The group is `Commands`, the bookmarks and Sync instances and the metadata type manager, named by the event paths that reach them. |
| `GrammarValue` | False. The group is the `RegExp` objects of i18next. |
| `WorkspaceLeaf.setDimension` | False. The leaf inherits it from `WorkspaceItem`. |
| `DisplayObject`, `Container`, `Application` | The standalone Pixi mirror declares only what Obsidian's graph uses. The `/pixi` subpath gives the full upstream types. |
| `BasesViewConfig`, `FileValue`, `MarkdownView` fields not observed | They are set only once the option is stored, the getter has run or the backlinks are shown. |

The crawler looks for stale members only on views and module exports. The two removed `WebviewerPluginInstance` members were found by searching `app.js` for every declared name, which catches the types the crawler names by path. The same search over every type is recorded under [Names that occur nowhere in the source](#names-that-occur-nowhere-in-the-source).
