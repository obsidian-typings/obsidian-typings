/**
 * Options for swapping one screen for another.
 *
 * @public
 * @unofficial
 */
export interface SlideSwapOptions {
  /** Whether the slide goes back. */
  back?: boolean;

  /** Whether a touch can stop the slide and turn it around. */
  catchable?: boolean;

  /** The screen to leave. */
  fromEl?: HTMLElement | null;

  /** The screen to show. */
  toEl: HTMLElement;

  /**
   * Called when the slide has ended.
   *
   * @param back - Whether it went back.
   */
  onSettle?(back: boolean): void;

  /** Render the new screen. */
  render(): void;
}
