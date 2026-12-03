import type { CaughtSlide } from './CaughtSlide.d.ts';
import type { Motion } from './Motion.d.ts';
import type { SlideAnimateOptions } from './SlideAnimateOptions.d.ts';
import type { SlideHandle } from './SlideHandle.d.ts';
import type { SlidePlayOptions } from './SlidePlayOptions.d.ts';
import type { SlideScreens } from './SlideScreens.d.ts';
import type { SlideSwapOptions } from './SlideSwapOptions.d.ts';
import type { SlideSwipeOptions } from './SlideSwipeOptions.d.ts';

/**
 * Slides one screen over another, as in the settings on a phone.
 *
 * @public
 * @unofficial
 */
export interface ScreenSlide {
  /** The motion of the slide. */
  motion: Motion;

  /** Restores the stacking of the screens. */
  restoreStack: (() => void) | null;

  /** The screens being slid. */
  screens: null | SlideScreens;

  /** Where the slide goes: 0 for forward, 1 for back. */
  target: number;

  /**
   * Run the slide to its end.
   *
   * @param options - The options.
   */
  animateTo(options: SlideAnimateOptions): void;

  /**
   * Start slides with a swipe.
   *
   * @param el - The element to swipe.
   * @param options - The options.
   */
  attachSwipe(el: HTMLElement, options: SlideSwipeOptions): void;

  /**
   * Stop the running slide.
   *
   * @param targetEl - The touched element.
   * @returns The stopped slide, or `null`.
   */
  catch(targetEl: Element): CaughtSlide | null;

  /**
   * Create a handle for a slide.
   *
   * @param screens - The screens.
   * @returns The handle.
   */
  createSlide(screens: SlideScreens): SlideHandle;

  /** End the slide and detach the screen that is left. */
  end(): void;

  /** Finish the running slide at once. */
  finish(): void;

  /**
   * Block clicks on the screen that is left.
   *
   * @param $event - The mouse event.
   */
  onClick($event: MouseEvent): void;

  /**
   * Play a slide.
   *
   * @param screens - The screens.
   * @param options - The options.
   */
  play(screens: SlideScreens, options: SlidePlayOptions): void;

  /**
   * Turn the running slide around.
   *
   * @returns Whether it was turned around.
   */
  reverse(): boolean;

  /**
   * Swap one screen for another.
   *
   * @param parentEl - The element that holds them.
   * @param options - The options.
   */
  swap(parentEl: HTMLElement, options: SlideSwapOptions): void;

  /**
   * Take control of two screens.
   *
   * @param screens - The screens.
   * @param progress - How far the slide is, from 0 to 1.
   * @returns The handle.
   */
  take(screens: SlideScreens, progress: number): SlideHandle;
}
