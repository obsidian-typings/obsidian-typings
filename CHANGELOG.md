# CHANGELOG

## 1.1.0

**Models:** Obsidian `1.16.2` (`catalyst` channel). Internal members can differ in other app versions, so guard the ones you use when your `minAppVersion` is older.

**Branch:** [`release/obsidian-catalyst/1.16.2`](https://github.com/obsidian-typings/obsidian-typings/tree/release/obsidian-catalyst/1.16.2)

**Commits:** [`obsidian-catalyst-1.16.1-v1.1.0...obsidian-catalyst-1.16.2-v1.1.0`](https://github.com/obsidian-typings/obsidian-typings/compare/obsidian-catalyst-1.16.1-v1.1.0...obsidian-catalyst-1.16.2-v1.1.0) -- the first release from this branch, so the range opens at `obsidian-catalyst-1.16.1-v1.1.0`, the nearest earlier release it was cut from

### Breaking changes

- fix(daily-notes): type getDailyNote's date as an optional Moment ([`00fd2e9`](https://github.com/obsidian-typings/obsidian-typings/commit/00fd2e970b4a94fcc663a733107405675b373ec2))
- fix(plugins): type Plugins.installPlugin as resolving a boolean ([`207723f`](https://github.com/obsidian-typings/obsidian-typings/commit/207723fcf7eeb4be51d801f0052ecdfc5a254a21))
- feat(mathjax): type the render options and mark detachable methods this: void ([`1d221e8`](https://github.com/obsidian-typings/obsidian-typings/commit/1d221e8fa047f76ca0416b45aa169eab7552d60a)) ([#154](https://github.com/obsidian-typings/obsidian-typings/pull/154), thanks @superle3)
- feat!: bring the internals typings in line with Obsidian 1.16.1 ([`48cd126`](https://github.com/obsidian-typings/obsidian-typings/commit/48cd12639908c987a7347377d0d18369e1d9367b))
- feat(plugins): declare the Plugins 'changed' and InternalPlugins 'change' events ([`33f3691`](https://github.com/obsidian-typings/obsidian-typings/commit/33f3691e490b527e4ef3e6d8ab8a5ab6750a3f3d))

### Other changes

- chore: generate README.md from template ([`2e6e395`](https://github.com/obsidian-typings/obsidian-typings/commit/2e6e3954e69a0afb36ba2a40251bb9bcb8634308))

### Declared API changes

Names only, compared with `obsidian-catalyst-1.16.1-v1.1.0`.

**Added (143):**

- `AppSetting.scrollToSettingItem`
- `BacklinkPluginInstance.onLeafMenu`
- `Commands.canExecute`
- `ConfirmationModal.showInputError`
- `ConfirmationModal.showNativeProgress`
- `DragManager.allowMobileDrop`
- `DragManager.dragId`
- `DragManager.endedDraggable`
- `DragManager.getDraggable`
- `Editor.findCalloutAt`
- `Editor.findQuoteEnd`
- `Editor.findQuoteStart`
- `Editor.getCallout`
- `Editor.getCodeFence`
- `Editor.isCalloutHeader`
- `Editor.isSelectionCodeBlock`
- `Editor.isSelectionMathBlock`
- `Editor.pushCalloutRemoval`
- `EditorCodeFence`
- `EditorCodeFence.from`
- `EditorCodeFence.language`
- `EditorSuggest.closeNativeList`
- `EditorSuggest.showPopover`
- `FileManager.generateUnresolvedLink`
- `GraphPluginInstance.onLeafMenu`
- `InternalPlugins.on`
- `Keymap.getActiveScope`
- `LinkTarget`
- `LinkTarget.file`
- `MarkdownEditView.measure`
- `MarkdownPreviewRenderer.measureAttachedSections`
- `MarkdownPreviewRenderer.placeScroll`
- `MarkdownPreviewRenderer.scrollInSection`
- `MarkdownPreviewView.measure`
- `MarkdownView.keepScrollAsWidthChanges`
- `MathJaxOptionList`
- `MathJaxOptionList.containerWidth`
- `MathJaxOptionList.display`
- `MathJaxOptionList.em`
- `MathJaxOptionList.ex`
- `MathJaxOptionList.family`
- `MathJaxOptionList.scale`
- `Menu.getActions`
- `Menu.keyScope`
- `MenuAction`
- `MenuAction.sectionStart`
- `MenuAction.title`
- `MenuAction.trigger`
- `MenuAction.warning`
- `MenuItem.hasAction`
- `Motion.settle`
- `NativeSearch.blur`
- `NativeSearch.fieldFocused`
- `NativeSearch.find`
- `NativeSearch.hasFocus`
- `NativeSearch.isFind`
- `NativeSearch.isShown`
- `NativeSearch.leave`
- `NativeSearch.stopListeningToPage`
- `NativeSearch.update`
- `NativeSearchFind`
- `NativeSearchFind.describe`
- `NativeSearchFind.onLeave`
- `NativeSearchFind.onReplaceEnter`
- `NativeSearchFind.onReplaceInput`
- `OutgoingLinkPluginInstance.onLeafMenu`
- `OutlinePluginInstance.onLeafMenu`
- `PageHistorySnapshot`
- `PageHistorySnapshot.editorTop`
- `PageHistorySnapshot.layout`
- `PageHistorySnapshot.page`
- `PageSnapshot`
- `PageSnapshot.files`
- `PageSnapshot.hasEmbeds`
- `PageSnapshot.html`
- `PageSnapshot.pictures`
- `PageSnapshot.ready`
- `PageSnapshot.release`
- `PageSnapshot.toElement`
- `PageSnapshotEditorTop`
- `PageSnapshotEditorTop.offset`
- `PageSnapshotEditorTop.pos`
- `PageSnapshots`
- `PageSnapshots.covered`
- `PageSnapshots.dropHistoryAhead`
- `PageSnapshots.dropTabSnapshot`
- `PageSnapshots.files`
- `PageSnapshots.getHistorySnapshot`
- `PageSnapshots.getTabSnapshot`
- `PageSnapshots.historySnapshots`
- `PageSnapshots.loadSaved`
- `PageSnapshots.markUnsaved`
- `PageSnapshots.pending`
- `PageSnapshots.pruneClosed`
- `PageSnapshots.pruneHistory`
- `PageSnapshots.renameFile`
- `PageSnapshots.requestSave`
- `PageSnapshots.save`
- `PageSnapshots.setCovered`
- `PageSnapshots.snapshotHistory`
- `PageSnapshots.snapshotHistoryAhead`
- `PageSnapshots.snapshotTab`
- `PageSnapshots.tabSnapshots`
- `PageSnapshots.take`
- `PageSnapshots.unsaved`
- `PageTabSnapshot`
- `PageTabSnapshot.file`
- `PageTabSnapshot.height`
- `PageTabSnapshot.top`
- `PageTabSnapshot.type`
- `PageTabSnapshot.width`
- `Plugins.on`
- `PropertiesPluginInstance.onLeafMenu`
- `QuickSwitcherModal.restore`
- `QuickSwitcherModal.searchFileMenu`
- `QuickSwitcherState`
- `QuickSwitcherState.alias`
- `QuickSwitcherState.file`
- `QuickSwitcherState.query`
- `QuickSwitcherState.scrollTop`
- `SettingTab.loadSettingItems`
- `SuggestModal.addHeader`
- `SuggestModal.drawsSharedRows`
- `SuggestModal.headerText`
- `SuggestModal.inputContainerEl`
- `SuggestModal.sharedRenderer`
- `SuggestModalHeader`
- `SuggestModalHeader.icon`
- `SuggestModalHeader.label`
- `SuggestModalHeader.tooltip`
- `SuggestModalHeaderBackButton`
- `SuggestModalHeaderBackButton.onClick`
- `SuggestModalHeaderBackButton.tooltip`
- `SwitcherPluginInstance.searchFileMenu`
- `SwitcherPluginInstance.show`
- `SwitcherPluginInstance.showFiles`
- `Workspace.addOpenItems`
- `Workspace.addStandardFileItems`
- `Workspace.getSwipedLeaf`
- `Workspace.handleLinkTargetContextMenu`
- `Workspace.pageSnapshots`
- `WorkspaceLeaf.getFileForLinkedViews`
- `WorkspaceTabs.resizeObserver`

**Removed (14):**

- `AppSetting.unregisterHeaderButtons`
- `BacklinkPluginInstance.onFileMenu`
- `ControlButtonGroup.setSizedToButtons`
- `ControlButtonGroup.sizedToButtons`
- `EditableFileView.addFileMenuItems`
- `EditorCallout.depth`
- `GraphPluginInstance.onFileMenu`
- `MobileTabPreview.previewImgEl`
- `MobileTabSwitcher.cacheDir`
- `MobileTabSwitcher.setupCacheDir`
- `SecretStorage.unsaved`
- `Workspace.getFileResultMenu`
- `Workspace.getLinkResultMenu`
- `Workspace.handleFileContextMenu`
