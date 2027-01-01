import type { BBox } from './BBox.d.ts';
import type { CanvasViewCanvasNode } from './CanvasViewCanvasNode.d.ts';

/**
 * Node in the spatial index (R-tree) for canvas nodes.
 *
 * @public
 * @unofficial
 */
export interface NodeIndexData extends BBox {
  /**
   * The canvas nodes of a leaf node, or the child nodes of any other node.
   */
  children: (CanvasViewCanvasNode | NodeIndexData)[];

  /**
   * Height of the subtree rooted at this node.
   */
  height: number;

  /**
   * Whether this is a leaf node in the index.
   */
  leaf: boolean;
}
