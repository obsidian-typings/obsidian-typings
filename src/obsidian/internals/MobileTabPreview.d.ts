import type {
  App,
  Component,
  WorkspaceLeaf
} from 'obsidian';

import type { MobileTabSwitcher } from './MobileTabSwitcher.d.ts';
import type { PageTabSnapshot } from './page-snapshots/PageTabSnapshot.d.ts';

/**
 * Preview card of one tab in the mobile tab switcher.
 *
 * @public
 * @unofficial
 */
export interface MobileTabPreview extends Component {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Container element of the preview card.
   */
  containerEl: HTMLDivElement;

  /**
   * The leaf the preview shows.
   */
  leaf: WorkspaceLeaf;

  /** Whether the scroll positions inside the shown snapshot still have to be restored. */
  needsScrollRestore: boolean;

  /**
   * Placeholder element, showing the leaf's icon when there is no preview image.
   */
  placeholderEl: HTMLDivElement;

  /** Waits for the card to come into view to restore the scroll positions, or `null`. */
  scrollObserver: IntersectionObserver | null;

  /** The snapshot shown on the card, or `null`. */
  shownSnapshot: null | PageTabSnapshot;

  /** The element that holds the snapshot. */
  snapshotEl: HTMLDivElement;

  /**
   * The tab switcher that owns the preview.
   */
  switcher: MobileTabSwitcher;

  /**
   * Element showing the leaf's display text.
   */
  titleEl: HTMLDivElement;

  /** Stop waiting for the card to come into view. */
  cancelRestoreScroll(): void;

  /** Remove the snapshot. */
  clearSnapshot(): void;

  /**
   * Activate the leaf and hide the tab switcher.
   */
  onClick(): void;

  /**
   * Update the title and clear the active state.
   */
  render(): void;

  /**
   * Show the current snapshot of the tab, or the placeholder when there is none.
   *
   * @param width - The width of the card.
   */
  renderSnapshot(width: number): void;

  /**
   * Restore the scroll positions inside the snapshot.
   *
   * @param shouldWait - Whether to wait until the card comes into view. Defaults to `false`.
   */
  restoreScroll(shouldWait?: boolean): void;

  /**
   * Show the placeholder or the preview image.
   *
   * @param isPlaceholderShown - Whether to show the placeholder instead of the image.
   */
  togglePlaceholder(isPlaceholderShown: boolean): void;
}
