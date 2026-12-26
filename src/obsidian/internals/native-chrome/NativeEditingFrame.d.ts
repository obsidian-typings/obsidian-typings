/**
 * Where the editing toolbar of the Android app was last shown.
 *
 * @public
 * @unofficial
 */
export interface NativeEditingFrame {
  /** The width of the toolbar. */
  width: number;

  /** The width of the window at that time. */
  windowWidth: number;

  /** The horizontal position of the toolbar. */
  x: number;
}
