/**
 * An element a motion moves.
 *
 * @public
 * @unofficial
 */
export interface MotionTarget {
  /** The element. */
  el: HTMLElement;

  /** The values between the ends of an animation that need a keyframe of their own, because the styles do not change evenly over them. */
  stops?: number[];

  /**
   * Get the styles at rest. Defaults to those of {@link MotionTarget.style}.
   *
   * @param value - The value the motion ended at.
   * @returns The styles.
   */
  rest?(value: number): Record<string, string>;

  /**
   * Get the styles for a value.
   *
   * @param value - The value.
   * @returns The styles.
   */
  style(value: number): Record<string, string>;
}
