import type { SlideScreens } from './SlideScreens.d.ts';

/**
 * Options for starting a slide with a swipe.
 *
 * @public
 * @unofficial
 */
export interface SlideSwipeOptions {
  /**
   * Get the element whose edge the swipe starts from.
   *
   * @param targetEl - The touched element.
   * @returns The element, or `null` for no swipe.
   */
  getEdgeEl?(targetEl: Element): HTMLElement | null;

  /**
   * Get the screens to slide.
   *
   * @returns The screens, or `null` for no slide.
   */
  getScreens(): null | SlideScreens;
}
