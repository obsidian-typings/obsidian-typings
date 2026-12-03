import type { MotionTarget } from './MotionTarget.d.ts';

/**
 * Two screens, one sliding over the other.
 *
 * @public
 * @unofficial
 */
export interface SlideScreens {
  /** The lower screen. */
  bottomEl: HTMLElement;

  /** Whether a touch can stop the slide and turn it around. */
  catchable?: boolean;

  /** More elements that follow the slide. */
  targets?: MotionTarget[];

  /** The upper screen. */
  topEl: HTMLElement;

  /**
   * Called when the slide starts to run by itself.
   *
   * @param back - Whether it goes back.
   */
  onRelease?(back: boolean): void;

  /**
   * Called when the slide has ended.
   *
   * @param back - Whether it went back.
   */
  onSettle?(back: boolean): void;
}
