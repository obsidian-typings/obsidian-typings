/**
 * An edge (connection) between two nodes in a canvas file.
 *
 * @public
 * @unofficial
 */
export interface SerializedCanvasEdge {
  /**
   * ID of the source node.
   */
  fromNode: string;

  /**
   * {@link obsidian#Side} of the source node where the edge originates (e.g., 'top', 'bottom', 'left', 'right').
   */
  fromSide: string;

  /**
   * Unique identifier for this edge.
   */
  id: string;

  /**
   * ID of the target node.
   */
  toNode: string;

  /**
   * {@link obsidian#Side} of the target node where the edge terminates (e.g., 'top', 'bottom', 'left', 'right').
   */
  toSide: string;
}
