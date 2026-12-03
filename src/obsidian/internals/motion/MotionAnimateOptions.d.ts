/**
 * Options for animating a motion.
 *
 * @public
 * @unofficial
 */
export interface MotionAnimateOptions {
  /** Whether to start after the next paint. */
  startAfterPaint?: boolean;

  /** The velocity to start with. */
  velocity?: number;

  /**
   * Called when the animation ends.
   *
   * @param finished - Whether it ran to its end.
   */
  complete?(finished: boolean): void;
}
