import type { NativeColor } from './NativeColor.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativeTabZoomCard } from './NativeTabZoomCard.d.ts';

/**
 * The rectangles and colors of the page and of its card, as the native tab animation takes them.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomOptions extends NativeTabZoomCard {
  /** The position and the size of the page. */
  page: NativeFrame;

  /** The background color of the page. */
  pageBackground: NativeColor;
}
