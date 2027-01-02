import type { Extension } from '@codemirror/state';
import type {
  Constructor,
  HoverLinkSource
} from 'obsidian';

import type { getWorkspaceConstructor } from '../implementations/constructors/augmentations/getWorkspaceConstructor.d.ts';
import type { ClosedTab } from '../internals/ClosedTab.d.ts';
import type { EditorSuggests } from '../internals/EditorSuggests.d.ts';
import type { EnsureSideLeafOptions } from '../internals/EnsureSideLeafOptions.d.ts';
import type { GetRecentFilesOptions } from '../internals/GetRecentFilesOptions.d.ts';
import type { HoverLinkEvent } from '../internals/HoverLinkEvent.d.ts';
import type { BookmarkItem } from '../internals/internal-plugins/bookmarks/bookmark-items/BookmarkItem.d.ts';
import type { CanvasEdge } from '../internals/internal-plugins/canvas/CanvasEdge.d.ts';
import type { CanvasNode } from '../internals/internal-plugins/canvas/CanvasNode.d.ts';
import type { CanvasView } from '../internals/internal-plugins/canvas/CanvasView.d.ts';
import type { SearchView } from '../internals/internal-plugins/global-search/SearchView.d.ts';
import type { LinkTarget } from '../internals/LinkTarget.d.ts';
import type { LiteralStringUnion } from '../internals/LiteralStringUnion.d.ts';
import type { MarkdownScrollableEditView } from '../internals/MarkdownScrollableEditView.d.ts';
import type { MobileLeftDrawer } from '../internals/mobile-drawer/MobileLeftDrawer.d.ts';
import type { MobileRightDrawer } from '../internals/mobile-drawer/MobileRightDrawer.d.ts';
import type { MobileFileInfo } from '../internals/MobileFileInfo.d.ts';
import type { ObsidianTouchEvent } from '../internals/ObsidianTouchEvent.d.ts';
import type { PageSnapshots } from '../internals/page-snapshots/PageSnapshots.d.ts';
import type { RecentFileTracker } from '../internals/RecentFileTracker.d.ts';
import type { SerializedWorkspaceNode } from '../internals/SerializedWorkspaceNode.d.ts';
import type { TypedWorkspaceLeaf } from '../internals/TypedWorkspaceLeaf.d.ts';
import type { BuiltInViewsByType } from '../internals/views/BuiltInViewsByType.d.ts';
import type { BuiltInViewType } from '../internals/views/BuiltInViewType.d.ts';
import type { SavedViewStateCallback } from '../internals/workspace/SavedViewStateCallback.d.ts';
import type { SavedViewStateVisitor } from '../internals/workspace/SavedViewStateVisitor.d.ts';
import type { SerializedWorkspace } from '../internals/workspace/SerializedWorkspace.d.ts';
import type { SetActiveLeafParams } from '../internals/workspace/SetActiveLeafParams.d.ts';
import type { WorkspaceProtocolHandler } from '../internals/workspace/WorkspaceProtocolHandler.d.ts';
import type { WorkspaceScope } from '../internals/workspace/WorkspaceScope.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The workspace, which manages the splits, tab groups, sidedocks, and leaves of the app.
   *
   * @since 0.9.7
   */
  interface Workspace extends Events {
    /**
     * Internal reference to the active editor.
     *
     * @unofficial
     */
    _activeEditor: MarkdownFileInfo | null;

    /**
     * A component managing the current editor.
     * This can be `null` if the active view has no editor.
     *
     * @official
     */
    activeEditor: MarkdownFileInfo | null;

    /**
     * Indicates the currently focused leaf, if one exists.
     *
     * Please avoid using {@link activeLeaf} directly, especially without checking whether
     * {@link activeLeaf} is `null`.
     *
     * @deprecated The use of this field is discouraged.
     * The recommended alternatives are:
     * - If you need information about the current view, use {@link Workspace.getActiveViewOfType}.
     * - If you need to open a new file or navigate a view, use {@link Workspace.getLeaf}.
     * @official
     * @since 0.9.7
     */
    activeLeaf: null | WorkspaceLeaf;

    /**
     * Currently active tab group.
     *
     * @remarks `null` until the layout is loaded, as in a plugin's `onload` on a cold start.
     * Use `isLayoutReady` or `onLayoutReadyEx` to get a `LayoutReadyWorkspace`, where it is set.
     * @unofficial
     */
    activeTabGroup: null | WorkspaceTabs;

    /**
     * Reference to the {@link obsidian#App}.
     *
     * @unofficial
     */
    app: App;

    /**
     * The container element of the workspace.
     *
     * @official
     * @since 0.9.7
     */
    containerEl: HTMLElement;

    /**
     * Registered CodeMirror editor extensions, to be applied to all CM instances.
     *
     * @unofficial
     */
    editorExtensions: Extension[];

    /**
     * The global editor suggest manager for live autocomplete.
     *
     * @unofficial
     */
    editorSuggest: EditorSuggests;

    /**
     * The workspace container that holds the popout (floating) windows.
     *
     * @remarks `null` until the layout is loaded, as in a plugin's `onload` on a cold start, and while a layout change
     * replaces the layout. Use `isLayoutReady` or `onLayoutReadyEx` to get a `LayoutReadyWorkspace`,
     * where it is set.
     * @unofficial
     */
    floatingSplit: null | WorkspaceFloating;

    /**
     * Registered sources for hover link previews, keyed by source id.
     *
     * @unofficial
     */
    hoverLinkSources: Record<string, HoverLinkSource>;

    /**
     * Whether the workspace has finished its initial layout load.
     *
     * @unofficial
     */
    initialized: boolean;

    /**
     * Last opened file in the vault, or `null` when no file has been opened yet.
     *
     * @unofficial
     */
    lastActiveFile: null | TFile;

    /**
     * Whether the last active tab group had stacked tabs enabled.
     *
     * @unofficial
     */
    lastTabGroupStacked: boolean;

    /**
     * Queue of layout items pending initialization.
     *
     * @unofficial
     */
    layoutItemQueue: unknown[];

    /**
     * Whether the layout of the app has been successfully initialized.
     * To react to the layout becoming ready, use {@link Workspace.onLayoutReady}
     *
     * @official
     * @since 0.9.7
     */
    layoutReady: boolean;

    /**
     * Settles once every callback queued by {@link Workspace.onLayoutReady} before the layout was ready has run,
     * awaiting those that return a promise. `null` until the layout is ready.
     *
     * @unofficial
     */
    layoutReadyCallbacksDone: null | Promise<void>;

    /**
     * The left ribbon of the workspace.
     *
     * @official
     * @since 0.9.7
     */
    leftRibbon: WorkspaceRibbon;

    /**
     * Button element for toggling the left sidebar.
     *
     * @unofficial
     */
    leftSidebarToggleButtonEl: HTMLElement;

    /**
     * The left sidedock.
     * This is `null` until the layout is loaded, for example in {@link Plugin.onload} when the app starts.
     * To wait for the layout, use {@link Workspace.onLayoutReady}.
     * On mobile, it is a {@link MobileLeftDrawer}.
     *
     * @official
     * @since 0.9.7
     */
    leftSplit: WorkspaceMobileDrawer | WorkspaceSidedock;

    /**
     * The pieces of file information in the header of the right mobile drawer.
     *
     * @unofficial
     */
    mobileFileInfos: MobileFileInfo[];

    /**
     * Callbacks queued to run when the layout is ready.
     *
     * @unofficial
     */
    onLayoutReadyCallbacks?: unknown;

    /**
     * Registered operator function configurations.
     *
     * @unofficial
     */
    operatorFuncConfigs: Record<string, unknown>;

    /**
     * The snapshots of the tabs and of the history of the leaves. Taken on mobile only.
     *
     * @unofficial
     */
    pageSnapshots: PageSnapshots;

    /**
     * Protocol handlers registered on the workspace.
     *
     * @unofficial
     */
    protocolHandler: WorkspaceProtocolHandler;

    /**
     * Tracks last opened files in the vault.
     *
     * @unofficial
     */
    recentFileTracker: RecentFileTracker;

    /**
     * Save the state of the current workspace layout.
     *
     * @official
     * @since 0.16.0
     */
    requestSaveLayout: Debouncer<[], Promise<void>>;

    /**
     * The right ribbon. No longer exists.
     *
     * @deprecated No longer used
     * @official
     */
    rightRibbon: WorkspaceRibbon;

    /**
     * Button element for toggling the right sidebar.
     *
     * @unofficial
     */
    rightSidebarToggleButtonEl: HTMLElement;

    /**
     * The right sidedock.
     * This is `null` until the layout is loaded, for example in {@link Plugin.onload} when the app starts.
     * To wait for the layout, use {@link Workspace.onLayoutReady}.
     * On mobile, it is a {@link MobileRightDrawer}.
     *
     * @official
     * @since 0.9.7
     */
    rightSplit: WorkspaceMobileDrawer | WorkspaceSidedock;

    /**
     * The root split, which contains the main area.
     * This is `null` until the layout is loaded, for example in {@link Plugin.onload} when the app starts.
     * To wait for the layout, use {@link Workspace.onLayoutReady}.
     *
     * @official
     * @since 0.9.7
     */
    rootSplit: WorkspaceRoot;

    /**
     * The workspace's key scope, a child of the app scope that delegates to the active leaf's view scope.
     *
     * @unofficial
     */
    scope: WorkspaceScope;

    /**
     * List of states that were closed and may be reopened.
     *
     * @unofficial
     */
    undoHistory: ClosedTab[];

    /**
     * Change active leaf and trigger leaf change event
     *
     * @unofficial
     */
    activeLeafEvents(): void;

    /**
     * Add a piece of file information to the header of the right mobile drawer.
     *
     * @param file - The file info to add.
     * @unofficial
     */
    addMobileFileInfo(file: MobileFileInfo): void;

    /**
     * Add the items that open a file: in a new tab, to the right and in a new window, and on phones a title and an open item.
     *
     * @param menu - The menu.
     * @param file - The file.
     * @param openTitle - The title of the open item shown on phones, or `null` for none.
     * @param openState - The state the file is opened with.
     * @unofficial
     */
    addOpenItems(menu: Menu, file: TFile, openTitle: null | string, openState?: OpenViewState): void;

    /**
     * Add a file to the recent files list.
     *
     * @param file - The file to add to recent files.
     * @unofficial
     */
    addRecentFile(file: TFile): void;

    /**
     * Add the standard items of the `file-menu` event: open, rename, move and delete.
     *
     * @param menu - The menu.
     * @param file - The file or folder.
     * @param source - The source of the menu, such as `'file-explorer-context-menu'`, `'link-context-menu'` or `'more-options'`.
     * @param leaf - The leaf the menu was opened in.
     * @unofficial
     */
    addStandardFileItems(menu: Menu, file: TAbstractFile, source: string, leaf?: WorkspaceLeaf): void;

    /**
     * Change the layout of the workspace.
     *
     * @param workspace - The layout to apply, as returned by {@link Workspace.getLayout}.
     * @returns A promise that resolves when the layout is changed.
     * To get the constructor instance, use {@link getWorkspaceConstructor} from `obsidian-typings/implementations`.
     * @official
     * @since 0.9.7
     */
    changeLayout(workspace: unknown): Promise<void>;

    /**
     * Clear layout of workspace and destruct all leaves
     *
     * @returns A promise that resolves when the layout is cleared.
     * @unofficial
     */
    clearLayout(): Promise<void>;

    /**
     * Collapse the open sidebar drawer on mobile.
     *
     * @returns Whether one was open.
     * @unofficial
     */
    collapseOpenDrawer(): boolean;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app.
     * @param containerEl - The containerEl.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App, containerEl: HTMLElement): this;

    /**
     * Create a new leaf by splitting an existing leaf.
     *
     * @param leaf - The leaf to create the leaf by.
     * @param direction - The direction to split in.
     * @param before - Whether to create the leaf before the current leaf.
     * @returns The leaf that was created.
     * @official
     * @since 0.9.7
     */
    createLeafBySplit(leaf: WorkspaceLeaf, direction?: SplitDirection, before?: boolean): WorkspaceLeaf;

    /**
     * Create a leaf in a parent.
     *
     * @param parent - The parent to create the leaf in.
     * @param index - The index to insert the leaf at.
     * @returns The leaf that was created.
     * @official
     * @since 0.9.11
     */
    createLeafInParent(parent: WorkspaceSplit, index: number): WorkspaceLeaf;

    /**
     * Create a leaf in the selected tab group or last used tab group.
     *
     * @param tabs Tab group to create leaf in.
     * @returns The leaf that was created.
     * @unofficial
     */
    createLeafInTabGroup(tabs?: WorkspaceTabs): WorkspaceLeaf;

    /**
     * Deserialize workspace entries into actual Leaf objects.
     *
     * @param leaf - Leaf entry to deserialize.
     * @param ribbon - Whether the leaf belongs to the left or right ribbon.
     * @returns A promise that resolves to the deserialized leaf.
     * @unofficial
     */
    deserializeLayout(leaf: SerializedWorkspaceNode, ribbon?: 'left' | 'right'): Promise<WorkspaceLeaf>;

    /**
     * Remove all leaves of the given type.
     *
     * @param viewType - The type of the view to remove.
     * @official
     * @since 0.9.7
     */
    detachLeavesOfType(viewType: string): void;

    /**
     * Duplicate a leaf.
     *
     * @param leaf - The leaf to duplicate.
     * @param direction - The direction to split in.
     * @returns The promise that resolves to the leaf that was created.
     * @deprecated - Use the new form of this method instead
     * @official
     * @since 0.13.8
     */
    duplicateLeaf(leaf: WorkspaceLeaf, direction?: SplitDirection): Promise<WorkspaceLeaf>;

    /**
     * Duplicate a leaf.
     *
     * @param leaf - The leaf to duplicate.
     * @param leafType - Where to open the duplicate. See {@link Workspace.getLeaf}.
     * @param direction - The direction to split in, if `leafType` is `'split'`.
     * @returns The promise that resolves to the leaf that was created.
     * @official
     * @since 1.1.0
     */
    duplicateLeaf(
      leaf: WorkspaceLeaf,
      leafType: boolean | PaneType,
      direction?: SplitDirection
    ): Promise<WorkspaceLeaf>;

    /**
     * Get side leaf or create one if one does not exist.
     *
     * @param type - The view type.
     * @param side - The sidedock to create the leaf in, if one does not exist.
     * @param options - Whether to make the leaf active, create it in a new tab group, or reveal it (default `true`), and the view state to set.
     * @returns The promise that is resolved to the leaf that was created.
     * @official - Changed signature.
     * @since 1.7.2
     */
    ensureSideLeaf(type: string, side: Side, options?: EnsureSideLeafOptions): Promise<WorkspaceLeaf>;

    /**
     * Focus on a specific leaf.
     *
     * @param leaf - The leaf to focus.
     * @unofficial
     */
    focusLeaf(leaf: WorkspaceLeaf): void;

    /**
     * Returns the file for the current view if it's a {@link FileView}.
     * Otherwise, it will return the most recently active file.
     *
     * @returns The active file or `null` if no file is active.
     * @official
     */
    getActiveFile(): null | TFile;

    /**
     * Get active file view if exists.
     *
     * @returns The active file view or `null`.
     * @unofficial
     */
    getActiveFileView(): FileView | null;

    /**
     * Get the active leaf of the given view type.
     *
     * @param type - The type of the view to get.
     * @returns The active leaf of the given type or `null`.
     * @deprecated - Use {@link getActiveViewOfType} instead
     * @unofficial
     */
    getActiveLeafOfViewType<T extends View>(type: Constructor<T>): null | T;

    /**
     * Get the currently active view of a given type.
     *
     * @param type - The view class.
     * @returns The active view of the given type or `null` if no view of the given type is active.
     * @official
     * @since 0.9.16
     */
    getActiveViewOfType<T extends View>(type: Constructor<T>): null | T;

    /**
     * Get adjacent leaf in specified direction.
     *
     * @param leaf - The reference leaf.
     * @param direction - The direction to search.
     * @returns The adjacent leaf or `null` if none found.
     * @remark Potentially does not work.
     * @unofficial
     */
    getAdjacentLeafInDirection(
      leaf: WorkspaceLeaf,
      direction: 'bottom' | 'left' | 'right' | 'top'
    ): null | WorkspaceLeaf;

    /**
     * Get the direction where the leaf should be dropped on dragevent
     *
     * @param e - The drag event.
     * @param rect - The bounding rectangle of the drop target.
     * @param directions - Allowed drop directions.
     * @param leaf - The leaf being dropped.
     * @returns The drop direction.
     * @unofficial
     */
    getDropDirection(
      e: DragEvent,
      rect: DOMRect,
      directions: ['left', 'right'],
      leaf: WorkspaceLeaf
    ): 'bottom' | 'center' | 'left' | 'right' | 'top';

    /**
     * Get the leaf where the leaf should be dropped on dragevent.
     *
     * @param e Drag event.
     * @returns The leaf at the drop location or `null`.
     * @unofficial
     */
    getDropLocation(e: DragEvent): null | WorkspaceLeaf;

    /**
     * Get the workspace split for the currently focused container.
     *
     * @returns The focused workspace split.
     * @unofficial
     */
    getFocusedContainer(): WorkspaceSplit;

    /**
     * Get all leaves that belong to a group.
     *
     * @param group - The id of the group to get the leaves from.
     * @returns The leaves that belong to the group.
     * @official
     * @since 0.9.7
     */
    getGroupLeaves(group: string): WorkspaceLeaf[];

    /**
     * Get the filenames of the 10 most recently opened files.
     *
     * @returns The filenames of the 10 most recently opened files.
     * @official
     * @since 0.9.7
     */
    getLastOpenFiles(): string[];

    /**
     * Get the layout of the workspace.
     *
     * @returns The layout of the workspace.
     * @official
     * @since 0.9.7
     */
    getLayout(): Record<string, unknown>;

    /**
     * Creates a new leaf in a leaf adjacent to the currently active leaf.
     * If direction is `'vertical'`, the leaf will appear to the right.
     * If direction is `'horizontal'`, the leaf will appear below the current leaf.
     *
     * @param newLeaf - Should be `'split'` to create a new split leaf.
     * @param direction - The direction to split the leaf in.
     * @official
     * @since 0.16.0
     */
    getLeaf(newLeaf?: 'split', direction?: SplitDirection): WorkspaceLeaf;

    /**
     * If newLeaf is `false` (or not set) then an existing leaf which can be navigated
     * is returned, or a new leaf will be created if there was no leaf available.
     *
     * If newLeaf is `'tab'` or `true` then a new leaf will be created in the preferred
     * location within the root split and returned.
     *
     * If newLeaf is `'split'` then a new leaf will be created adjacent to the currently active leaf.
     *
     * If newLeaf is `'window'` then a popout window will be created with a new leaf inside.
     *
     * @param newLeaf - Where to open a new leaf, `true` to open a new tab, or `false` to get an existing leaf.
     * @returns The leaf that was created.
     * @official
     * @since 0.16.0
     */
    getLeaf(newLeaf?: boolean | PaneType): WorkspaceLeaf;

    /**
     * Retrieve a leaf by its id.
     *
     * @param id id of the leaf to retrieve.
     * @returns The leaf, or `null` if no leaf has this ID.
     * @official
     * @since 1.5.1
     */
    getLeafById(id: string): null | WorkspaceLeaf;

    /**
     * Get leaves of a specific view type.
     *
     * Declared before the `string` overload, which would otherwise match every literal first.
     *
     * @param viewType - The view type to get leaves for.
     * @returns The leaves matching the given view type.
     * @unofficial
     */
    getLeavesOfType<TViewType extends BuiltInViewType>(
      viewType: TViewType
    ): TypedWorkspaceLeaf<BuiltInViewsByType[TViewType]>[];

    /**
     * Get all leaves of a given type.
     *
     * @param viewType - The type of the view to get.
     * @returns The leaves of the given type.
     * @official
     * @since 0.9.7
     */
    getLeavesOfType(viewType: string): WorkspaceLeaf[];

    /**
     * Create a new leaf inside the left sidedock.
     *
     * @param split - Whether to create the leaf in a new tab group instead of as a new tab in the existing one.
     * @returns The leaf that was created or `null` if the left sidebar is not open.
     * @official
     * @since 0.9.7
     */
    getLeftLeaf(split: boolean): null | WorkspaceLeaf;

    /**
     * Get the most recently active leaf in a given workspace root. Useful for interacting with the leaf in the root split while a sidedock leaf might be active.
     *
     * @param root - The root to get the most recently active leaf from. If a root is not provided, the {@link rootSplit} and leaves within pop-outs will be searched.
     * @returns The leaf, or `null` if there is none.
     * @official
     * @since 0.15.4
     */
    getMostRecentLeaf(root?: WorkspaceParent): null | WorkspaceLeaf;

    /**
     * Get n last opened files of type (defaults to 10).
     *
     * @param options - Options for filtering recent files.
     * @returns The filenames of recently opened files.
     * @unofficial
     */
    getRecentFiles(options?: GetRecentFilesOptions): string[];

    /**
     * Create a new leaf inside the right sidedock.
     *
     * @param split - Whether to create the leaf in a new tab group instead of as a new tab in the existing one.
     * @returns The leaf that was created or `null` if the right sidebar is not open.
     * @official
     * @since 0.9.7
     */
    getRightLeaf(split: boolean): null | WorkspaceLeaf;

    /**
     * Get the number of leaves in the main area.
     *
     * @returns The number.
     * @unofficial
     */
    getRootLeafCount(): number;

    /**
     * Get leaf in the side ribbon/dock and split if necessary.
     *
     * @param sideRibbon {@link obsidian#Side} ribbon to get leaf from.
     * @param split Whether to split the leaf if it does not exist.
     * @returns The side leaf.
     * @unofficial
     */
    getSideLeaf(sideRibbon: WorkspaceMobileDrawer | WorkspaceSidedock, split: boolean): WorkspaceLeaf;

    /**
     * Get the leaf of the main area that contains an element, or whose shown tab header contains it.
     *
     * @param el - The element a swipe started on.
     * @returns The leaf, or `null`.
     * @unofficial
     */
    getSwipedLeaf(el: Node): null | WorkspaceLeaf;

    /**
     * Get the unpinned leaf.
     *
     * @returns The unpinned leaf.
     * @deprecated - You should use {@link Workspace.getLeaf|getLeaf(false)} instead which does the same thing.
     * @official
     */
    getUnpinnedLeaf(): WorkspaceLeaf;

    /**
     * Handle the context menu for an external URL link.
     *
     * @param menu - The context menu.
     * @param linkText - The URL link text.
     * @unofficial
     */
    handleExternalLinkContextMenu(menu: Menu, linkText: string): void;

    /**
     * Add the menu items for an internal link, such as "Open in new tab", to a context menu.
     *
     * @param menu - The menu to add the items to.
     * @param linkText - The link text, which can include a subpath, such as `Note#Heading`.
     * @param sourcePath - The path of the file containing the link, used to resolve relative links.
     * @param leaf - The leaf that contains the link.
     * @param source - The source passed on to the `file-menu` event, such as `'preview'`, `'pdf'` or `'plugin'`. Defaults to `'plugin'`.
     * @returns `true` if items were added to the menu, `false` otherwise.
     * @official
     * @since 0.12.10
     */
    handleLinkContextMenu(menu: Menu, linkText: string, sourcePath: string, leaf?: WorkspaceLeaf, source?: string): boolean;

    /**
     * Add the context menu items of a link target: open or create, copy the link, then trigger the `file-menu` and `link-menu` events.
     *
     * @param menu - The context menu.
     * @param target - The target of the link.
     * @param sourcePath - The path of the note with the link.
     * @param source - The source passed on to the `file-menu` event, such as `'canvas'`.
     * @param leaf - The leaf the menu was opened in.
     * @unofficial
     */
    handleLinkTargetContextMenu(menu: Menu, target: LinkTarget, sourcePath: string, source: string, leaf?: WorkspaceLeaf): void;

    /**
     * Check if there is any undo history available.
     *
     * @returns Whether there is undo history.
     * @unofficial
     */
    hasUndoHistory(): boolean;

    /**
     * Check if leaf has been attached to the workspace
     *
     * @param leaf - The leaf to check.
     * @returns Whether the leaf is attached.
     * @unofficial
     */
    isAttached(leaf?: WorkspaceLeaf): boolean;

    /**
     * Check if a leaf is in the sidebar.
     *
     * @param leaf - The leaf to check.
     * @returns Whether the leaf is in the sidebar.
     * @unofficial
     */
    isInSidebar(leaf: WorkspaceLeaf): boolean;

    /**
     * Checks whether the workspace (the main window or a focused popout window) currently has focus.
     *
     * @returns Whether the workspace is focused.
     * @unofficial
     */
    isWorkspaceFocused(): boolean;

    /**
     * Iterate through all leaves, including main area leaves, floating leaves, and sidedock leaves.
     *
     * @param callback - The callback to call for each leaf.
     * @official
     * @since 0.9.7
     */
    iterateAllLeaves(callback: (leaf: WorkspaceLeaf) => unknown): void;

    /**
     * Iterate through all CodeMirror instances in the workspace.
     *
     * @param _unused - Unused. The method body is empty at runtime.
     * @unofficial
     */
    iterateCodeMirrors(_unused: unknown): void;

    /**
     * Iterate the leaves of a split.
     *
     * @param split - The split to iterate.
     * @param callback - The callback to call for each leaf.
     * @unofficial
     */
    iterateLeaves(split: WorkspaceSplit, callback: (leaf: WorkspaceLeaf) => unknown): void;

    /**
     * Iterate through all leaves in the main area of the workspace.
     *
     * @param callback - The callback to call for each leaf.
     * @official
     * @since 0.9.7
     */
    iterateRootLeaves(callback: (leaf: WorkspaceLeaf) => unknown): void;

    /**
     * Run a callback on the view states that no loaded view holds: those of deferred views, of the history of each tab and of the closed tabs. Then triggers `view-state-invalidate`, so that others can pass theirs.
     *
     * @param type - The view type, or `null` for all.
     * @param callback - The callback.
     * @unofficial
     */
    iterateSavedViewStates(type: null | string, callback: SavedViewStateCallback): void;

    /**
     * Iterate the tabs of a split till meeting a condition.
     *
     * @param tabs - The split(s) to iterate.
     * @param cb - The callback to call for each leaf. Return `true` to stop.
     * @returns Whether the iteration was stopped early.
     * @unofficial
     */
    iterateTabs(tabs: WorkspaceSplit | WorkspaceSplit[], cb: (leaf: WorkspaceLeaf) => boolean): boolean;

    /**
     * Load workspace from disk and initialize
     *
     * @returns A promise that resolves when the layout is loaded.
     * @unofficial
     */
    loadLayout(): Promise<void>;

    /**
     * Migrates this leaf to a new popout window.
     * Only works on the desktop app.
     *
     * @param leaf - The leaf to migrate to a popout window.
     * @param data - The size and position of the popout window.
     * @returns The popout window that was created.
     * @throws Error if the app does not support popout windows (that is, on mobile or if Electron version is too old).
     * @official
     * @since 0.15.4
     */
    moveLeafToPopout(leaf: WorkspaceLeaf, data?: WorkspaceWindowInitData): WorkspaceWindow;

    /**
     * Triggered when the active leaf changes.
     *
     * @param name - Should be `'active-leaf-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('active-leaf-change', (leaf) => {
     *     console.log(leaf);
     * });
     * ```
     * @official
     * @since 0.10.9
     */
    on(name: 'active-leaf-change', callback: (leaf: null | WorkspaceLeaf) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when the setting that shows the backlinks in the document may have changed: it was toggled, or the backlinks plugin was enabled or disabled.
     *
     * @param name - Should be `'backlink:in-document-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'backlink:in-document-change', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the context menu of a bookmark is opened in the Bookmarks view.
     *
     * @param name - 'bookmarks:bookmarks-menu'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @remark `items` holds every selected bookmark when the menu is opened on a multiple selection,
     * otherwise the one bookmark the menu was opened on.
     * @unofficial
     */
    on(
      name: 'bookmarks:bookmarks-menu',
      callback: (menu: Menu, items: BookmarkItem[]) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when the history of the web viewer changes.
     *
     * @param name - 'webviewer:update-history'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @unofficial
     */
    on(name: 'webviewer:update-history', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the user opens a context menu on a connection in the canvas.
     *
     * @unofficial
     */
    on(
      name: 'canvas:edge-menu',
      callback: (menu: Menu, connection: CanvasEdge) => void,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when the user drops edge connection to empty space in the canvas.
     *
     * @unofficial
     */
    on(
      name: 'canvas:node-connection-drop-menu',
      callback: (menu: Menu, originalNode: CanvasNode, connection: CanvasEdge) => void,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when the user opens a context menu on a single node in the canvas.
     *
     * @unofficial
     */
    on(name: 'canvas:node-menu', callback: (menu: Menu, node: CanvasNode) => void, ctx?: unknown): EventRef;

    /**
     * Triggers when the user opens a context menu on a selection of multiple nodes in the canvas.
     *
     * @unofficial
     */
    on(
      name: 'canvas:selection-menu',
      callback: (menu: Menu, canvasView: CanvasView) => void,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the CSS of the app has changed.
     *
     * @param name - Should be `'css-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('css-change', () => {
     *     console.log('css-change');
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'css-change', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when changes to an editor have been applied, either programmatically or from a user event.
     *
     * @param name - Should be `'editor-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('editor-change', (editor, info) => {
     *     console.log(editor, info);
     * });
     * ```
     * @official
     * @since 1.1.1
     */
    on(
      name: 'editor-change',
      callback: (editor: Editor, info: MarkdownFileInfo | MarkdownView) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the editor receives a drop event.
     * Check for `evt.defaultPrevented` before attempting to handle this event, and return if it has been already handled.
     * Use `evt.preventDefault()` to indicate that you've handled the event.
     *
     * @param name - Should be `'editor-drop'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('editor-drop', (evt, editor, info) => {
     *     console.log(evt, editor, info);
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    on(
      name: 'editor-drop',
      callback: (evt: DragEvent, editor: Editor, info: MarkdownFileInfo | MarkdownView) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the user opens the context menu on an editor.
     *
     * @param name - Should be `'editor-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('editor-menu', (menu, editor, info) => {
     *     console.log(menu, editor, info);
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    on(
      name: 'editor-menu',
      callback: (menu: Menu, editor: Editor, info: MarkdownFileInfo | MarkdownView) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the editor receives a paste event.
     * Check for `evt.defaultPrevented` before attempting to handle this event, and return if it has been already handled.
     * Use `evt.preventDefault()` to indicate that you've handled the event.
     *
     * @param name - Should be `'editor-paste'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('editor-paste', (evt, editor, info) => {
     *     console.log(evt, editor, info);
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    on(
      name: 'editor-paste',
      callback: (evt: ClipboardEvent, editor: Editor, info: MarkdownFileInfo | MarkdownView) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when the editor selection changes.
     *
     * @param name - 'editor-selection-change'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @unofficial
     */
    on(
      name: 'editor-selection-change',
      callback: (editor: Editor, info: MarkdownFileInfo | MarkdownView) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the user opens the context menu on a file.
     *
     * @param name - Should be `'file-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('file-menu', (menu, file, source, leaf) => {
     *     console.log(menu, file, source, leaf);
     * });
     * ```
     * @official
     * @since 0.9.12
     */
    on(
      name: 'file-menu',
      callback: (menu: Menu, file: TAbstractFile, source: string, leaf?: WorkspaceLeaf) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the active file changes. The file could be in a new leaf, an existing leaf,
     * or an embed.
     *
     * Despite its name, this is a "focused file changed" event, not a "file was opened" one.
     * It fires whenever {@link Workspace.getActiveFile} returns a different file than it did last time,
     * so moving the focus to another leaf that already shows another file fires it too,
     * while opening the file that is already active does not.
     * The `file` is `null` when the newly active leaf shows no file.
     *
     * @param name - Should be `'file-open'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('file-open', (file) => {
     *     console.log(file);
     * });
     * ```
     * @official
     * @since 0.10.9
     */
    on(name: 'file-open', callback: (file: null | TFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when the user opens the context menu with multiple files selected in the File Explorer.
     *
     * @param name - Should be `'files-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('files-menu', (menu, files, source, leaf) => {
     *     console.log(menu, files, source, leaf);
     * });
     * ```
     * @official
     * @since 1.4.10
     */
    on(
      name: 'files-menu',
      callback: (menu: Menu, files: TAbstractFile[], source: string, leaf?: WorkspaceLeaf) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when user hovers over any note link element (file explorer, editor, ...).
     *
     * @remark Used for preparing (Ctrl) hover previews.
     * @unofficial
     */
    on(name: 'hover-link', callback: ($event: HoverLinkEvent) => void, ctx?: unknown): EventRef;

    /**
     * Triggered when the layout of the workspace changes.
     *
     * @param name - Should be `'layout-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('layout-change', () => {
     *     console.log('layout-change');
     * });
     * ```
     * @official
     * @since 0.9.20
     */
    on(name: 'layout-change', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when workspace layout is loaded.
     *
     * @remark Prefer usage of onLayoutReady instead.
     * @unofficial
     */
    on(name: 'layout-ready', callback: () => void, ctx?: unknown): EventRef;

    /**
     * Triggers when the leaf menu is opened.
     *
     * @param name - 'leaf-menu'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @unofficial
     */
    on(name: 'leaf-menu', callback: (menu: Menu, leaf: WorkspaceLeaf) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the properties menu of a note's metadata editor is opened.
     *
     * @param name - 'markdown-properties-menu'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @remark `file` is the file of the view that owns the metadata editor.
     * @unofficial
     */
    on(name: 'markdown-properties-menu', callback: (menu: Menu, file: null | TFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the markdown scroll event is fired.
     *
     * @param name - 'markdown-scroll'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @unofficial
     */
    on(name: 'markdown-scroll', callback: (view: MarkdownScrollableEditView) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the markdown viewport menu is opened.
     *
     * @param name - 'markdown-viewport-menu'.
     * @param callback - Callback function.
     * @param ctx - Context.
     * @returns Event reference.
     * @remark The callback's `mode` is the view mode the menu was opened in; `source` is the part of the
     * viewport that opened it. Obsidian's own handler compares `mode` against `'source'` to decide whether
     * the `Line numbers` toggle applies.
     * @unofficial
     */
    on(
      name: 'markdown-viewport-menu',
      callback: (menu: Menu, view: MarkdownView, mode: MarkdownViewModeType, source: LiteralStringUnion<'gutter'>) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggered when the active Markdown file is modified. React to file changes before they
     * are saved to disk.
     *
     * @param name - Should be `'quick-preview'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('quick-preview', (file, data) => {
     *     console.log(file, data);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'quick-preview', callback: (file: TFile, data: string) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when the user opens a menu for one or more frontmatter properties.
     * `properties` holds the property names the menu acts on: one name when the menu is about one property,
     * or every selected property when the menu opens on a selection.
     * `source` names the menu: `'property-editor'` for a note's properties, `'bases-table-header'` for a
     * Bases table column header and `'bases-edit-property'` for a property's options in a base.
     *
     * @param name - Should be `'property-menu'`.
     * @param callback - The callback function. `properties` holds the property names the menu acts on:
     *                   one name when the menu is about one property, or every selected property when the menu opens on a selection.
     *                   `source` names the menu: `'property-editor'` for a note's properties, `'bases-table-header'` for a Bases table column header
     *                   and `'bases-edit-property'` for a property's options in a base.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('property-menu', (menu, properties, source) => {
     *     console.log(menu, properties, source);
     * });
     * ```
     * @official
     * @since 1.16.0
     */
    on(name: 'property-menu', callback: (menu: Menu, properties: string[], source: string) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when the app is about to quit.
     * Not guaranteed to actually run.
     * Perform some best effort cleanup here.
     *
     * @param name - Should be `'quit'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('quit', (tasks: Tasks) => {
     *     console.log(tasks);
     * });
     * ```
     * @official
     * @since 0.10.2
     */
    on(name: 'quit', callback: (tasks: Tasks) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when user shares files on mobile.
     *
     * @param name - Should be `'receive-files-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('receive-files-menu', (menu, files) => {
     *     console.log(menu, files);
     * });
     * ```
     * @unofficial
     */
    on(name: 'receive-files-menu', callback: (menu: Menu, files: TFile[]) => void, ctx?: unknown): EventRef;

    /**
     * Triggered when user shares text on mobile.
     *
     * @param name - Should be `'receive-text-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('receive-text-menu', (menu, text) => {
     *     console.log(menu, text);
     * });
     * ```
     * @unofficial
     */
    on(name: 'receive-text-menu', callback: (menu: Menu, text: string) => void, ctx?: unknown): EventRef;

    /**
     * Triggered when a {@link WorkspaceItem} is resized or the workspace layout has changed.
     *
     * @param name - Should be `'resize'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('resize', () => {
     *     console.log('resize');
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'resize', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when user clicks on 'N results' button in search view.
     *
     * @unofficial
     */
    on(
      name: 'search:results-menu',
      callback: (menu: Menu, search: TypedWorkspaceLeaf<SearchView>) => void,
      ctx?: unknown
    ): EventRef;

    /**
     * Triggers when user swipes open left/right sidebar
     *
     * @unofficial
     */
    on(name: 'swipe', callback: (touchEvent: ObsidianTouchEvent) => void, ctx?: unknown): EventRef;

    /**
     * Called whenever user opens tab group menu (contains e.g. stacked tabs button)
     *
     * @unofficial
     */
    on(name: 'tab-group-menu', callback: (tabMenu: Menu, tabsLeaf: WorkspaceTabs) => void, ctx?: unknown): EventRef;

    /**
     * Triggered when the user opens the context menu on an external URL.
     *
     * @param name - Should be `'url-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('url-menu', (menu, url) => {
     *     console.log(menu, url);
     * });
     * ```
     * @official
     * @since 1.5.1
     */
    on(name: 'url-menu', callback: (menu: Menu, url: string) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered at the end of {@link Workspace.iterateSavedViewStates}, to reach the view states that others keep.
     *
     * @param name - Should be `'view-state-invalidate'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'view-state-invalidate', callback: (visit: SavedViewStateVisitor) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when a popout window is closed.
     *
     * @param name - Should be `'window-close'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('window-close', (win, window) => {
     *     console.log(win, window);
     * });
     * ```
     * @official
     * @since 0.15.3
     */
    on(name: 'window-close', callback: (win: WorkspaceWindow, window: Window) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when a new popout window is created.
     *
     * @param name - Should be `'window-open'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.workspace.on('window-open', (win, window) => {
     *     console.log(win, window);
     * });
     * ```
     * @official
     * @since 0.15.3
     */
    on(name: 'window-open', callback: (win: WorkspaceWindow, window: Window) => unknown, ctx?: unknown): EventRef;

    /**
     * Handles drag event on leaf
     *
     * @param e - The drag event.
     * @param leaf - The leaf being dragged.
     * @unofficial
     */
    onDragLeaf(e: DragEvent, leaf: WorkspaceLeaf): void;

    /**
     * Handles layout change and saves layout to disk
     *
     * @param leaf - The leaf that changed, if any.
     * @unofficial
     */
    onLayoutChange(leaf?: WorkspaceLeaf): void;

    /**
     * Runs the callback function right away if layout is already ready,
     * or push it to a queue to be called later when layout is ready.
     *
     * @param callback - The callback to run.
     * @example
     * ```ts
     * workspace.onLayoutReady(() => {
     *     console.log('layout is ready');
     * });
     * ```
     * @official
     * @since 0.11.0
     */
    onLayoutReady(callback: () => unknown): void;

    /**
     * Trigger the quick preview event with the given arguments.
     *
     * @param file - The file to preview.
     * @param data - The data to preview.
     * @unofficial
     */
    onQuickPreview(file: TFile, data: string): void;

    /**
     * Handle a resize event on the workspace.
     *
     * @unofficial
     */
    onResize(): void;

    /**
     * Handle the start of a link drag operation from a leaf.
     *
     * @param leaf - The leaf where the drag started.
     * @unofficial
     */
    onStartLink(leaf: WorkspaceLeaf): void;

    /**
     * Open a link text. If the link points to a note that doesn't exist, it's created with
     * {@link FileManager.createNewNote}, so it starts with the default template.
     *
     * @param linktext - The link text to open.
     * @param sourcePath - The path of the file containing the link, used to resolve relative links.
     * @param newLeaf - Where to open the link. See {@link Workspace.getLeaf}.
     * @param openViewState - The view state to open the file with.
     * @returns A promise that resolves when the link is opened.
     * @example
     * ```ts
     * app.workspace.openLinkText('foo', 'bar.md', 'tab');
     * ```
     * @official
     * @since 0.16.0
     */
    openLinkText(
      linktext: string,
      sourcePath: string,
      newLeaf?: boolean | PaneType,
      openViewState?: OpenViewState
    ): Promise<void>;

    /**
     * Open a leaf in a popup window.
     *
     * @param data - The data to pass to the popout window.
     * @returns The popout window that was created.
     * @remark Prefer usage of `app.workspace.openPopoutLeaf`.
     * @unofficial
     */
    openPopout(data?: WorkspaceWindowInitData): WorkspaceWindow;

    /**
     * Open a new popout window with a single new leaf and return that leaf.
     * Only works on the desktop app.
     *
     * @param data - The size and position of the popout window.
     * @returns The leaf that was created.
     * @official
     * @since 0.15.4
     */
    openPopoutLeaf(data?: WorkspaceWindowInitData): WorkspaceLeaf;

    /**
     * Push leaf change to history
     *
     * @param leaf - The leaf to push.
     * @param parentID - The parent ID.
     * @param rootID - The root ID.
     * @unofficial
     */
    pushUndoHistory(leaf: WorkspaceLeaf, parentID: string, rootID: string): void;

    /**
     * Read workspace layout data from disk.
     *
     * @returns A promise that resolves to the workspace data.
     * @unofficial
     */
    readWorkspaceFile(): Promise<SerializedWorkspace>;

    /**
     * Get drag event target location
     *
     * @param e - The drag event.
     * @param leaf - The leaf being dragged.
     * @returns The target tab group or `null`.
     * @unofficial
     */
    recursiveGetTarget(e: DragEvent, leaf: WorkspaceLeaf): null | WorkspaceTabs;

    /**
     * Register a CodeMirror editor extension.
     *
     * @param extension - The extension to register.
     * @remark Prefer registering the extension via the {@link obsidian#Plugin} class.
     * @unofficial
     */
    registerEditorExtension(extension: Extension): void;

    /**
     * Registers hover link source
     *
     * @param key - The key for the hover link source.
     * @param source - The hover link source to register.
     * @unofficial
     */
    registerHoverLinkSource(key: string, source: HoverLinkSource): void;

    /**
     * Registers Obsidian protocol handler
     *
     * @param protocol - The protocol to register.
     * @param handler - The handler for the protocol.
     * @unofficial
     */
    registerObsidianProtocolHandler(protocol: string, handler: ObsidianProtocolHandler): void;

    /**
     * Installs the desktop external-file open handler and processes a pending open request.
     *
     * @unofficial
     */
    registerOpenFileHandler(): void;

    /**
     * Register operator function configurations.
     *
     * @param id - The identifier for the operator func configs.
     * @param configs - The configurations to register.
     * @unofficial
     */
    registerOperatorFuncConfigs(id: string, configs: unknown): void;

    /**
     * Constructs hook for receiving URI actions
     *
     * @unofficial
     */
    registerUriHook(): void;

    /**
     * Request execution of activeLeaf change events
     *
     * @unofficial
     */
    requestActiveLeafEvents(): void;

    /**
     * Request execution of layout change events.
     *
     * @unofficial
     */
    requestLayoutChangeEvents(): void;

    /**
     * Request execution of resize event
     *
     * @unofficial
     */
    requestResize(): void;

    /**
     * Request execution of layout update event
     *
     * @unofficial
     */
    requestUpdateLayout(): void;

    /**
     * Bring a given leaf to the foreground. If the leaf is in a sidedock, the sidedock will be uncollapsed.
     * `await` this function to ensure your view has been fully loaded and is not deferred.
     *
     * @param leaf - The leaf to bring to the foreground.
     * @returns A promise that resolves when the leaf is brought to the foreground.
     * @official
     * @since 1.7.2
     */
    revealLeaf(leaf: WorkspaceLeaf): Promise<void>;

    /**
     * Save the active editor and every text file view with unsaved changes.
     *
     * @returns The promises of the saves.
     * @unofficial
     */
    saveAll(): Promise<void>[];

    /**
     * Save workspace layout to disk.
     *
     * @returns A promise that resolves when the layout is saved.
     * @unofficial
     */
    saveLayout(): Promise<void>;

    /**
     * Sets the active leaf.
     *
     * @param leaf - The new active leaf.
     * @param params - Parameter object of whether to set the focus.
     * @example
     * ```ts
     * app.workspace.setActiveLeaf(app.workspace.getLeaf(false), { focus: true });
     * ```
     * @official
     * @since 0.16.3
     */
    setActiveLeaf(leaf: WorkspaceLeaf, params?: SetActiveLeafParams): void;

    /**
     * Sets the active leaf.
     *
     * @param leaf - The new active leaf.
     * @param pushHistory - Whether to add the change to the navigation history.
     * @param focus - Whether to focus the leaf.
     * @example
     * ```ts
     * app.workspace.setActiveLeaf(app.workspace.getLeaf(false), true, true);
     * ```
     * @deprecated - function signature changed. Use other form instead.
     * @official
     */
    setActiveLeaf(leaf: WorkspaceLeaf, pushHistory: boolean, focus: boolean): void;

    /**
     * Use deserialized layout data to reconstruct the workspace
     *
     * @param data - The serialized workspace data.
     * @returns A promise that resolves when the layout is reconstructed.
     * @unofficial
     */
    setLayout(data: SerializedWorkspace): Promise<void>;

    /**
     * Split the active leaf.
     *
     * @param direction - The direction to split in.
     * @returns The leaf that was created.
     * @deprecated - You should use {@link Workspace.getLeaf|getLeaf(true)} instead which does the same thing.
     * @official
     * @since 0.9.7
     */
    splitActiveLeaf(direction?: SplitDirection): WorkspaceLeaf;

    /**
     * Split leaves in specified direction
     *
     * @param leaf - The leaf to split.
     * @param newLeaf - The new leaf to insert.
     * @param direction - The split direction.
     * @param before - Whether to insert before the current leaf.
     * @unofficial
     */
    splitLeaf(leaf: WorkspaceLeaf, newLeaf: WorkspaceLeaf, direction?: SplitDirection, before?: boolean): void;

    /**
     * Split provided leaf, or active leaf if none provided.
     *
     * @param leaf - The leaf to split, or `undefined` for active leaf.
     * @param direction - The split direction.
     * @returns The newly created leaf.
     * @unofficial
     */
    splitLeafOrActive(leaf?: WorkspaceLeaf, direction?: SplitDirection): WorkspaceLeaf;

    /**
     * Unregister a CodeMirror editor extension
     *
     * @param extension - The extension to unregister.
     * @unofficial
     */
    unregisterEditorExtension(extension: Extension): void;

    /**
     * Unregister hover link source
     *
     * @param key - The key for the hover link source to unregister.
     * @unofficial
     */
    unregisterHoverLinkSource(key: string): void;

    /**
     * Unregister Obsidian protocol handler
     *
     * @param protocol - The protocol to unregister.
     * @param handler - The handler to unregister.
     * @unofficial
     */
    unregisterObsidianProtocolHandler(protocol: string, handler: ObsidianProtocolHandler): void;

    /**
     * Unregister operator function configurations.
     *
     * @param id - The identifier for the operator func configs to unregister.
     * @unofficial
     */
    unregisterOperatorFuncConfigs(id: string): void;

    /**
     * Unset the active editor.
     *
     * @param editor - The editor to unset.
     * @unofficial
     */
    unsetActiveEditor(editor: MarkdownFileInfo): void;

    /**
     * Update the frameless window chrome (title bar) display.
     *
     * @unofficial
     */
    updateFrameless(): void;

    /**
     * Invoke workspace layout update, redraw and save
     *
     * @unofficial
     */
    updateLayout(): void;

    /**
     * Update visibility of tab group
     *
     * @unofficial
     */
    updateMobileVisibleTabGroup(): void;

    /**
     * Calling this function will update/reconfigure the options of all Markdown views.
     * It is fairly expensive, so it should not be called frequently.
     *
     * @official
     * @since 0.13.21
     */
    updateOptions(): void;

    /**
     * Update the internal title of the application.
     *
     * @remark This title is shown as the application title in the OS taskbar.
     * @unofficial
     */
    updateTitle(): void;
  }
}
