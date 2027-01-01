import type { CanvasNodeUnknownData } from './CanvasNodeUnknownData.d.ts';

/**
 * A node in a canvas file.
 *
 * @public
 * @unofficial
 */
export interface SerializedCanvasNode extends CanvasNodeUnknownData {
  /**
   * Height of the node in pixels.
   */
  height: number;

  /**
   * Subpath within the file (e.g. heading or block reference).
   */
  subpath?: unknown;

  /**
   * Width of the node in pixels.
   */
  width: number;

  /**
   * X position of the node on the canvas.
   */
  x: number;

  /**
   * Y position of the node on the canvas.
   */
  y: number;
}
