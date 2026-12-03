import type { MotionElementAnimation } from './MotionElementAnimation.d.ts';

/**
 * A running animation of a motion.
 *
 * @public
 * @unofficial
 */
export interface MotionRun {
  /** The animations of the elements. */
  animations: Map<HTMLElement, MotionElementAnimation>;

  /** Cancels a start that waits for the next paint. */
  cancelStart: (() => void) | null;

  /** The duration in milliseconds. */
  duration: number;

  /** The value it starts at. */
  from: number;

  /** When it started. */
  startTime: number;

  /** The timer that ends it when no element is animated. */
  timer: null | number;

  /** The value it goes to. */
  to: number;

  /** The velocity it starts with. */
  velocity: number;

  /**
   * Called when it ends.
   *
   * @param finished - Whether it ran to its end.
   */
  complete?(finished: boolean): void;
}
