/**
 * The position and the size of a canvas node, in canvas units.
 *
 * @public
 * @unofficial
 */
export interface CanvasNodeRect {
  /**
   * Height of the node.
   */
  height: number;

  /**
   * Width of the node.
   */
  width: number;

  /**
   * X coordinate of the node's top-left corner.
   */
  x: number;

  /**
   * Y coordinate of the node's top-left corner.
   */
  y: number;
}
