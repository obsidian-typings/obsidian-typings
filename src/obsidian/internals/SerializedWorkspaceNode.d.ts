import type {
  SplitDirection,
  ViewState
} from 'obsidian';

/**
 * Serialized representation of a workspace leaf, split or tab group for layout persistence.
 *
 * @public
 * @unofficial
 */
export interface SerializedWorkspaceNode {
  /**
   * Child nodes if this is a split or a tab group.
   */
  children?: SerializedWorkspaceNode[];

  /**
   * Split direction if this is a split container.
   */
  direction?: SplitDirection;

  /**
   * Unique identifier for the leaf.
   */
  id: string;

  /**
   * View state of the leaf.
   */
  state?: ViewState;

  /**
   * Type of the node (e.g. "leaf", "split", "tabs").
   */
  type: string;

  /**
   * Width of the leaf in pixels, if applicable.
   */
  width?: number;
}
