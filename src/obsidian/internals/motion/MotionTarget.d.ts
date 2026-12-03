/**
 * An element a motion moves.
 *
 * @public
 * @unofficial
 */
export interface MotionTarget {
  /** The element. */
  el: HTMLElement;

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
