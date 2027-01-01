import type { ClosedTab } from './ClosedTab.d.ts';

/**
 * Back and forward history stacks of the leaf of a {@link ClosedTab}.
 *
 * @public
 * @unofficial
 */
export interface ClosedTabLeafHistory {
  /**
   * Stack of previous leaf states for back navigation.
   */
  backHistory: ClosedTab[];

  /**
   * Stack of forward leaf states for forward navigation.
   */
  forwardHistory: ClosedTab[];
}
