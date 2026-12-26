import type {
  App,
  WorkspaceLeaf
} from 'obsidian';

import type { Motion } from '../motion/Motion.d.ts';
import type { MobileTabSwipeState } from './MobileTabSwipeState.d.ts';

/**
 * Switches between tabs with a swipe over the navigation bar on a phone.
 *
 * @public
 * @unofficial
 */
export interface MobileTabSwipe {
  /** Reference to the app. */
  app: App;

  /** The motion of the tabs, in widths of a tab. */
  motion: Motion;

  /** The state of the running swipe, or `null`. */
  state: MobileTabSwipeState | null;

  /**
   * Begin a swipe.
   *
   * @returns Whether one can begin.
   */
  begin(): boolean;

  /** Give up the swipe, and let the tabs settle where they were going. */
  cancel(): void;

  /**
   * Check whether the tab the swipe began on is still the shown one.
   *
   * @param state - The state of the swipe.
   * @returns Whether it is.
   */
  isShowingStart(state: MobileTabSwipeState): boolean;

  /**
   * Check whether the tabs are dragged to a side that has no tab.
   *
   * @param state - The state of the swipe.
   * @param value - The value of the motion.
   * @returns Whether they are.
   */
  isStretched(state: MobileTabSwipeState, value: number): boolean;

  /** End the swipe at once, and select the tab it was going to. */
  land(): void;

  /**
   * Move the tabs with the finger.
   *
   * @param offset - The distance from the start of the swipe, in pixels.
   */
  move(offset: number): void;

  /**
   * Let the tabs settle when the finger is lifted.
   *
   * @param offset - The distance from the start of the swipe, in pixels.
   * @param velocity - The velocity, in pixels per millisecond.
   */
  release(offset: number, velocity: number): void;

  /**
   * Animate the tabs to a value and end the swipe there.
   *
   * @param target - The value to settle at.
   * @param velocity - The velocity of the motion.
   */
  settle(target: number, velocity: number): void;

  /**
   * Get the tab on a side.
   *
   * @param state - The state of the swipe.
   * @param direction - A positive number for the left, a negative one for the right.
   * @returns The tab, or `null`.
   */
  tabAt(state: MobileTabSwipeState, direction: number): null | WorkspaceLeaf;
}
