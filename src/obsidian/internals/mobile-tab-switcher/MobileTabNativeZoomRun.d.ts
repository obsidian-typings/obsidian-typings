import type { WorkspaceLeaf } from 'obsidian';

/**
 * A zoom of the tab switcher that the native side animates.
 *
 * @public
 * @unofficial
 */
export interface MobileTabNativeZoomRun {
  /** The id of the native animation, or `null` until the page is covered. */
  id: null | number;

  /** Whether the native side has been told to run it. */
  isStarted: boolean;

  /** Tells this kind apart from {@link MobileTabWebZoomRun}. */
  kind: 'native';

  /** The tab whose page is animated. */
  leaf: WorkspaceLeaf;

  /** Whether the switcher opens. */
  opening: boolean;

  /** Called at the end. */
  complete(): void;
}
