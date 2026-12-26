import type { WorkspaceMobileDrawer } from 'obsidian';

import type { Motion } from '../motion/Motion.d.ts';
import type { MotionFade } from '../motion/MotionFade.d.ts';
import type { MotionState } from '../motion/MotionState.d.ts';
import type { MotionTarget } from '../motion/MotionTarget.d.ts';

/**
 * Moves a mobile drawer that floats over the note, as on a tablet.
 *
 * @public
 * @unofficial
 */
export interface MobileDrawerFloatingMotion {
  /** The drawer. */
  drawer: WorkspaceMobileDrawer;

  /** Fades the backdrop during a drag, or `null`. */
  fade: MotionFade | null;

  /** The motion, from `0` for closed to `1` for open. */
  motion: Motion;

  /** Close the drawer at once and remove the backdrop. */
  clear(): void;

  /**
   * Move the drawer with the finger.
   *
   * @param progress - How far the drawer is open, from `0` to `1`.
   */
  drag(progress: number): void;

  /**
   * Get the elements that move.
   *
   * @returns The elements.
   */
  getTargets(): MotionTarget[];

  /**
   * Animate the drawer open or closed.
   *
   * @param isOpen - Whether the drawer opens.
   * @param velocity - The velocity to start with.
   * @param startAfterPaint - Whether to start after the next paint.
   * @param onClosed - Called when the drawer has closed.
   */
  settle(isOpen: boolean, velocity: number, startAfterPaint?: boolean, onClosed?: () => void): void;

  /**
   * Stop the drawer where it is.
   *
   * @returns The state it was stopped in.
   */
  stop(): MotionState;

  /**
   * Stop the drawer and take control of its elements.
   *
   * @returns The state it was stopped in.
   */
  take(): MotionState;
}
