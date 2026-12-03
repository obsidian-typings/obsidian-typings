import type { SlideHandle } from './SlideHandle.d.ts';
import type { SlideScreens } from './SlideScreens.d.ts';

/**
 * A slide that a touch has stopped.
 *
 * @public
 * @unofficial
 */
export interface CaughtSlide {
  /** Whether the slide was going back. */
  back: boolean;

  /** How far the slide is, from 0 to 1. */
  progress: number;

  /** The screens. */
  screens: SlideScreens;

  /** Moves the slide. */
  slide: SlideHandle;
}
