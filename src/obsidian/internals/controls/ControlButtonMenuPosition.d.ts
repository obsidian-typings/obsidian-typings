/**
 * Where a control button menu is shown, in client coordinates.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonMenuPosition {
  /** Whether the menu opens to the left when it fits there. */
  left?: boolean;

  /** Whether the menu may overlap the button. */
  overlap?: boolean;

  /** The width of the button. */
  width?: number;

  /** The horizontal position. */
  x: number;

  /** The vertical position. */
  y: number;
}
