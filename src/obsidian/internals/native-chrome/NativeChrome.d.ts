import type {
  App,
  Command,
  Debouncer,
  ItemView,
  MenuPositionDef,
  Side,
  WorkspaceMobileDrawer,
  WorkspaceTabs
} from 'obsidian';

import type { ControlButton } from '../controls/ControlButton.d.ts';
import type { ControlButtonGroup } from '../controls/ControlButtonGroup.d.ts';
import type { NativeAndroidButtonBar } from './NativeAndroidButtonBar.d.ts';
import type { NativeAndroidEditingToolbar } from './NativeAndroidEditingToolbar.d.ts';
import type { NativeAndroidHeader } from './NativeAndroidHeader.d.ts';
import type { NativeAndroidSheet } from './NativeAndroidSheet.d.ts';
import type { NativeAndroidSidebarBar } from './NativeAndroidSidebarBar.d.ts';
import type { NativeBarMetrics } from './NativeBarMetrics.d.ts';
import type { NativeButton } from './NativeButton.d.ts';
import type { NativeButtonGroup } from './NativeButtonGroup.d.ts';
import type { NativeButtonOption } from './NativeButtonOption.d.ts';
import type { NativeChromeFootnotePanel } from './NativeChromeFootnotePanel.d.ts';
import type { NativeChromeMenus } from './NativeChromeMenus.d.ts';
import type { NativeChromeNotices } from './NativeChromeNotices.d.ts';
import type { NativeChromeSearchField } from './NativeChromeSearchField.d.ts';
import type { NativeCommandListItem } from './NativeCommandListItem.d.ts';
import type { NativeCoverCheck } from './NativeCoverCheck.d.ts';
import type { NativeEditingFrame } from './NativeEditingFrame.d.ts';
import type { NativeElementWatcher } from './NativeElementWatcher.d.ts';
import type { NativeFootnotePanelOptions } from './NativeFootnotePanelOptions.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativeFrameTracker } from './NativeFrameTracker.d.ts';
import type { NativeHeaderMetrics } from './NativeHeaderMetrics.d.ts';
import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';
import type { NativeNoticeLayout } from './NativeNoticeLayout.d.ts';
import type { NativeOverlay } from './NativeOverlay.d.ts';
import type { NativePullDown } from './NativePullDown.d.ts';
import type { NativePullDownPlacement } from './NativePullDownPlacement.d.ts';
import type { NativeSafeArea } from './NativeSafeArea.d.ts';
import type { NativeSheetCover } from './NativeSheetCover.d.ts';
import type { NativeSidebarBarButtons } from './NativeSidebarBarButtons.d.ts';
import type { NativeSplitNoteBarsOptions } from './NativeSplitNoteBarsOptions.d.ts';
import type { NativeSuggestionAnchor } from './NativeSuggestionAnchor.d.ts';
import type { NativeSuggestionOwner } from './NativeSuggestionOwner.d.ts';
import type { NativeTabZoom } from './NativeTabZoom.d.ts';
import type { NativeToolbar } from './NativeToolbar.d.ts';
import type { NativeToolbarMetrics } from './NativeToolbarMetrics.d.ts';
import type { NativeViewSwitcher } from './NativeViewSwitcher.d.ts';

/**
 * The native toolbars, menus and alerts of the mobile apps.
 *
 * @public
 * @unofficial
 */
export interface NativeChrome {
  /** Watches the actions of the view header. */
  actionWatcher: NativeElementWatcher<MutationObserver>;

  /** The app. */
  app: App;

  /** Where the native side put its bars, or `null` until it says so. */
  barMetrics: NativeBarMetrics | null;

  /** The items of the native command list, by id. */
  commandList: Map<string, NativeCommandListItem>;

  /** The id of the command that a native button runs, by the id of the button. */
  commands: Map<string, string>;

  /** Checks whether canvas controls are covered, by the id of their group. */
  coverChecks: Map<string, NativeCoverCheck>;

  /** Watches the classes of the sidebars. */
  drawerWatcher: NativeElementWatcher<MutationObserver>;

  /** Where the editing toolbar of the Android app was last shown. */
  editingFrame: NativeEditingFrame | null;

  /** The native footnote panel. */
  footnotePanel: NativeChromeFootnotePanel;

  /** Reports the frames of moving elements. */
  frameTracker: NativeFrameTracker;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** Whether native header buttons are shown. */
  hasHeaderButtons: boolean;

  /** Whether the native suggestion list is shown. */
  readonly hasSuggestions: boolean;

  /** Whether the native command list is open. */
  isCommandListOpen: boolean;

  /** Whether the tab switcher or an overlay other than a menu covers the page. A menu shown as a sheet counts. */
  readonly isPageCovered: boolean;

  /** Whether closing the keyboard confirms a title that is being edited. */
  keyboardConfirms: boolean;

  /** Whether the keyboard is shown. */
  keyboardUp: boolean;

  /** The state that was last sent, as JSON. */
  lastMessage: string;

  /** The number of suggestion rows in one page. */
  listRows: number;

  /** Whether the app has finished loading. */
  loaded: boolean;

  /** The view shown while the app loads. */
  loadingView: ItemView | null;

  /** The key of the menu of a native button, by the id of the button. */
  menuKeys: Map<string, string>;

  /** The native menus and alerts. */
  menus: NativeChromeMenus;

  /** Watches the canvas menus. */
  menuWatcher: NativeElementWatcher<MutationObserver>;

  /** The native notices. */
  notices: NativeChromeNotices;

  /** The number of overlays when the state was last posted. */
  overlayCount: number;

  /** Watches the overlays. */
  overlayWatcher: NativeElementWatcher<MutationObserver>;

  /** Watches the parents of the canvas menus. */
  parentWatcher: NativeElementWatcher<MutationObserver>;

  /** Debounced {@link NativeChrome.post}. */
  requestPost: Debouncer<[], void>;

  /** Watches the size of the canvases and of an open sidebar. */
  resizeWatcher: NativeElementWatcher<ResizeObserver>;

  /** The hidden element the safe area is measured with, or `null` until it is measured. */
  safeAreaEl: HTMLElement | null;

  /** The native search field. */
  searchField: NativeChromeSearchField;

  /** The sidebar that was open before the current drag. */
  settledSidebar: null | Side;

  /** The open sidebar that has a web view of its own. */
  slidSidebar: null | Side;

  /** The button in the page of each native button, by the id of the native one. */
  sources: Map<string, ControlButton>;

  /** Whether the splash screen is hidden. */
  splashHidden: boolean;

  /** The owner of the native suggestion list. */
  suggestionOwner: NativeSuggestionOwner | null;

  /** The tab group whose tabs are being swiped. */
  swipingTabs: null | WorkspaceTabs;

  /** Keeps space at the end of the tab row for the native buttons. */
  tabRowEndSpaceEl: HTMLElement;

  /** Keeps space at the start of the tab row for the native buttons. */
  tabRowSpaceEl: HTMLElement;

  /** The native animation of the tab switcher, or `null` outside the Android app. */
  tabZoom: NativeTabZoom | null;

  /** Whether {@link NativeChrome.isPageCovered} held when the state was last sent to the Android app. */
  wasPageCovered: boolean;

  /** Go back in the open sheet. */
  backInSheet(this: void): void;

  /**
   * Check whether a native notice can be shown.
   *
   * @returns Whether it can.
   */
  canShowNotice(): boolean;

  /**
   * Check whether the native suggestion list can be shown.
   *
   * @returns Whether it can.
   */
  canShowSuggestions(): boolean;

  /** Post the state again when a canvas menu covers or uncovers canvas controls. */
  checkCovers(): void;

  /**
   * Choose a suggestion.
   *
   * @param owner - The owner of the list.
   * @param index - The index of the suggestion.
   */
  chooseSuggestion(owner: NativeSuggestionOwner, index: number): void;

  /** Close the native footnote panel. */
  closeFootnotePanel(): void;

  /** Close the sidebar that is open over the note. */
  closeSidebar(): void;

  /**
   * Close the suggestion list.
   *
   * @param owner - The owner of the list.
   */
  closeSuggestions(owner: NativeSuggestionOwner): void;

  /**
   * Called when the native command list has been closed.
   *
   * @param returnsFocus - Whether to focus the editor.
   */
  commandListClosed(returnsFocus: boolean): void;

  /** Give the keyboard to the editor of the footnote panel. */
  focusFootnoteEditor(): void;

  /**
   * Get the native buttons for the actions of a view.
   *
   * @param view - The view.
   * @param buttons - The buttons in the page.
   * @param idPrefix - What the ids start with.
   * @param frames - The position and the size of each button.
   * @returns The buttons.
   */
  getActionButtons(view: ItemView, buttons: ControlButton[], idPrefix: string, frames: NativeFrame[]): NativeButton[];

  /**
   * Get the editing toolbar of the Android app.
   *
   * @param isCovered - Whether an overlay covers the page.
   * @returns The toolbar, or `null`.
   */
  getAndroidEditingToolbar(isCovered: boolean): NativeAndroidEditingToolbar | null;

  /**
   * Get the header of the Android app.
   *
   * @returns The header, or `null`.
   */
  getAndroidHeader(): NativeAndroidHeader | null;

  /**
   * Get the buttons of the open sheet in the Android app.
   *
   * @param overlayEls - Receives the elements of the overlays that were found.
   * @returns The buttons, or `null`.
   */
  getAndroidSheet(overlayEls: HTMLElement[]): NativeAndroidSheet | null;

  /**
   * Get the bars of a sidebar in the Android app.
   *
   * @param side - The side of the sidebar.
   * @returns The bars, or `null`.
   */
  getAndroidSidebarBar(side: Side): NativeAndroidSidebarBar | null;

  /**
   * Get the bottom bar of the tab switcher in the Android app.
   *
   * @param isCovered - Whether an overlay covers the page.
   * @returns The bar, or `null`.
   */
  getAndroidTabSwitcherToolbar(isCovered: boolean): NativeAndroidButtonBar | null;

  /**
   * Get the bottom bar of the Android app.
   *
   * @param isCovered - Whether an overlay covers the page.
   * @param safeArea - The safe area.
   * @returns The bar, or `null`.
   */
  getAndroidToolbar(isCovered: boolean, safeArea: NativeSafeArea): NativeAndroidButtonBar | null;

  /**
   * Get the controls of the visible canvases.
   *
   * @returns A group for each set of controls.
   */
  getCanvasControls(): NativeButtonGroup[];

  /**
   * Get the controls of one canvas.
   *
   * @param wrapperEl - The element of the canvas.
   * @param groups - The controls in the page.
   * @param idPrefix - What the ids start with.
   * @param isHidden - Whether to hide the controls.
   * @returns A group for each set of controls.
   */
  getControlsOf(wrapperEl: HTMLElement, groups: ControlButtonGroup[], idPrefix: string, isHidden: boolean): NativeButtonGroup[];

  /**
   * Get a sidebar.
   *
   * @param side - The side of the sidebar.
   * @returns The sidebar, or `null`.
   */
  getDrawer(side: Side): null | WorkspaceMobileDrawer;

  /**
   * Get the space that the editing toolbar and the keyboard take at the bottom.
   *
   * @returns The height, or `0` when the toolbar is hidden.
   */
  getEditingToolbarClearance(): number;

  /**
   * Get the visible actions of a view, without the one that switches the mode.
   *
   * @param view - The view.
   * @returns The buttons in the page.
   */
  getHeaderActions(view: ItemView | null): ControlButton[];

  /**
   * Get the actions of a view, and watch them.
   *
   * @param view - The view.
   * @returns The buttons in the page, or `null`.
   */
  getHeaderButtons(view: ItemView | null): ControlButtonGroup | null;

  /**
   * Get where the header buttons are.
   *
   * @returns Where they are.
   */
  getHeaderMetrics(): NativeHeaderMetrics;

  /**
   * Get the view whose header is shown.
   *
   * @returns The view, or `null`.
   */
  getHeaderView(): ItemView | null;

  /**
   * Get the sidebars that have a web view of their own.
   *
   * @returns The sides.
   */
  getHostedSides(): Side[];

  /**
   * Get where to show the menu of a native button.
   *
   * @param rect - The rectangle of the button. Without it the menu is in the middle of the window.
   * @returns The position: below the button, or at its top in the lower half of the Android app.
   */
  getMenuPosition(rect?: DOMRect): MenuPositionDef;

  /**
   * Get the native button for a button in the page, and remember where it comes from.
   *
   * @param id - The id of the native button.
   * @param button - The button in the page.
   * @param extra - Overrides of the native button. Defaults to the icon of the button in the page.
   * @returns The native button.
   */
  getNativeButton(id: string, button: ControlButton, extra?: Partial<NativeButton>): NativeButton;

  /**
   * Get the navigation bar.
   *
   * @param sidebar - The sidebar that is open over the note, or `null`.
   * @param evenIfHidden - Whether to get the buttons of a hidden bar too.
   * @returns The bar, or `null`.
   */
  getNavbar(sidebar: null | Side, evenIfHidden?: boolean): NativeButtonGroup | null;

  /**
   * Get the buttons of the navigation bar.
   *
   * @param group - The navigation bar in the page.
   * @param getExtra - Gets overrides of a button by its role.
   * @param limit - The highest number of buttons.
   * @returns The buttons. The last one opens a menu when there are more commands than the limit.
   */
  getNavbarButtons(group: ControlButtonGroup, getExtra: (role: string) => Partial<NativeButton> | undefined, limit: number): NativeButton[];

  /**
   * Get the button that opens a menu with the commands that do not fit in the navigation bar.
   *
   * @param group - The navigation bar in the page.
   * @param commandIds - The ids of the commands.
   * @returns The button, or `null` when there is nothing to show.
   */
  getNavbarMoreButton(group: ControlButtonGroup, commandIds: string[]): NativeButton | null;

  /**
   * Get where the notices are shown.
   *
   * @returns Where they are shown.
   */
  getNoticeLayout(): NativeNoticeLayout;

  /**
   * Get the sidebar that is open over the note on a phone.
   *
   * @returns The side, or `null`.
   */
  getOpenSidebar(): null | Side;

  /**
   * Get the options of a button.
   *
   * @param button - The button in the page.
   * @returns The options.
   */
  getOptions(button: ControlButton): NativeButtonOption[];

  /**
   * Get the elements of the overlays that cover the page.
   *
   * @returns The elements of the modals, the menus and the other overlays.
   */
  getOverlayEls(): HTMLElement[];

  /**
   * Get the overlays that cover the page.
   *
   * @param overlayEls - Receives the elements of the overlays that were found.
   * @returns The overlays.
   */
  getOverlays(overlayEls: HTMLElement[]): NativeOverlay[];

  /**
   * Get the rectangle of a sidebar that has a bar of its own.
   *
   * @param side - The side of the sidebar.
   * @returns The rectangle, or `null`.
   */
  getOwnBarSidebarRect(side: Side): NativeFrame | null;

  /**
   * Get where to show the indicator of the pull-down gesture.
   *
   * @returns Where to show it, or `null`.
   */
  getPullDownPlacement(): NativePullDownPlacement | null;

  /**
   * Get the button that toggles the right sidebar.
   *
   * @param sidebar - The sidebar that is open over the note, or `null`.
   * @returns The button.
   */
  getRightSidebarToggle(sidebar: null | Side): NativeButton;

  /**
   * Measure the safe area.
   *
   * @returns The safe area.
   */
  getSafeArea(): NativeSafeArea;

  /**
   * Get the button that opens the settings from the left sidebar.
   *
   * @returns The button, or `null`.
   */
  getSettingsButton(): NativeButton | null;

  /**
   * Get a visible header button of the open sheet.
   *
   * @param role - The role of the button.
   * @returns The button in the page, or `null`.
   */
  getSheetButton(role: string): ControlButton | null;

  /**
   * Get how overlays cover a sheet.
   *
   * @param modalEl - The element of the sheet.
   * @param overlayEls - Receives the elements of the overlays that were found.
   * @returns How they cover it.
   */
  getSheetCover(modalEl: HTMLElement, overlayEls: HTMLElement[]): NativeSheetCover;

  /**
   * Get the header buttons of the open sheet.
   *
   * @param overlayEls - Receives the elements of the overlays that were found.
   * @returns The groups at the start and at the end of the header, or none.
   */
  getSheetHeader(overlayEls: HTMLElement[]): NativeButtonGroup[];

  /**
   * Get the buttons of the bottom bar of a sidebar.
   *
   * @param drawer - The sidebar.
   * @param side - The side of the sidebar.
   * @returns The buttons.
   */
  getSidebarBarButtons(drawer: WorkspaceMobileDrawer, side: Side): NativeSidebarBarButtons;

  /**
   * Get a visible button of a sidebar.
   *
   * @param side - The side of the sidebar.
   * @param role - The role of the button.
   * @returns The button in the page, or `null`.
   */
  getSidebarButton(side: Side, role: string): ControlButton | null;

  /**
   * Get the view switcher in the corner of a sidebar.
   *
   * @param side - The side of the sidebar.
   * @returns The group, or `null`.
   */
  getSidebarCorner(side: Side): NativeButtonGroup | null;

  /**
   * Get the button that toggles the left sidebar, with the buttons beside it.
   *
   * @param sidebar - The sidebar that is open over the note, or `null`.
   * @returns The group.
   */
  getSidebarToggle(sidebar: null | Side): NativeButtonGroup;

  /**
   * Get the bottom bar of a sidebar.
   *
   * @param side - The side of the sidebar.
   * @returns The group.
   */
  getSidebarUnderBar(side: Side): NativeButtonGroup;

  /**
   * Get the header of the left sidebar, which holds the vault switcher.
   *
   * @returns The group.
   */
  getSidebarUnderHeader(): NativeButtonGroup;

  /**
   * Split the navigation bar in two, one at each side of the note.
   *
   * @param navbar - The navigation bar.
   * @param rootEl - The element of the root split.
   * @param options - The options.
   * @returns The bars.
   */
  getSplitNoteBars(navbar: NativeButtonGroup, rootEl: HTMLElement, options?: NativeSplitNoteBarsOptions): NativeButtonGroup[];

  /**
   * Get the button that shows the status of Obsidian Sync.
   *
   * @returns The button, or `null`.
   */
  getSyncButton(): NativeButton | null;

  /**
   * Get the group that holds {@link NativeChrome.getSyncButton} in the right sidebar.
   *
   * @returns The group.
   */
  getSyncCorner(): NativeButtonGroup;

  /**
   * Get the bars in the tab row of a tablet.
   *
   * @param rootEl - The element of the root split.
   * @returns The bars.
   */
  getTabletBars(rootEl: HTMLElement): NativeButtonGroup[];

  /**
   * Get the rectangle of the tab row.
   *
   * @returns The rectangle, or `null`.
   */
  getTabRow(): NativeFrame | null;

  /**
   * Get the vertical position of a bar centered in the tab row.
   *
   * @param height - The height of the bar.
   * @returns The position.
   */
  getTabRowY(height: number): number;

  /**
   * Get the bottom bar of the tab switcher.
   *
   * @returns The bar, or `null`.
   */
  getTabSwitcherBar(): NativeButtonGroup | null;

  /**
   * Get a button that toggles a sidebar.
   *
   * @param id - The id of the native button.
   * @param side - The side of the sidebar.
   * @param isOpen - Whether the sidebar is open.
   * @returns The button.
   */
  getToggleButton(id: string, side: Side, isOpen: boolean): NativeButton;

  /**
   * Get the editing toolbar.
   *
   * @param isHidden - Whether to hide the toolbar.
   * @param noteFrame - The part of the window that an open sidebar leaves to the note.
   * @returns The toolbar, or `null`.
   */
  getToolbar(isHidden: boolean, noteFrame?: NativeFrame): NativeToolbar | null;

  /**
   * Get where the bottom bar is.
   *
   * @returns Where it is.
   */
  getToolbarMetrics(): NativeToolbarMetrics;

  /**
   * Get the button that switches between vaults.
   *
   * @param frame - The space the button is in.
   * @returns The button, or `null`.
   */
  getVaultSwitcher(frame: NativeFrame): NativeButton | null;

  /**
   * Get the buttons at the end of the header.
   *
   * @param sidebar - The sidebar that is open over the note, or `null`.
   * @returns The group.
   */
  getViewActions(sidebar: null | Side): NativeButtonGroup;

  /**
   * Get the buttons that switch between the views of a sidebar.
   *
   * @param drawer - The sidebar.
   * @param side - The side of the sidebar.
   * @param frame - The space the buttons are in.
   * @returns The buttons.
   */
  getViewSwitcher(drawer: WorkspaceMobileDrawer, side: Side, frame: NativeFrame): NativeViewSwitcher;

  /** Take the keyboard back from the editor of the footnote panel. */
  handBackFromFootnoteEditor(): void;

  /**
   * Align the controls of a canvas with the header.
   *
   * @param wrapperEl - The element of the canvas.
   */
  insetCanvasControls(wrapperEl: HTMLElement): void;

  /**
   * Check whether the native interface is turned on.
   *
   * @returns Whether it is.
   */
  isEnabled(): boolean;

  /**
   * Check whether a command of the navigation bar can run now.
   *
   * @param command - The command.
   * @returns Whether it can.
   */
  isNavbarCommandEnabled(command: Command): boolean;

  /**
   * Check whether the native interface is shown.
   *
   * @returns Whether it is.
   */
  isShown(): boolean;

  /**
   * Check whether a sidebar is open.
   *
   * @param side - The side of the sidebar.
   * @param sidebar - The sidebar that is open over the note, or `null`.
   * @returns Whether it is.
   */
  isSidebarOpen(side: Side, sidebar: null | Side): boolean;

  /**
   * Check whether the tab switcher is open.
   *
   * @param overlayEls - Receives the elements of the overlays that were found.
   * @returns Whether it is.
   */
  isTabSwitcherOpen(overlayEls: HTMLElement[]): boolean;

  /**
   * Move the suggestion list.
   *
   * @param owner - The owner of the list.
   * @param anchor - Where to show it.
   */
  placeSuggestions(owner: NativeSuggestionOwner, anchor: NativeSuggestionAnchor): void;

  /** Send the state of the interface to the native side. */
  post(): void;

  /** Send the state of the interface to the Android app. */
  postAndroid(): void;

  /** Send the state of the interface to the iOS app. */
  postIos(): void;

  /**
   * Press a native button.
   *
   * @param id - The id of the button.
   * @param action - The action.
   * @param request - The menu request.
   * @param rect - The rectangle of the button.
   */
  press(id: string, action?: string, request?: null | number, rect?: DOMRect): void;

  /**
   * Send a state, unless it is the one that was last sent.
   *
   * @param state - The state.
   */
  send(state: unknown): void;

  /**
   * Set where the native side put its bars.
   *
   * @param metrics - Where the bars are.
   */
  setBarMetrics(metrics: NativeBarMetrics): void;

  /**
   * Set the height of the editor of the footnote panel.
   *
   * @param height - The height.
   */
  setFootnoteEditorHeight(height: number): void;

  /**
   * Set the loading view.
   *
   * @param view - The loading view, or `null` when the app has loaded.
   */
  setLoadingView(view: ItemView | null): void;

  /**
   * Set the tab group whose tabs are being swiped.
   *
   * @param tabs - The tab group, or `null` when the swipe has ended.
   */
  setSwipingTabs(tabs: null | WorkspaceTabs): void;

  /**
   * Set the space that is kept in the tab row.
   *
   * @param spaceEl - The element that keeps the space.
   * @param width - The width.
   */
  setTabRowSpace(spaceEl: HTMLElement, width: number): void;

  /**
   * Show the native footnote panel.
   *
   * @param options - What to show around the editor.
   * @returns Whether it is shown.
   */
  showFootnotePanel(options: NativeFootnotePanelOptions): boolean;

  /**
   * Show the indicator of the pull-down gesture.
   *
   * @param el - The indicator in the page.
   * @returns The indicator, or `null` when it cannot be shown natively.
   */
  showPullDown(el: HTMLElement): NativePullDown | null;

  /**
   * Show the suggestion list.
   *
   * @param owner - The owner of the list.
   * @param rows - The rows.
   * @param chosen - The index of the chosen row.
   * @param anchor - Where to show it.
   * @returns Whether it is shown.
   */
  showSuggestions(owner: NativeSuggestionOwner, rows: unknown[], chosen: number, anchor: NativeSuggestionAnchor | null): boolean;

  /**
   * Open the native command list.
   *
   * @param items - The items.
   * @returns A promise that resolves when the list has been sent.
   */
  toggleCommandList(items: NativeCommandListItem[]): Promise<void>;

  /**
   * Watch the focus of a document.
   *
   * @param doc - The document.
   */
  watchFocus(doc: Document): void;
}
