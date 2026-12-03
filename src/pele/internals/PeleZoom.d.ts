/**
 * Zooms a diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleZoom {
  /** Stop zooming. */
  destroy(): void;

  /** Update the zoom after a resize. */
  resized(): void;
}
