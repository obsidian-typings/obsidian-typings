/**
 * The position and the size of something the native mobile interface draws, in client coordinates or in the coordinates of its group.
 *
 * @public
 * @unofficial
 */
export interface NativeFrame {
  /** The height. */
  height: number;

  /** The width. */
  width: number;

  /** The horizontal position. */
  x: number;

  /** The vertical position. */
  y: number;
}
