import type { BBox } from './BBox.d.ts';

/**
 * Node in the tree of an {@link RBush} index.
 *
 * @typeParam T - The type of the indexed items.
 * @public
 * @unofficial
 */
export interface RBushNode<T> extends BBox {
  /**
   * The items of a leaf node, or the child nodes of any other node.
   */
  children: (RBushNode<T> | T)[];

  /**
   * Height of the subtree rooted at this node.
   */
  height: number;

  /**
   * Whether this is a leaf node in the index.
   */
  leaf: boolean;
}
