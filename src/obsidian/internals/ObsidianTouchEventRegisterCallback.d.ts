/**
 * Callbacks for controlling a touch gesture's lifecycle.
 *
 * @public
 * @unofficial
 */
export interface ObsidianTouchEventRegisterCallback {
  /**
   * Cancel the current touch gesture.
   */
  cancel(): void;

  /**
   * Complete the touch gesture.
   *
   * @param x - The final X coordinate.
   * @param y - The final Y coordinate.
   * @param projectedDistance - The distance along the axis of the gesture, with the distance it would cover in the next second at its velocity.
   * @param velocity - The velocity along that axis, in pixels per millisecond.
   */
  finish(x: number, y: number, projectedDistance: number, velocity: number): void;

  /**
   * Update the gesture with the current position during movement.
   *
   * @param x - The current X coordinate.
   * @param y - The current Y coordinate.
   * @param evt - The touch event.
   */
  move(x: number, y: number, evt: TouchEvent): void;
}
