import type {
  App,
  Debouncer,
  WorkspaceLeaf
} from 'obsidian';

import type { Dimensions } from './Dimensions.d.ts';
import type { MobileTabPreview } from './MobileTabPreview.d.ts';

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

  /**
   * Container element for the tab switcher.
   */
  containerEl: HTMLDivElement;

  /**
   * Inner scrollable element containing tab previews.
   */
  innerScrollEl: HTMLDivElement;

  /**
   * Whether the tab switcher is currently visible.
   */
  isVisible: boolean;

  /** The id of the native page cover that waits for the snapshots, or `null`. */
  pendingCoverId: null | number;

  /**
   * Debounced function to re-render the tab switcher.
   */
  requestRender: Debouncer<[], void>;

  /**
   * Scroll container element.
   */
  scrollEl: HTMLDivElement;

  /** A number that changes each time the switcher is shown or hidden, so that an outdated showing stops. */
  showToken: number;

  /**
   * Tab previews shown by the switcher, keyed by leaf id.
   */
  tabPreviews: Map<string, MobileTabPreview>;

  /**
   * Check whether the zoom animation can start from or end at a tab.
   *
   * @param leaf - The tab.
   * @param canWait - What to answer for a tab that is still loading. Defaults to `false`.
   * @returns Whether it can.
   */
  canZoomLeaf(leaf: null | WorkspaceLeaf, canWait?: boolean): boolean;

  /**
   * Close the currently selected tab.
   */
  close(): void;

  /**
   * Fade the switcher in or out.
   *
   * @param isOpening - Whether it opens.
   * @param onDone - Called at the end.
   */
  fade(isOpening: boolean, onDone: () => void): void;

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
   * Handle workspace layout changes by updating the tab list.
   */
  onLayoutChange(): void;

  /**
   * Render the tab switcher content.
   */
  render(): void;

  /**
   * Show the tab switcher UI.
   *
   * @returns A promise that resolves when the tab switcher is shown.
   */
  show(): Promise<void>;

  /**
   * Display the tab management context menu.
   *
   * @param e - The mouse event.
   */
  showTabManagementMenu(e: MouseEvent): void;

  /** Stop the zoom animation. */
  stopZoom(): void;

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
