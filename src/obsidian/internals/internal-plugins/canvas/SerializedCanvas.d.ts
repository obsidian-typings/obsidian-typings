import type { SerializedCanvasEdge } from './SerializedCanvasEdge.d.ts';
import type { SerializedCanvasNode } from './SerializedCanvasNode.d.ts';

/**
 * The content of a canvas file: all its nodes and edges.
 *
 * @public
 * @unofficial
 */
export interface SerializedCanvas {
  /**
   * Array of serialized edge data for all connections in the canvas.
   */
  edges: SerializedCanvasEdge[];

  /**
   * Array of serialized node data for all nodes in the canvas.
   */
  nodes: SerializedCanvasNode[];
}
