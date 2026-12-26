/**
 * The safe area insets of the window.
 *
 * @public
 * @unofficial
 */
export interface NativeSafeArea {
  /** The bottom inset. */
  bottom: number;

  /** The left inset. */
  left: number;

  /** The right inset. */
  right: number;

  /** The top inset. */
  top: number;

  /** The top inset of the window itself. */
  windowTop: number;
}
