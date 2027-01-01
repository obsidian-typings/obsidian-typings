import type { ViewState } from 'obsidian';

import type { ClosedTabEphemeralState } from './ClosedTabEphemeralState.d.ts';
import type { ClosedTabLeafHistory } from './ClosedTabLeafHistory.d.ts';

/**
 * A closed tab that "Undo close tab" can open again, with the captured state of its leaf.
 *
 * @public
 * @unofficial
 */
export interface ClosedTab {
  /**
   * Ephemeral cursor state within {@link obsidian#Editor} of leaf.
   */
  eState: ClosedTabEphemeralState;

  /**
   * Icon of the leaf.
   */
  icon?: string;

  /**
   * History of previous and future states of leaf.
   */
  leafHistory?: ClosedTabLeafHistory;

  /**
   * Id of parent to which the leaf belonged.
   */
  parentId?: string;

  /**
   * Id of root to which the leaf belonged.
   */
  rootId?: string;

  /**
   * Last state of the leaf.
   */
  state: ViewState;

  /**
   * Title of the leaf.
   */
  title?: string;
}
