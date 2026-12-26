/**
 * Where the native header buttons are.
 *
 * @public
 * @unofficial
 */
export interface NativeHeaderMetrics {
  /** The width of a button in a group of several. */
  buttonWidth: number;

  /** The height. */
  height: number;

  /** The distance from the left edge. */
  left: number;

  /** The distance from the right edge. */
  right: number;

  /** The distance from the top edge. */
  top: number;

  /** The distance from the top edge of the window of a sidebar. */
  windowTop?: number;
}
