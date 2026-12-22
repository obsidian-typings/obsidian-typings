/**
 * A running native tab animation.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomRun {
  /** The id of the animation. */
  id: number;

  /**
   * Called at the end of the animation.
   *
   * @param isFinished - Whether the animation ran to its end.
   */
  done(isFinished: boolean): void;
}
