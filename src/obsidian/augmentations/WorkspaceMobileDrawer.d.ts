import type { getWorkspaceMobileDrawerConstructor } from '../implementations/constructors/augmentations/getWorkspaceMobileDrawerConstructor.d.ts';
import type { ControlButton } from '../internals/controls/ControlButton.d.ts';
import type { ControlButtonGroup } from '../internals/controls/ControlButtonGroup.d.ts';
import type { MobileDrawerDockOptions } from '../internals/mobile-drawer/MobileDrawerDockOptions.d.ts';
import type { MobileDrawerFloatingMotion } from '../internals/mobile-drawer/MobileDrawerFloatingMotion.d.ts';
import type { MobileDrawerPinOptions } from '../internals/mobile-drawer/MobileDrawerPinOptions.d.ts';
import type { MobileDrawerSlide } from '../internals/mobile-drawer/MobileDrawerSlide.d.ts';
import type { Motion } from '../internals/motion/Motion.d.ts';
import type { MotionState } from '../internals/motion/MotionState.d.ts';
import type { NativeFrame } from '../internals/native-chrome/NativeFrame.d.ts';
import type { ObsidianTouchEvent } from '../internals/ObsidianTouchEvent.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The mobile version of {@link WorkspaceSidedock}, shown as a drawer.
   *
   * @since 1.6.6
   */
  interface WorkspaceMobileDrawer extends WorkspaceParent {
    /**
     * The element that holds the shown tab.
     *
     * @unofficial
     */
    activeTabContentEl: HTMLDivElement;

    /**
     * The element around the tab bar and the shown tab.
     *
     * @unofficial
     */
    activeTabEl: HTMLDivElement;

    /**
     * The header of the shown tab, which opens the list of tabs.
     *
     * @unofficial
     */
    activeTabHeaderEl: HTMLDivElement;

    /**
     * The icon of the shown tab.
     *
     * @unofficial
     */
    activeTabHeaderIconEl: HTMLSpanElement;

    /**
     * The title of the shown tab.
     *
     * @unofficial
     */
    activeTabHeaderTitleEl: HTMLSpanElement;

    /**
     * The backdrop behind the drawer when it floats over the note. A tap on it closes the drawer.
     *
     * @unofficial
     */
    backdropEl: HTMLDivElement;

    /**
     * The buttons of the drawer.
     *
     * @unofficial
     */
    buttons: ControlButtonGroup;

    /**
     * Whether the user can pin the drawer.
     *
     * @unofficial
     */
    readonly canPin: boolean;

    /**
     * The tabs of the drawer.
     *
     * @unofficial
     */
    children: WorkspaceLeaf[];

    /**
     * Whether the mobile drawer is collapsed.
     *
     * @official
     */
    collapsed: boolean;

    /**
     * The index of the shown tab.
     *
     * @unofficial
     */
    currentTab: number;

    /**
     * The CSS width the drawer has when it is open beside the note, or `null` when it does not dock. It docks on an open foldable and on an iPad with the native mobile interface.
     *
     * @unofficial
     */
    dockedWidth: null | string;

    /**
     * The motion of the width of a docked drawer, in pixels.
     *
     * @unofficial
     */
    dockMotion: Motion;

    /**
     * Whether the drawer opens beside the note instead of over it.
     *
     * @unofficial
     */
    readonly docksBesideNote: boolean;

    /**
     * Moves the drawer when it floats over the note.
     *
     * @unofficial
     */
    floating: MobileDrawerFloatingMotion;

    /**
     * The header of the drawer.
     *
     * @unofficial
     */
    headerEl: HTMLDivElement;

    /**
     * The element that holds the content of the drawer.
     *
     * @unofficial
     */
    innerEl: HTMLDivElement;

    /**
     * Whether the drawer is open beside the note.
     *
     * @unofficial
     */
    readonly isOpenBesideNote: boolean;

    /**
     * Whether the drawer is pinned. A docked drawer is pinned while it is open.
     *
     * @unofficial
     */
    isPinned: boolean;

    /**
     * Whether the width of the docked drawer is changing, because it opens or closes.
     *
     * @unofficial
     */
    readonly isResizing: boolean;

    /**
     * The "More options" button of the shown tab.
     *
     * @unofficial
     */
    moreButton: ControlButton;

    /**
     * The parent of this drawer.
     * This is always `undefined`, because it is a top-level item.
     *
     * @official
     */
    parent: WorkspaceParent;

    /**
     * The button that pins the drawer.
     *
     * @unofficial
     */
    pinIconEl: HTMLDivElement;

    /**
     * The width the user gave the pinned drawer, in pixels, or `null`.
     *
     * @unofficial
     */
    pinnedSize: null | number;

    /**
     * Whether the docked drawer closed the other one to open. Closing it opens the other one again.
     *
     * @unofficial
     */
    replacedOther: boolean;

    /**
     * Whether the width of the docked drawer is changing. {@link WorkspaceMobileDrawer.isResizing} returns it.
     *
     * @unofficial
     */
    resizing: boolean;

    /**
     * The side of the drawer.
     *
     * @unofficial
     */
    side: 'left' | 'right';

    /**
     * Whether the drawer is pinned or docks.
     *
     * @unofficial
     */
    readonly sitsBesideNote: boolean;

    /**
     * The element that holds the tabs.
     *
     * @unofficial
     */
    tabContainerEl: HTMLDivElement;

    /**
     * The element of {@link WorkspaceMobileDrawer.moreButton}.
     *
     * @unofficial
     */
    tabMenuButtonEl: HTMLButtonElement;

    /**
     * Whether the list of tabs is closed.
     *
     * @unofficial
     */
    tabOptionsCollapsed: boolean;

    /**
     * The element around the header of the shown tab and the list of tabs.
     *
     * @unofficial
     */
    tabsContainerEl: HTMLDivElement;

    /**
     * The list of tabs.
     *
     * @unofficial
     */
    tabsListEl: HTMLDivElement;

    /**
     * The button that shows the current tab and offers the others.
     *
     * @unofficial
     */
    viewsButton: ControlButton;

    /**
     * Add a button to the header of the drawer.
     *
     * @param icon - The icon.
     * @param onClick - Called when the button is clicked.
     * @returns The element of the button.
     * @unofficial
     */
    addHeaderButton(icon: IconName, onClick?: (evt: MouseEvent) => unknown): HTMLDivElement;

    /**
     * Take the focus away from the drawer.
     *
     * @unofficial
     */
    blurOwnPage(): void;

    /**
     * Close a drawer that is not docked.
     *
     * @param velocity - The velocity to start with.
     * @unofficial
     */
    close(velocity: number): void;

    /**
     * Close the drawer without an animation.
     *
     * @unofficial
     */
    closeAtOnce(): void;

    /**
     * Close the docked drawer, and open the drawer it replaced.
     *
     * @unofficial
     */
    closeDocked(): void;

    /**
     * Close the right drawer when both are docked and leave too little room for the note.
     *
     * @unofficial
     */
    closeIfCramped(): void;

    /**
     * Collapse the mobile drawer.
     *
     * @official
     */
    collapse(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceMobileDrawerConstructor} from `obsidian-typings/implementations`.
     *
     * @param workspace - The workspace.
     * @param side - The side of the drawer.
     * @param id - The id of the drawer. A new one is generated when it is left out.
     * @returns The new instance.
     * @remark The app does not export the class.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor3__?(workspace: Workspace, side: 'left' | 'right', id?: string): this;

    /**
     * Check whether the drawer docks as on an iPad.
     *
     * @returns Whether it does.
     * @unofficial
     */
    docksOnIpad(): boolean;

    /**
     * Change the width of the docked drawer with a swipe.
     *
     * @param touchEvent - The swipe.
     * @param isOpening - Whether the swipe opens the drawer.
     * @param direction - `1` for the left drawer, `-1` for the right one.
     * @unofficial
     */
    dragDocked(touchEvent: ObsidianTouchEvent, isOpening: boolean, direction: number): void;

    /**
     * Expand the mobile drawer.
     *
     * @official
     */
    expand(): void;

    /**
     * Check whether both docked drawers leave enough room for the note.
     *
     * @returns Whether they do.
     * @unofficial
     */
    fitsBesideOther(): boolean;

    /**
     * Lay the drawer out again on iOS, so that it gets touch events.
     *
     * @unofficial
     */
    fixIosEvent(): void;

    /**
     * Get the area the docked drawer is clipped to.
     *
     * @returns The area, or `undefined` when the drawer does not dock.
     * @unofficial
     */
    getDockedClip(): NativeFrame | undefined;

    /**
     * Get {@link WorkspaceMobileDrawer.dockedWidth} in pixels. It must not be `null`.
     *
     * @returns The width.
     * @unofficial
     */
    getDockedPixels(): number;

    /**
     * Get the place of the content of the docked drawer.
     *
     * @returns The place, or `null` when the drawer is closed or does not dock.
     * @unofficial
     */
    getDockedRect(): NativeFrame | null;

    /**
     * Get the CSS width a docked drawer has on the current screen.
     *
     * @returns The width, or `null` when the drawer does not dock.
     * @unofficial
     */
    getDockWidth(): null | string;

    /**
     * Get the width the note needs beside docked drawers.
     *
     * @returns The width in pixels.
     * @unofficial
     */
    getMinNoteWidth(): number;

    /**
     * Get what moves the drawer now.
     *
     * @returns The slide on a phone, otherwise {@link WorkspaceMobileDrawer.floating}.
     * @unofficial
     */
    getMotion(): MobileDrawerFloatingMotion | MobileDrawerSlide;

    /**
     * Get the drawer on the other side.
     *
     * @returns The drawer, or `null`.
     * @unofficial
     */
    getOtherDrawer(): null | WorkspaceMobileDrawer;

    /**
     * Close and hide the drawer, because the other one opens.
     *
     * @unofficial
     */
    hideForOther(): void;

    /**
     * Check whether the width of the docked drawer is fixed, as on a half-open foldable.
     *
     * @returns Whether it is.
     * @unofficial
     */
    keepsDockWidth(): boolean;

    /**
     * Animate the docked drawer closed.
     *
     * @param velocity - The velocity to start with. Defaults to `0`.
     * @unofficial
     */
    narrowDocked(velocity?: number): void;

    /**
     * Hide the drawer when it has closed.
     *
     * @unofficial
     */
    onClosed(): void;

    /**
     * Called when the drawer starts to close.
     *
     * @unofficial
     */
    onCollapse(): void;

    /**
     * Called when the drawer starts to open.
     *
     * @unofficial
     */
    onExpand(): void;

    /**
     * Start to open a drawer that is not docked. {@link WorkspaceMobileDrawer.settle} runs the animation.
     *
     * @returns The state the drawer was stopped in.
     * @unofficial
     */
    open(): MotionState;

    /**
     * Open the docked drawer. It closes the other one when they do not both fit.
     *
     * @param options - The options.
     * @unofficial
     */
    openDocked(options?: MobileDrawerDockOptions): void;

    /**
     * Show a tab.
     *
     * @param leaf - The tab.
     * @unofficial
     */
    openLeaf(leaf: WorkspaceLeaf): void;

    /**
     * Animate the docked drawer open or closed.
     *
     * @param isOpening - Whether the drawer opens.
     * @param velocity - The velocity to start with. Defaults to `0`.
     * @unofficial
     */
    resizeDocked(isOpening: boolean, velocity?: number): void;

    /**
     * Show a tab.
     *
     * @param leaf - The tab.
     * @unofficial
     */
    selectTab(leaf: WorkspaceLeaf): void;

    /**
     * Show the tab at an index.
     *
     * @param index - The index of the tab.
     * @unofficial
     */
    selectTabIndex(index: number): void;

    /**
     * Pin or unpin the drawer.
     *
     * @param isPinned - Whether the drawer is pinned.
     * @param options - The options.
     * @unofficial
     */
    setPinned(isPinned: boolean, options?: MobileDrawerPinOptions): void;

    /**
     * Set the width of the pinned drawer.
     *
     * @param size - The width in pixels. It is limited to half of the window.
     * @unofficial
     */
    setPinnedSize(size: number): void;

    /**
     * Set whether the width of the docked drawer is changing.
     *
     * @param isResizing - Whether it is changing.
     * @unofficial
     */
    setResizing(isResizing: boolean): void;

    /**
     * Open or close the list of tabs.
     *
     * @param isCollapsed - Whether the list is closed.
     * @unofficial
     */
    setTabOptionsCollapsed(isCollapsed: boolean): void;

    /**
     * Animate the drawer open or closed.
     *
     * @param isOpen - Whether the drawer opens.
     * @param velocity - The velocity to start with.
     * @param startAfterPaint - Whether to start after the next paint. Defaults to `false`.
     * @unofficial
     */
    settle(isOpen: boolean, velocity: number, startAfterPaint?: boolean): void;

    /**
     * Let the user pick a tab by sliding a finger over the list of tabs.
     *
     * @unofficial
     */
    setupTabSelectTouchHandler(): void;

    /**
     * Open the docked drawer without an animation.
     *
     * @unofficial
     */
    showDockedAtOnce(): void;

    /**
     * Start to change the width of the docked drawer.
     *
     * @param isOpening - Whether the drawer opens.
     * @returns The width it starts from, in pixels.
     * @unofficial
     */
    startResizing(isOpening: boolean): number;

    /**
     * Check whether opening the docked drawer closes the other one.
     *
     * @returns Whether it does.
     * @unofficial
     */
    swapsOther(): boolean;

    /**
     * Expand the mobile drawer if it is collapsed, or collapse it otherwise.
     *
     * @official
     */
    toggle(): void;

    /**
     * Pin the drawer, or unpin it.
     *
     * @unofficial
     */
    togglePinned(): void;

    /**
     * Update the header of the shown tab.
     *
     * @unofficial
     */
    updateCurrentTab(): void;

    /**
     * Check again whether the drawer docks, after the screen has changed.
     *
     * @unofficial
     */
    updateDocking(): void;

    /**
     * Animate the docked drawer open.
     *
     * @param velocity - The velocity to start with. Defaults to `0`.
     * @unofficial
     */
    widenDocked(velocity?: number): void;
  }
}
