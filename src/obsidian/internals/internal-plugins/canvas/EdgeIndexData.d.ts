import type { BBox } from './BBox.d.ts';
import type { CanvasViewCanvasEdge } from './CanvasViewCanvasEdge.d.ts';

/**
 * Node in the spatial index (R-tree) for canvas edges.
 *
 * @public
 * @unofficial
 */
export interface EdgeIndexData extends BBox {
  /**
   * The edges of a leaf node, or the child nodes of any other node.
   */
  children: (CanvasViewCanvasEdge | EdgeIndexData)[];

  /**
   * Height of the subtree rooted at this node.
   */
  height: number;

  /**
   * Whether this is a leaf node in the index.
   */
  leaf: boolean;
}
