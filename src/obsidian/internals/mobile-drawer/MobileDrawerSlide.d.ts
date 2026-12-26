import type {
  Workspace,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { Motion } from '../motion/Motion.d.ts';
import type { MotionFade } from '../motion/MotionFade.d.ts';
import type { MotionState } from '../motion/MotionState.d.ts';
import type { MotionTarget } from '../motion/MotionTarget.d.ts';
import type { MobileSidebarWebView } from './MobileSidebarWebView.d.ts';

/**
 * Slides the note aside to uncover a mobile drawer, as on a phone. The workspace has one for both drawers.
 *
 * @public
 * @unofficial
 */
export interface MobileDrawerSlide {
  /** The backdrop over the note. */
  backdropEl: HTMLDivElement;

  /** Fades the content of the drawer during a drag, or `null`. */
  contentFade: MotionFade | null;

  /** The drawer that is open or moving, or `null`. */
  drawer: null | WorkspaceMobileDrawer;

  /** The elements that slide aside. */
  els: HTMLElement[];

  /** Fades the backdrops during a drag, or `null`. */
  fade: MotionFade | null;

  /** The motion, in pixels. */
  motion: Motion;

  /** The backdrop over the navigation bar. */
  navbarBackdropEl: HTMLDivElement;

  /** How far the note slides when the drawer is open, in pixels. It is negative for the right drawer. */
  openX: number;

  /** The web view the drawer is in, or `null` when it is in the main one. */
  sidebarView: MobileSidebarWebView | null;

  /** The workspace. */
  workspace: Workspace;

  /**
   * Move the note with the finger.
   *
   * @param progress - How far the drawer is open, from `0` to `1`.
   */
  drag(progress: number): void;

  /** Let go of the drawer and remove the backdrops. */
  end(): void;

  /**
   * Set how far the note slides.
   *
   * @param drawer - The drawer.
   * @param openX - How far the note slides, in pixels.
   */
  fit(drawer: WorkspaceMobileDrawer, openX: number): void;

  /**
   * Get the elements that move.
   *
   * @param contentEl - The element that holds the content of the drawer.
   * @returns The elements.
   */
  getTargets(contentEl: HTMLElement): MotionTarget[];

  /**
   * Follow a change of the width of the open drawer.
   *
   * @param drawer - The drawer.
   */
  refit(drawer: WorkspaceMobileDrawer): void;

  /** Close the drawer at once. */
  reset(): void;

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
   * Animate the note to its new place after the docked drawer changed sides.
   *
   * @param offset - The distance the note has moved, in pixels.
   */
  slideAcross(offset: number): void;

  /**
   * Stop the note where it is.
   *
   * @returns The state it was stopped in.
   */
  stop(): MotionState;

  /**
   * Take control of a drawer.
   *
   * @param drawer - The drawer.
   * @returns The state the motion was stopped in.
   */
  take(drawer: WorkspaceMobileDrawer): MotionState;
}
