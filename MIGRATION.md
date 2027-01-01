# Migration guide

- [New names of the internal types](#new-names-of-the-internal-types), January 2027
- [From `1.x.x` to `2.0.0`](#from-1xx-to-200)

## New names of the internal types

Many internal types have no readable name in Obsidian, so their names were made up here, and some of those said little. They were renamed in January 2027, in the packages for Obsidian `1.16.2` and `1.16.3` and in every later one. The `-latest` packages and `obsidian-typings` follow them.

Code that imports an old name stops compiling with `TS2305` or `TS2724`. The old names are not kept. Nothing changes at run time, except that the class `CustomArrayDictImpl` of the `/implementations` entry has a new name too.

### Renamed types

| Old name | New name |
| --- | --- |
| `CanvasRectEx` | `CanvasViewportRect` |
| `CanvasViewCanvas` | `Canvas` |
| `CanvasViewCanvasEdge` | `CanvasEdge` |
| `CanvasViewCanvasEdgeLineEnd` | `CanvasEdgeLineEnd` |
| `CanvasViewCanvasEdgeLink` | `CanvasEdgeAnchor` |
| `CanvasViewCanvasEdgePath` | `CanvasEdgePath` |
| `CanvasViewCanvasNode` | `CanvasNode` |
| `CanvasViewCanvasNodeBase` | `CanvasEditableNode` |
| `CanvasViewCanvasNodeBaseBase` | `CanvasContentNode` |
| `CanvasViewCanvasNodeBaseBaseBase` | `CanvasNodeBase` |
| `CanvasViewCanvasNodeUnknownData` | `CanvasNodeUnknownData` |
| `CanvasViewConfig` | `CanvasConfig` |
| `CanvasViewData` | `SerializedCanvas` |
| `CanvasViewDataEdge` | `SerializedCanvasEdge` |
| `CanvasViewDataNode` | `SerializedCanvasNode` |
| `CanvasViewHistory` | `CanvasHistory` |
| `CellDirection` | `TableNavigationDirection` |
| `CellPosition` | `TableCellCursorPosition` |
| `ChildWidgetType` | `ComponentHostWidgetType` |
| `ConfigItem` | `AppVaultConfigKey` |
| `CursorPlacement` | `TableCursorPlacement` |
| `CustomArrayDict` | `UniqueArrayMultimap` |
| `CustomArrayDictImpl` | `UniqueArrayMultimapImpl` |
| `DataAdapterWatchersRecordEntry` | `FileSystemWatcherEntry` |
| `DomEventsHandlers` | `LinkEventHandlers` |
| `DomEventsHandlersInfo` | `LinkEventHandlersContext` |
| `EdgeIndexBase` | `CanvasItemIndex` |
| `EdgeIndexBaseBase` | `RBush` |
| `EdgeIndexData` | `RBushNode<CanvasEdge>` |
| `EmbedRegistryEmbedByExtensionRecord` | `EmbedCreatorsByExtension` |
| `FocusMode` | `FocusSelection` |
| `GraphColor` | `GraphColorName` |
| `HeadingInfo` | `HeadingSection` |
| `InfoFileView` | `FileDetailsView` |
| `InternalPluginNameInstancesMapping` | `InternalPluginInstancesById` |
| `InternalPluginNamePluginsMapping` | `InternalPluginsById` |
| `InternalPluginNameType` | `InternalPluginId` |
| `ItemQueueItems` | `ArrayQueue` |
| `LeafEntry` | `SerializedWorkspaceNode` |
| `MapOfSets` | `SetMultimap` |
| `MetadataCacheBlockCache` | `NoteBlocksCache` |
| `MetadataCacheBlockCacheBlock` | `NoteBlock` |
| `MetadataCacheBlockCacheFileEntry` | `NoteBlocks` |
| `MetadataCacheBlockCacheNode` | `NoteBlockNode` |
| `MetadataTypeManagerRegisteredTypeWidgetsRecord` | `PropertyWidgetsByType` |
| `MobileToolbarBar` | `MobileToolbarButtons` |
| `MultiselectOptionContextMenuContext` | `MultiselectOptionElements` |
| `PluginUpdateManifest` | `PluginUpdate` |
| `PromisedQueue` | `PromiseQueue` |
| `PropertyEntryData` | `PropertyEntry` |
| `PropertyPropertyWidgetComponentComboBox` | `PropertyComboBox` |
| `PropertyPropertyWidgetComponentComboBoxCloseReason` | `PropertyComboBoxCloseReason` |
| `PropertyPropertyWidgetComponentComboBoxItem` | `PropertyComboBoxItem` |
| `PropertyPropertyWidgetComponentComboBoxSuggestion` | `PropertyComboBoxSuggestion` |
| `QueryForFuzzySearch` | `PreparedQuery` |
| `ResultDomResult` | `ResultDomMatches` |
| `SetHighlightMatch` | `SetHighlightOptions` |
| `StateHistory` | `ClosedTab` |
| `StateHistoryEphemeralState` | `ClosedTabEphemeralState` |
| `StateHistoryLeafHistory` | `ClosedTabLeafHistory` |
| `SuggestionContainer<T>` | `SuggestionChooser<T, PopoverSuggest<T>>` |
| `SuggestModalChooser` | `SuggestionChooser` |
| `TreeNodeInfo` | `TreeNodeLayout` |
| `ViewRegistryTypeByExtensionRecord` | `ViewTypesByExtension` |
| `ViewRegistryViewByTypeMapping` | `BuiltInViewCreatorsByType` |
| `ViewRegistryViewByTypeRecord` | `ViewCreatorsByType` |
| `ViewTypeType` | `BuiltInViewType` |
| `ViewTypeViewMapping` | `BuiltInViewsByType` |
| `WebviewerDBStore` | `WebviewerStore` |

### Removed types

Each of these only wrapped a `Record`. Use the `Record`, or the type of the member, such as `Commands['commands']`.

| Old name | Use instead | The member that has it |
| --- | --- | --- |
| `AppVaultConfigHotkeysRecord` | `Record<string, string>` | `AppVaultConfig.hotkeys` |
| `CommandsCommandsRecord` | `Record<string, Command>` | `Commands.commands` |
| `CommandsEditorCommandsRecord` | `Record<string, Command>` | `Commands.editorCommands` |
| `CustomCSSThemesRecord` | `Record<string, ThemeManifest>` | `CustomCSS.themes` |
| `CustomCSSUpdatesRecord` | `Record<string, unknown>` | `CustomCSS.updates` |
| `DataAdapterFilesRecord` | `Record<string, FileEntry>` | `DataAdapterEx.files` |
| `DataAdapterWatchersRecord` | `Record<string, FileSystemWatcherEntry>` | `FileSystemAdapter.watchers` |
| `FileExplorerViewFileItemsRecord` | `Record<string, FileTreeItem \| FolderTreeItem>` | `FileExplorerView.fileItems` |
| `HotkeyManagerCustomKeysRecord` | `Record<string, Hotkey[]>` | `HotkeyManager.customKeys` |
| `HotkeyManagerDefaultKeysRecord` | `Record<string, Hotkey[]>` | `HotkeyManager.defaultKeys` |
| `InternalPluginsConfigRecord` | `Record<InternalPluginId, boolean>` | `InternalPlugins.config` |
| `MenuSubmenuConfigRecord` | `Record<string, Submenu>` | `Menu.submenuConfigs` |
| `MetadataCacheFileCacheRecord` | `Record<string, FileCacheEntry>` | `MetadataCache.fileCache` |
| `MetadataCacheMetadataCacheRecord` | `Record<string, CachedMetadata>` | `MetadataCache.metadataCache` |
| `MetadataTypeManagerPropertiesRecord` | `Record<string, PropertyInfo>` | `MetadataTypeManager.properties` |
| `MetadataTypeManagerTypesRecord` | `Record<string, PropertyWidgetEntry>` | `MetadataTypeManager.assignedWidgets` |
| `PluginsManifestsRecord` | `Record<string, PluginManifest>` | `Plugins.manifests` |
| `SerializedWorkspaceLeftRibbonHiddenItemsRecord` | `Record<string, boolean>` | `SerializedWorkspaceLeftRibbon.hiddenItems` |
| `VaultFileMapRecord` | `Record<string, TAbstractFile>` | `Vault.fileMap` |
| `WorkspaceHoverLinkSourcesRecord` | `Record<string, HoverLinkSource>` | `Workspace.hoverLinkSources` |

`PluginsPluginsRecord` stays, because [your own typings](README.md#extend-with-your-own-typings) extend it.

## From `1.x.x` to `2.0.0`

Some breaking changes were made between `1.x.x` and `2.0.0` versions of this package. The names in this section are those of `2.0.0`; some of them [changed later](#new-names-of-the-internal-types).

### Mandatory changes

- If you were using in your `tsconfig.json`, `"moduleResolution": "classic"`, you will need to switch to a more modern option (such as `bundler`, `nodenext`, `node16`, `node`, `node10`).
- Importing undocumented methods now requires you to import from `obsidian-typings`, rather than the `obsidian` package. This is done in order to make it more apparent that you are making use of undocumented and possibly volatile API. These should be imported as `import { X } from 'obsidian-typings'` instead of `import { X } from 'obsidian'`. See below for the full list of interfaces:

<!-- markdownlint-disable MD033 -->

  <details>
    <summary>Full list of interfaces that need to be imported from <code>obsidian-typings</code> module</summary>
    <pre><code>AbstractSearchComponent
  Account
  AppMenuBarManager
  AppVaultConfig
  AppVaultConfigHotkeysRecord
  AudioRecorderPluginInstance
  BacklinkPluginInstance
  BaseEditor
  BookmarksPluginInstance
  CanvasConnection
  CanvasLeaf
  CanvasNode
  CanvasPluginInstance
  CanvasView
  ClipBoardManager
  CommandPalettePluginInstance
  Commands
  CommandsCommandsRecord
  CommandsEditorCommandsRecord
  ConfigItem
  CustomArrayDict
  CustomArrayDictDataRecord
  CustomCSS
  CustomCSSThemesRecord
  CustomCSSUpdatesRecord
  DailyNotesPluginInstance
  DataAdapterFilesRecord
  DataAdapterWatchersRecord
  Draggable
  DragManager
  DragStartEvent
  DropResult
  EditorSearchComponent
  EditorStatusPluginInstance
  EditorSuggests
  EmbedContext
  EmbeddableConstructor
  EmbeddedEditorView
  EmbedRegistry
  EmbedRegistryEmbedByExtensionRecord
  FileCacheEntry
  FileEntry
  FileExplorerLeaf
  FileExplorerPluginInstance
  FileExplorerView
  FileExplorerViewFileItemsRecord
  FileRecoveryPluginInstance
  FileSuggest
  FileSuggestManager
  FileTreeItem
  FoldInfo
  FoldManager
  FootnoteCache
  GlobalSearchLeaf
  GlobalSearchPluginInstance
  GraphPluginInstance
  HotkeyManager
  HotkeyManagerCustomKeysRecord
  HotkeyManagerDefaultKeysRecord
  HotkeysSettingTab
  HoverLinkEvent
  IFramedMarkdownEditor
  ImportedAttachments
  InfinityScroll
  InternalPlugin
  InternalPluginInstance
  InternalPluginNameInstancesMapping
  InternalPluginNameType
  InternalPlugins
  InternalPluginsConfigRecord
  KeyScope
  LeafEntry
  LinkChangeUpdate
  LinkUpdate
  LinkUpdaters
  LoadProgress
  MarkdownBaseView
  MarkdownImporterPluginInstance
  MarkdownScrollableEditView
  MenuSubmenuConfigRecord
  MetadataCacheFileCacheRecord
  MetadataCacheMetadataCacheRecord
  MetadataEditor
  MetadataEditorProperty
  MetadataTypeManager
  MetadataTypeManagerPropertiesRecord
  MetadataTypeManagerRegisteredTypeWidgetsRecord
  MetadataTypeManagerTypesRecord
  MetadataWidget
  MobileNavbar
  MobileToolbar
  NoteComposerPluginInstance
  ObsidianDOM
  ObsidianTouchEvent
  OutgoingLinkPluginInstance
  OutlinePluginInstance
  PagePreviewPluginInstance
  Plugins
  PluginsManifestsRecord
  PluginsPluginsRecord
  PluginUpdateManifest
  PositionedReference
  PropertiesPluginInstance
  PropertyEntryData
  PropertyInfo
  PropertyRenderContext
  PropertyWidget
  PropertyWidgetType
  PublishPluginInstance
  RandomNotePluginInstance
  ReadViewRenderer
  RecentFileTracker
  RendererSection
  Runnable
  SearchCursor
  SerializedWorkspace
  SerializedWorkspaceLeftRibbonHiddenItemsRecord
  SlashCommandPluginInstance
  SlidesPluginInstance
  StateHistory
  SuggestionContainer
  SwitcherPluginInstance
  SyncPluginInstance
  TableCell
  TableCellEditor
  TableEditor
  TagPanePluginInstance
  TemplatesPluginInstance
  ThemeManifest
  Token
  Tree
  TreeItem
  TreeNode
  VaultFileMapRecord
  ViewRegistry
  ViewRegistryTypeByExtensionRecord
  ViewRegistryViewByTypeRecord
  WeakMapWrapper
  WidgetEditorView
  WindowSelection
  WordCountPluginInstance
  WorkspaceHoverLinkSourcesRecord
  WorkspacesPluginInstance
  ZkPrefixerPluginInstance
  </code></pre>
  </details>

<!-- markdownlint-enable MD033 -->

- If you used to register your own plugins using a declaration like:

    ```ts
    declare module 'obsidian' {
      interface Plugins {
        plugins: {
          myPlugin: MyPlugin;
        }
      }
    }
    ```

    You will have to change it to the [new approach](https://github.com/obsidian-typings/obsidian-typings/blob/main/README.md#extend-with-your-own-typings).

### Recommended optional changes

While these changes are not strictly required, they will help to keep your code more modern, future-proof and avoids the need to use legacy workarounds.

- Switch to latest `TypeScript` version `npm install typescript@latest --save-dev` to support modern `TypeScript` features.

  The sample plugin has version 4.7.6 set as its default, so it is likely that you need to upgrade.
- Set in `tsconfig.json`, `moduleResolution` option to `nodenext` or `bundler`.

  With `nodenext` you will have to add extensions to all your relative imports such as `import { fn1 } from './module2.js';`.

  With `bundler` you can keep using `import { fn1 } from './module2';`
- Set in `tsconfig.json`, `skipLibCheck` to `false`. This will compile your `.d.ts` definitions and allow you to detect the errors earlier.
- Switch to the [Add `types` setting to `tsconfig.json`](https://github.com/obsidian-typings/obsidian-typings/blob/main/README.md#add-types-setting-to-tsconfig-json) approach, as it is the most robust.
