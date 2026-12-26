import type { NativeColor } from './NativeColor.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';

/**
 * An overlay that covers a part of the page, such as a modal or a menu.
 *
 * @public
 * @unofficial
 */
export interface NativeOverlay {
  /** The color of its backdrop. */
  dim: NativeColor | null;

  /** The rectangles it covers. */
  rects: NativeFrame[];
}
