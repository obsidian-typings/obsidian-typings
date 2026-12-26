/**
 * The native indicator of the pull-down gesture.
 *
 * @public
 * @unofficial
 */
export interface NativePullDown {
  /** Hide the indicator. */
  end(): void;

  /**
   * Set the progress of the gesture.
   *
   * @param progress - The progress between `0` and `1`.
   */
  setProgress(progress: number): void;
}
