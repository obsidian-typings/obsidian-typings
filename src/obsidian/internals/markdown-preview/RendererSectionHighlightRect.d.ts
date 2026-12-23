/**
 * A rectangle that highlights a search match in the preview, in pixels.
 *
 * @public
 * @unofficial
 */
export interface RendererSectionHighlightRect {
  /** The height. */
  height: number;

  /** The width. */
  width: number;

  /** The distance from the left edge. */
  x: number;

  /** The distance from the top edge. */
  y: number;
}
