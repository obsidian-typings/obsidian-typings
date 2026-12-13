import type { MotionAnimateOptions } from './MotionAnimateOptions.d.ts';
import type { MotionRun } from './MotionRun.d.ts';
import type { MotionState } from './MotionState.d.ts';
import type { MotionTarget } from './MotionTarget.d.ts';

/**
 * A value that can be animated, and the elements that follow it.
 *
 * @public
 * @unofficial
 */
export interface Motion {
  /** The value at rest. */
  current: number;

  /** The running animation. */
  run: MotionRun | null;

  /** The elements that follow the value. */
  targets: MotionTarget[];

  /** The value at rest. */
  readonly value: number;

  /**
   * Animate to a value.
   *
   * @param value - The value.
   * @param options - The options.
   */
  animateTo(value: number, options?: MotionAnimateOptions): void;

  /**
   * Start the element animations of a run.
   *
   * @param run - The run.
   * @param easing - The easing.
   */
  begin(run: MotionRun, easing: string): void;

  /**
   * End a run when its element animations have finished.
   *
   * @param run - The run.
   * @param force - Whether to end it without any.
   */
  finishIfDone(run: MotionRun, force?: boolean): void;

  /**
   * Get how long a run has lasted.
   *
   * @param run - The run.
   * @returns The time in milliseconds.
   */
  getElapsed(run: MotionRun): number;

  /**
   * Get the state of a run.
   *
   * @param run - The run.
   * @returns The state.
   */
  getState(run: MotionRun): MotionState;

  /**
   * Check whether an animation is running.
   *
   * @returns Whether it is.
   */
  isMoving(): boolean;

  /**
   * Go to a value and put the elements at rest.
   *
   * @param value - The value.
   */
  jump(value: number): void;

  /**
   * Remove the animation of an element.
   *
   * @param run - The run.
   * @param el - The element.
   * @param keepStyles - Whether to keep the styles it has now.
   */
  removeAnimation(run: MotionRun, el: HTMLElement, keepStyles: boolean): void;

  /**
   * Put the elements at rest.
   *
   * @param value - The value.
   */
  rest(value: number): void;

  /**
   * Go to a value.
   *
   * @param value - The value.
   */
  set(value: number): void;

  /**
   * Set the elements that follow the value.
   *
   * @param targets - The elements.
   */
  setTargets(targets: MotionTarget[]): void;

  /**
   * Animate to a value, or jump to it when nothing is running and it is already there.
   *
   * @param value - The value.
   * @param options - The options.
   */
  settle(value: number, options?: MotionAnimateOptions): void;

  /**
   * Stop the animation.
   *
   * @returns The state it was stopped in.
   */
  stop(): MotionState;
}
