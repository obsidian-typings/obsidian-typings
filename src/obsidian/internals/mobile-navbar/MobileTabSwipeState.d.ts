import type {
  WorkspaceLeaf,
  WorkspaceTabs
} from 'obsidian';

/**
 * The state of a swipe between tabs.
 *
 * @public
 * @unofficial
 */
export interface MobileTabSwipeState {
  /** The leaf that was active when the swipe began. */
  active: null | WorkspaceLeaf;

  /** The distance between two tabs, in pixels. */
  distance: number;

  /** The tab the swipe began on. */
  leaf: WorkspaceLeaf;

  /** The tab on the left, or `null`. */
  left: null | WorkspaceLeaf;

  /** The tab on the right, or `null`. */
  right: null | WorkspaceLeaf;

  /** The value of the motion when the swipe began. */
  start: number;

  /** The tab group. */
  tabs: WorkspaceTabs;

  /** Where the swipe settles: `1` for the tab on the left, `-1` for the tab on the right and `0` for the same tab. */
  target: number;
}
