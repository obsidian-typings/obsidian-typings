import type { CanvasItemIndex } from './CanvasItemIndex.d.ts';
import type { CanvasNode } from './CanvasNode.d.ts';
import type { RBushNode } from './RBushNode.d.ts';

/**
 * Spatial index (R-tree) for efficient hit-testing and spatial queries on canvas nodes.
 *
 * @public
 * @unofficial
 */
export interface NodeIndex extends CanvasItemIndex {
  /**
   * Maximum number of entries per R-tree node before splitting.
   */
  _maxEntries: number;

  /**
   * Minimum number of entries per R-tree node before merging.
   */
  _minEntries: number;

  /**
   * Root data node of the R-tree.
   */
  data: RBushNode<CanvasNode>;

  /**
   * Compare two nodes by their X coordinate for sorting.
   *
   * @param a - The first node.
   * @param b - The second node.
   * @returns The difference of the two coordinates.
   */
  compareMinX(a: CanvasNode, b: CanvasNode): number;

  /**
   * Compare two nodes by their Y coordinate for sorting.
   *
   * @param a - The first node.
   * @param b - The second node.
   * @returns The difference of the two coordinates.
   */
  compareMinY(a: CanvasNode, b: CanvasNode): number;
}
