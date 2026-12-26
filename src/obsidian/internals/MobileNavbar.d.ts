import type {
  App,
  Debouncer,
  EventRef,
  Menu,
  MenuItem,
  WorkspaceLeaf
} from 'obsidian';

import type { ControlButton } from './controls/ControlButton.d.ts';
import type { ControlButtonGroup } from './controls/ControlButtonGroup.d.ts';
import type { RibbonItem } from './internal-plugins/RibbonItem.d.ts';
import type { MobileTabSwipe } from './mobile-navbar/MobileTabSwipe.d.ts';
import type { MobileVerticalBarMenuItem } from './mobile-navbar/MobileVerticalBarMenuItem.d.ts';
import type { NativeMessageHandler } from './native-chrome/NativeMessageHandler.d.ts';

/**
 * Navigation bar component for the mobile interface.
 *
 * @public
 * @unofficial
 */
export interface MobileNavbar {
  /**
   * Reference to the app.
   */
  app: App;

  /** The button that goes back in the history. */
  backButton: ControlButton;

  /** The buttons of the navigation bar. */
  buttons: ControlButtonGroup;

  /**
   * The navigation bar's own element (`.mobile-navbar`), holding the action buttons.
   */
  containerEl: HTMLDivElement;

  /** The button that goes forward in the history. */
  forwardButton: ControlButton;

  /**
   * Whether the navigation bar is hidden because the soft keyboard is open in landscape.
   */
  hiddenForKeyboard: boolean;

  /**
   * Whether hiding the navigation bar on scroll is suspended until the next touch, key or wheel input.
   */
  isHeld: boolean;

  /**
   * Whether the navigation bar is currently attached to the app container.
   */
  isVisible: boolean;

  /**
   * Serialized state last sent to the native vertical bar.
   */
  lastVerticalBar: string;

  /**
   * Flair shown on the menu button when a quick ribbon item replaces the ribbon menu.
   */
  ribbonMenuFlairEl: HTMLDivElement;

  /**
   * Icon element of the menu button (`.mobile-navbar-action-menu`).
   */
  ribbonMenuItemEl: HTMLSpanElement;

  /**
   * Last known scroll position of each scrolled element.
   */
  scrollTops: WeakMap<HTMLElement, number>;

  /**
   * Element showing the number of open tabs in the tab button (`.mobile-navbar-tabs-number`).
   */
  tabButtonEl: HTMLDivElement;

  /** Switches between tabs with a swipe over the navigation bar. */
  tabSwipe: MobileTabSwipe;

  /**
   * Debounced function to send the current state to the native vertical bar.
   */
  updateVerticalBar: Debouncer<[], Promise<void>>;

  /** Posts to the native vertical bar, or `null` when the app has none. */
  verticalBar: NativeMessageHandler | null;

  /**
   * Menu items registered with the native vertical bar, keyed by menu id.
   */
  verticalBarMenus: Map<string, MenuItem[]>;

  /**
   * Leaf whose history the back and forward buttons follow.
   */
  watchedLeaf: null | WorkspaceLeaf;

  /**
   * Event references registered on the watched leaf.
   */
  watchedRefs: EventRef[];

  /** Connect to the native vertical bar. */
  connectVerticalBar(): void;

  /**
   * Create the menu of the new tab button.
   *
   * @returns The new tab menu.
   */
  createNewMenu(): Menu;

  /**
   * Create the menu listing the visible ribbon items.
   *
   * @returns The ribbon menu.
   */
  createRibbonMenu(): Menu;

  /**
   * Hide or restore the navigation bar to fit the soft keyboard.
   */
  fitNavigationToKeyboard(): void;

  /**
   * Get the leaf whose history the back and forward buttons follow.
   *
   * @returns The active leaf if it has navigation, otherwise the most recent root leaf.
   */
  getHistoryLeaf(): null | WorkspaceLeaf;

  /**
   * Get the ribbon item configured to replace the ribbon menu.
   *
   * @returns The ribbon item set by `mobileQuickRibbonItem`, or `null` if none is set.
   */
  getQuickRibbonItem(): null | RibbonItem;

  /**
   * Detach the navigation bar from the app container.
   */
  hide(): void;

  /**
   * Hide the navigation on phones.
   */
  hideNavigation(): void;

  /**
   * Suspend hiding the navigation bar on scroll until the next touch, key or wheel input.
   */
  holdNavigation(): void;

  /**
   * Handle the active leaf change.
   */
  onLeafChange(): void;

  /**
   * Handle a click on the menu button.
   *
   * @param evt - The mouse event.
   */
  onRibbonMenuClick(evt: MouseEvent): void;

  /**
   * Hide or restore the navigation bar when an element is scrolled.
   *
   * @param el - The scrolled element.
   */
  onScroll(el: HTMLElement): void;

  /**
   * Open a new tab, unless the active view is already an empty one.
   */
  openNewTab(): void;

  /**
   * Open the quick switcher.
   */
  openQuickSwitcher(): void;

  /**
   * Remember the items of a menu, so that {@link MobileNavbar.runAction} can run them.
   *
   * @param id - The id of the menu.
   * @param menu - The menu.
   * @returns A promise that resolves to the items as the native vertical bar takes them.
   */
  registerNativeMenu(id: string, menu: Menu): Promise<MobileVerticalBarMenuItem[]>;

  /**
   * Restore the hidden navigation.
   *
   * @param animate - Whether to animate the restore.
   */
  restoreNavigation(animate?: boolean): void;

  /**
   * Run an action of the native vertical bar.
   *
   * @param id - The action id, such as `back` or `new-tab`, or `<menu id>:<item index>`.
   */
  runAction(id: string): void;

  /**
   * Attach the navigation bar to the app container.
   */
  show(): void;

  /**
   * Show the ribbon menu below the menu button.
   *
   * @param evt - The mouse event.
   */
  showRibbonMenu(evt: MouseEvent): void;

  /**
   * Update the back and forward buttons from the history of the history leaf.
   */
  updateHistoryButtons(): void;

  /**
   * Update the menu button from the `mobileQuickRibbonItem` setting.
   */
  updateRibbonMenuItem(): void;

  /**
   * Follow the history of a leaf.
   *
   * @param leaf - The leaf to follow.
   */
  watchLeaf(leaf: null | WorkspaceLeaf): void;
}
