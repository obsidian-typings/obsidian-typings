/**
 * A page cover that the native side has not confirmed yet.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomCover {
  /** The id of the animation. */
  id: number;

  /** The timer that gives up on the cover. */
  timer: number;

  /**
   * Settle the cover.
   *
   * @param result - The id of the animation, or `null` when the page was not covered.
   */
  resolve(result: null | number): void;
}
