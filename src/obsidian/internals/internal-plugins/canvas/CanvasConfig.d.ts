import type { Dimensions } from '../../Dimensions.d.ts';

/**
 * Configuration options of a canvas, held at `canvas.config`.
 *
 * @public
 * @unofficial
 */
export interface CanvasConfig {
  /**
   * Default dimensions for newly created file nodes.
   */
  defaultFileNodeDimensions: Dimensions;

  /**
   * Default dimensions for newly created text nodes.
   */
  defaultTextNodeDimensions: Dimensions;

  /**
   * Minimum dimension (width or height) for container/group nodes.
   */
  minContainerDimension: number;

  /**
   * Distance threshold in pixels for snapping objects to each other.
   */
  objectSnapDistance: number;

  /**
   * Multiplier applied to zoom increments.
   */
  zoomMultiplier: number;
}
