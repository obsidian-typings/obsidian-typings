import type { NativeColor } from './NativeColor.d.ts';

/**
 * The outline of the card of the active tab, as the native tab animation takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomOutline {
  /** The color. */
  color: NativeColor;

  /** The width. */
  width: number;
}
