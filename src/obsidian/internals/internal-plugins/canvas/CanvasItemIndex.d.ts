import type { RBush } from './RBush.d.ts';

/**
 * Shared base of the spatial indexes of the canvas edges and nodes, extending the R-tree with custom insert/remove behavior.
 *
 * @public
 * @unofficial
 */
export interface CanvasItemIndex extends RBush {
  /**
   * Insert an item into the spatial index.
   *
   * @returns The updated index.
   */
  insert(arg1: unknown): unknown;

  /**
   * Remove an item from the spatial index.
   *
   * @returns The updated index.
   */
  remove(arg1: unknown): unknown;

  /**
   * Convert an item to its bounding box representation.
   *
   * @returns The bounding box.
   */
  toBBox(arg1: unknown): unknown;
}
