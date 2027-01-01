import type { CanvasViewCanvasNode } from './CanvasViewCanvasNode.d.ts';
import type { EdgeIndexBase } from './EdgeIndexBase.d.ts';
import type { NodeIndexData } from './NodeIndexData.d.ts';

/**
 * Spatial index (R-tree) for efficient hit-testing and spatial queries on canvas nodes.
 *
 * @public
 * @unofficial
 */
export interface NodeIndex extends EdgeIndexBase {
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
  data: NodeIndexData;

  /**
   * Compare two nodes by their X coordinate for sorting.
   *
   * @param a - The first node.
   * @param b - The second node.
   * @returns The difference of the two coordinates.
   */
  compareMinX(a: CanvasViewCanvasNode, b: CanvasViewCanvasNode): number;

  /**
   * Compare two nodes by their Y coordinate for sorting.
   *
   * @param a - The first node.
   * @param b - The second node.
   * @returns The difference of the two coordinates.
   */
  compareMinY(a: CanvasViewCanvasNode, b: CanvasViewCanvasNode): number;
}
