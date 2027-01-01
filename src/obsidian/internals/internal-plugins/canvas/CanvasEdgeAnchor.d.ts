import type { CanvasNode } from './CanvasNode.d.ts';

/**
 * Represents one endpoint of a canvas edge, fixing it to a specific side of a node.
 *
 * @public
 * @unofficial
 */
export interface CanvasEdgeAnchor {
  /**
   * Which end of the edge this link represents ('from' or 'to').
   */
  end: string;

  /**
   * The node this edge endpoint is connected to.
   */
  node: CanvasNode;

  /**
   * The side of the node where this edge connects (e.g., 'top', 'bottom', 'left', 'right').
   */
  side: string;
}
