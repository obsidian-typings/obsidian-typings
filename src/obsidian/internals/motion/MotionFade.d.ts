/**
 * Fades elements while they are dragged, at a limited speed.
 *
 * @public
 * @unofficial
 */
export interface MotionFade {
  /** The elements. */
  els: HTMLElement[];

  /** The opacity of the elements. */
  opacity: number;

  /** When the opacity was last changed, as `performance.now()` returns it. */
  time: number;

  /**
   * Move the opacity towards a value.
   *
   * @param opacity - The opacity.
   */
  set(opacity: number): void;
}
