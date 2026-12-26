import type {
  App,
  Debouncer,
  Menu,
  MenuPositionDef,
  Scope,
  WorkspaceLeaf,
  WorkspaceTabs
} from 'obsidian';

import type { ControlButton } from './controls/ControlButton.d.ts';
import type { ControlButtonGroup } from './controls/ControlButtonGroup.d.ts';
import type { Dimensions } from './Dimensions.d.ts';
import type { MobileTabDropTarget } from './mobile-tab-switcher/MobileTabDropTarget.d.ts';
import type { MobileTabNativeZoomRun } from './mobile-tab-switcher/MobileTabNativeZoomRun.d.ts';
import type { MobileTabZoomRun } from './mobile-tab-switcher/MobileTabZoomRun.d.ts';
import type { MobileTabPreview } from './MobileTabPreview.d.ts';
import type { NativeTabZoom } from './native-chrome/NativeTabZoom.d.ts';
import type { NativeTabZoomCard } from './native-chrome/NativeTabZoomCard.d.ts';
import type { PageTabSnapshot } from './page-snapshots/PageTabSnapshot.d.ts';

/**
 * Tab switcher component for navigating between open tabs on mobile.
 *
 * @public
 * @unofficial
 */
export interface MobileTabSwitcher {
  /**
   * Reference to the app.
   */
  app: App;

  /** The buttons of the menu bar: the new tab button, {@link MobileTabSwitcher.tabsButton} and the done button. */
  buttons: ControlButtonGroup;

  /**
   * Container element for the tab switcher.
   */
  containerEl: HTMLDivElement;

  /** The element that holds the cards of each tab group. */
  groupContainers: Map<WorkspaceTabs, HTMLElement>;

  /**
   * Inner scrollable element containing tab previews.
   */
  innerScrollEl: HTMLDivElement;

  /**
   * Whether the tab switcher is currently visible.
   */
  isVisible: boolean;

  /** The menu bar. */
  menuBarEl: HTMLDivElement;

  /** The id of the native page cover that waits for the snapshots, or `null`. */
  pendingCoverId: null | number;

  /**
   * Debounced function to re-render the tab switcher.
   */
  requestRender: Debouncer<[], void>;

  /** The keyboard scope while the switcher is shown. */
  scope: Scope;

  /**
   * Scroll container element.
   */
  scrollEl: HTMLDivElement;

  /** A number that changes each time the switcher is shown or hidden, so that an outdated showing stops. */
  showToken: number;

  /** The id of the animation frame that draws the snapshots of the tabs far from the active one, or `0`. */
  snapshotsFrame: number;

  /** The element that shows the number of tabs. */
  tabCountEl: HTMLSpanElement;

  /**
   * Tab previews shown by the switcher, keyed by leaf id.
   */
  tabPreviews: Map<string, MobileTabPreview>;

  /** The button that shows the number of tabs and opens the tab management menu. */
  tabsButton: ControlButton;

  /** The running zoom, or `null`. */
  zoomRun: MobileTabZoomRun | null;

  /**
   * Add the items of the tab management menu to a menu.
   *
   * @param menu - The menu.
   */
  addTabManagementItems(menu: Menu): void;

  /**
   * Check whether the zoom animation can start from or end at a tab.
   *
   * @param leaf - The tab.
   * @param canWait - What to answer for a tab that is still loading. Defaults to `false`.
   * @returns Whether it can.
   */
  canZoomLeaf(leaf: null | WorkspaceLeaf, canWait?: boolean): boolean;

  /**
   * Hide the tab switcher.
   */
  close(): void;

  /**
   * Close a tab and remove its card.
   *
   * @param preview - The card of the tab.
   */
  closeTab(preview: MobileTabPreview): void;

  /**
   * Fade the switcher in or out.
   *
   * @param isOpening - Whether it opens.
   * @param onDone - Called at the end.
   */
  fade(isOpening: boolean, onDone: () => void): void;

  /**
   * End a native zoom.
   *
   * @param run - The zoom. Nothing happens when it is no longer the running one.
   * @param shouldFade - Whether to fade the switcher instead, because the native side could not animate it. Defaults to `false`.
   */
  finishNativeZoom(run: MobileTabNativeZoomRun, shouldFade?: boolean): void;

  /**
   * Get the tab group whose cards an element holds.
   *
   * @param listEl - The element.
   * @returns The tab group, or `null`.
   */
  getTabGroup(listEl: HTMLElement): null | WorkspaceTabs;

  /**
   * Hide the tab switcher UI.
   */
  hide(): void;

  /**
   * Check whether two sizes differ by at most a pixel.
   *
   * @param first - The first size.
   * @param second - The second size.
   * @returns Whether they do.
   */
  matchesSnapshotSize(first: Dimensions, second: Dimensions): boolean;

  /**
   * Move a tab whose card was dragged.
   *
   * @param tabs - The tab group the tab is in.
   * @param index - The index of the tab in it.
   * @param target - Where the card was dropped.
   */
  moveTab(tabs: WorkspaceTabs, index: number, target: MobileTabDropTarget): void;

  /**
   * Animate between the page and its card on the native side.
   *
   * @param tabZoom - The native animation.
   * @param isOpening - Whether the switcher opens.
   * @param onDone - Called at the end.
   * @param coverId - The id of the native page cover, or `null` to cover the page first.
   * @returns Whether an animation was started.
   */
  nativeZoom(tabZoom: NativeTabZoom, isOpening: boolean, onDone: () => void, coverId: null | number): boolean;

  /** Hide the switcher when the user navigates back. */
  onHistoryBack(): void;

  /**
   * Handle workspace layout changes by updating the tab list.
   */
  onLayoutChange(): void;

  /** Open a new tab and hide the switcher. */
  openNewTab(): void;

  /**
   * Render the tab switcher content.
   *
   * @param shouldScroll - Whether to scroll to the card of the active tab.
   */
  render(shouldScroll?: boolean): void;

  /**
   * Wait until the page is covered and laid out, and tell the native side to run a zoom.
   *
   * @param tabZoom - The native animation.
   * @param run - The zoom.
   * @param card - The card of the tab.
   * @param snapshot - The snapshot shown on the card.
   * @returns A promise that resolves when the native side has been told, or when the zoom was given up.
   */
  runNativeZoom(tabZoom: NativeTabZoom, run: MobileTabNativeZoomRun, card: NativeTabZoomCard, snapshot: PageTabSnapshot): Promise<void>;

  /**
   * Show the tab switcher UI.
   *
   * @returns A promise that resolves when the tab switcher is shown.
   */
  show(): Promise<void>;

  /** End the state in which the pages are laid out for their snapshots. */
  showRaised(this: void): void;

  /**
   * Display the tab management context menu.
   *
   * @param position - Where to show it. A mouse event works too.
   */
  showTabManagementMenu(position: MenuPositionDef): void;

  /** Stop the zoom animation. */
  stopZoom(): void;

  /**
   * Animate between the page and its card in the page.
   *
   * @param isOpening - Whether the switcher opens.
   * @param onDone - Called at the end.
   * @returns Whether an animation was started, or was not needed.
   */
  webZoom(isOpening: boolean, onDone: () => void): boolean;

  /**
   * Animate between the page and its card.
   *
   * @param isOpening - Whether the switcher opens.
   * @param onDone - Called at the end.
   * @param coverId - The id of the native page cover, or `null`.
   * @returns Whether an animation was started.
   */
  zoom(isOpening: boolean, onDone: () => void, coverId?: null | number): boolean;
}
