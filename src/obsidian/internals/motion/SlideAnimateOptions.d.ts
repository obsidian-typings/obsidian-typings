/**
 * Options for running a slide to its end.
 *
 * @public
 * @unofficial
 */
export interface SlideAnimateOptions {
  /** Whether the slide goes back. */
  back: boolean;

  /** Whether to start after the next paint. */
  startAfterPaint?: boolean;

  /** The velocity to start with. */
  velocity: number;
}
