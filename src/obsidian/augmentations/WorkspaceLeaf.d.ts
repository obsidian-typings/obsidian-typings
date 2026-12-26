import type { getWorkspaceLeafConstructor } from '../implementations/constructors/augmentations/getWorkspaceLeafConstructor.d.ts';
import type { Draggable } from '../internals/drag-manager/Draggable.d.ts';
import type { DropResult } from '../internals/drag-manager/DropResult.d.ts';
import type { WorkspaceLeafHistory } from '../internals/workspace-leaf-history/WorkspaceLeafHistory.d.ts';
import type { WorkspaceLeafHistoryState } from '../internals/workspace-leaf-history/WorkspaceLeafHistoryState.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A leaf in the workspace, which holds a single view.
   */
  interface WorkspaceLeaf extends WorkspaceItem, HoverParent {
    /**
     * The cached empty-state view shown when the leaf has no file open.
     *
     * @unofficial
     */
    _empty: View;

    /**
     * Timestamp of when this leaf was last activated.
     *
     * @unofficial
     */
    activeTime: number;

    /**
     * The linked group this leaf belongs to, or `null` if ungrouped.
     *
     * @unofficial
     */
    group: null | string;

    /**
     * Current height of the leaf in pixels.
     *
     * @unofficial
     */
    height: number;

    /**
     * Navigation history for this leaf (back/forward).
     *
     * @unofficial
     */
    history: WorkspaceLeafHistory;

    /**
     * The hover popover associated with this leaf.
     *
     * @official
     */
    hoverPopover: HoverPopover | null;

    /**
     * The direct parent of the leaf.
     *
     * On desktop, a leaf is always a child of a {@link WorkspaceTabs} component.
     * On mobile, a leaf might be a child of a {@link WorkspaceMobileDrawer}.
     * Perform an `instanceof` check before making an assumption about the
     * {@link parent}.
     *
     * @official
     */
    parent: WorkspaceMobileDrawer | WorkspaceTabs;

    /**
     * Whether this leaf is pinned (prevented from being navigated away).
     *
     * @unofficial
     */
    pinned: boolean;

    /**
     * The state of the view that {@link WorkspaceLeaf.setViewState} is replacing, or `null` when it is replacing none.
     *
     * @unofficial
     */
    replacedState: null | ViewState;

    /**
     * Observer that tracks size changes of this leaf.
     *
     * @unofficial
     */
    resizeObserver: null | ResizeObserver;

    /**
     * Close button element in the tab header.
     *
     * @unofficial
     */
    tabHeaderCloseEl: HTMLDivElement | null;

    /**
     * The tab header element for this leaf.
     *
     * @unofficial
     */
    tabHeaderEl: HTMLElement;

    /**
     * Icon element inside the tab header.
     *
     * @unofficial
     */
    tabHeaderInnerIconEl: HTMLElement;

    /**
     * Title element inside the tab header.
     *
     * @unofficial
     */
    tabHeaderInnerTitleEl: HTMLElement;

    /**
     * Container element for tab header status indicators.
     *
     * @unofficial
     */
    tabHeaderStatusContainerEl: HTMLDivElement | null;

    /**
     * Status element indicating linked group membership in the tab header.
     *
     * @unofficial
     */
    tabHeaderStatusLinkEl: HTMLDivElement | null;

    /**
     * Status element indicating pinned state in the tab header.
     *
     * @unofficial
     */
    tabHeaderStatusPinEl: HTMLDivElement | null;

    /**
     * The workspace item type identifier for this leaf.
     *
     * @unofficial
     */
    type: 'leaf';

    /**
     * The view associated with this leaf. Do not attempt to cast this to your
     * custom {@link obsidian#View} without first checking `instanceof`.
     *
     * @official
     */
    view: View;

    /**
     * Current width of the leaf in pixels.
     *
     * @unofficial
     */
    width: number;

    /**
     * Whether this leaf is currently loading or processing.
     *
     * @unofficial
     */
    working: boolean;

    /**
     * Add the sections of a leaf menu.
     *
     * @param menu - The menu.
     * @param sections - The sections.
     * @returns The menu.
     * @unofficial
     */
    addMenuSections(menu: Menu, sections?: string[]): Menu;

    /**
     * Check whether this leaf can be navigated to a different view.
     *
     * @returns Whether the leaf can be navigated.
     * To get the constructor instance, use {@link getWorkspaceLeafConstructor} from `obsidian-typings/implementations`.
     * @unofficial
     */
    canNavigate(): boolean;

    /**
     * Checks whether this leaf can be pinned (i.e. its parent is a tab group).
     *
     * @returns Whether the leaf can be pinned.
     * @unofficial
     */
    canPin(): boolean;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceLeafConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app.
     * @param id - The id.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor3__?(app: App, id?: string): this;

    /**
     * Close this leaf and remove it from the workspace.
     *
     * @official
     */
    detach(): void;

    /**
     * Get the display text of this leaf.
     *
     * @returns The display text of the leaf.
     * @official
     */
    getDisplayText(): string;

    /**
     * Get the ephemeral state of this leaf.
     *
     * @returns The ephemeral state of the leaf.
     * @official
     */
    getEphemeralState(): unknown;

    /**
     * Get the file that linked views, such as the backlinks or the outline, follow for this leaf.
     *
     * @returns The file of the view, or `null` when the leaf is in a sidebar, its view is not a file view, or the platform cannot split.
     * @unofficial
     */
    getFileForLinkedViews(): null | TFile;

    /**
     * Get the current navigation history state of this leaf.
     *
     * @returns The current history state.
     * @unofficial
     */
    getHistoryState(): WorkspaceLeafHistoryState;

    /**
     * Get the icon of this leaf.
     *
     * @returns The icon of the leaf.
     * @official
     */
    getIcon(): IconName;

    /**
     * Get the view state of this leaf.
     *
     * @returns The view state of the leaf.
     * @official
     */
    getViewState(): ViewState;

    /**
     * Handle a drop event on this leaf.
     *
     * @param $event - The drag event.
     * @param draggable - The draggable item.
     * @param isOver - Whether the drag is over this leaf.
     * @returns The drop result, or `null` if not handled.
     * @unofficial
     */
    handleDrop($event: DragEvent, draggable: Draggable, isOver: boolean): DropResult | null;

    /**
     * Highlight this leaf's tab header.
     *
     * @unofficial
     */
    highlight(): void;

    /**
     * Returns `true` if this leaf is currently deferred because it is in the background.
     * A deferred leaf will have a {@link DeferredView} as its view, instead of the {@link obsidian#View} that
     * it should normally have for its type (like {@link obsidian#MarkdownView} for the `markdown` type).
     *
     * @returns Whether the leaf is deferred.
     * @since 1.7.2
     * @official
     * @deprecated - Added only for typing purposes. Use {@link isDeferred} instead.
     */
    isDeferred__?(): boolean;

    /**
     * Check whether this leaf is currently visible in the workspace.
     *
     * @returns Whether the leaf is visible.
     * @unofficial
     */
    isVisible(): boolean;

    /**
     * If this view is currently deferred, load it and await that it has fully loaded.
     *
     * @returns A promise that resolves when the leaf is loaded.
     * @since 1.7.2
     * @official
     */
    loadIfDeferred(): Promise<void>;

    /**
     * Triggered when the group of the leaf changes.
     *
     * @param name - Should be `'group-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * leaf.on('group-change', (group) => {
     *     console.log(group);
     * });
     * ```
     * @official
     */
    on(name: 'group-change', callback: (group: string) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggers when the leaf's history gets updated (e.g. when new file is opened, or moving through history).
     *
     * @param name - Should be `'history-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'history-change', callback: () => void, ctx?: unknown): EventRef;

    /**
     * Triggers when context menu action is executed on the leaf.
     *
     * @param name - Should be `'leaf-menu'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'leaf-menu', callback: (menu: Menu, leaf: WorkspaceLeaf) => void, ctx?: unknown): EventRef;

    /**
     * Triggered when the pinned state of the leaf changes.
     *
     * @param name - Should be `'pinned-change'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * leaf.on('pinned-change', (pinned) => {
     *     console.log(pinned);
     * });
     * ```
     * @official
     */
    on(name: 'pinned-change', callback: (pinned: boolean) => unknown, ctx?: unknown): EventRef;

    /**
     * Show the "More options" menu.
     *
     * @param buttonEl - The button.
     * @param rect - Where to show the menu. Defaults to the rectangle of the button.
     * @unofficial
     */
    onOpenMoreOptionsMenu(buttonEl: HTMLElement, rect?: DOMRect): void;

    /**
     * Handle opening the context menu on this leaf's tab header.
     *
     * @param evt - The mouse event that triggered the context menu.
     * @param parentEl - The parent element of the tab header.
     * @unofficial
     */
    onOpenTabHeaderMenu(evt: MouseEvent, parentEl: HTMLElement): void;

    /**
     * Called when the leaf is resized.
     *
     * @official
     */
    onResize(): void;

    /**
     * Open a view in this leaf.
     *
     * @param view - The view to open.
     * @returns A promise that resolves to the opened view.
     * @official
     */
    open(view: View): Promise<View>;

    /**
     * Open a file in this leaf.
     *
     * @param file - The file to open.
     * @param openState - Options for opening the file.
     * @returns A promise that resolves when the file is opened.
     * @official
     */
    openFile(file: TFile, openState?: OpenViewState): Promise<void>;

    /**
     * Open a link in the current leaf.
     *
     * @param linktext - The link text to open.
     * @param sourcePath - The path of the source file.
     * @param openViewState - The view state to open the link in.
     * @returns A promise that resolves when the link is opened.
     * @unofficial
     */
    openLinkText(linktext: string, sourcePath: string, openViewState?: OpenViewState): Promise<void>;

    /**
     * Rebuild the view associated with this leaf.
     *
     * @returns A promise that resolves when the view is rebuilt.
     * @unofficial
     */
    rebuildView(): Promise<void>;

    /**
     * Record a state entry in this leaf's navigation history.
     *
     * @param state - The history state to record.
     * @unofficial
     */
    recordHistory(state: WorkspaceLeafHistoryState): void;

    /**
     * Set the vertical height a leaf may occupy if it is in a split. The height is not set directly, but
     * by setting the flex-grow (css) of the element. This means to predictably affect the height, you
     * also need to use setDimension on the other leafs of the column. (The flex-grow values of every leaf
     * work basically like a ratio, e.g. 1:2 meaning the first leaf takes 33% of the height, and the
     * second 67%.).
     *
     * @param flexgrow - Sets the flex-grow of the leaf. (0-100).
     * @unofficial
     */
    setDimension(flexgrow?: null | number): void;

    /**
     * Set the ephemeral state of this leaf.
     *
     * @param state - The ephemeral state to set.
     * @official
     */
    setEphemeralState(state: unknown): void;

    /**
     * Set the group of this leaf.
     *
     * @param group - The ID of the group, or `null` to remove the leaf from its group.
     * @official
     */
    setGroup(group: string): void;

    /**
     * Link this leaf with another leaf. Reuses `other`'s group, if it exists. When two {@link FileView} instances are linked, they keep their `file` in sync.
     * Pass `null` to remove this leaf from its group.
     *
     * @param other - The other leaf to add to the group.
     * @official
     */
    setGroupMember(other: WorkspaceLeaf): void;

    /**
     * Set the pinned state of this leaf.
     *
     * @param pinned - Whether the leaf should be pinned.
     * @official
     */
    setPinned(pinned: boolean): void;

    /**
     * Set the view state of this leaf.
     *
     * @param viewState - The view state to set.
     * @param eState - The ephemeral state to set.
     * @returns A promise that resolves when the view state is applied.
     * @official
     */
    setViewState(viewState: ViewState, eState?: unknown): Promise<void>;

    /**
     * Toggle the pinned state of this leaf.
     *
     * @official
     */
    togglePinned(): void;

    /**
     * Remove highlight from this leaf's tab header.
     *
     * @unofficial
     */
    unhighlight(): void;

    /**
     * Update the tab header display (icon, title, status indicators).
     *
     * @unofficial
     */
    updateHeader(): void;
  }
}
