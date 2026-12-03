/**
 * Moves a slide by hand.
 *
 * @public
 * @unofficial
 */
export interface SlideHandle {
  /**
   * Move the slide.
   *
   * @param progress - How far the slide is, from 0 to 1.
   */
  move(progress: number): void;

  /**
   * Let the slide run to its end.
   *
   * @param back - Whether it goes back.
   * @param velocity - The velocity to start with.
   */
  settle(back: boolean, velocity: number): void;
}
