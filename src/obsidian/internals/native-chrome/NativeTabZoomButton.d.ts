import type { NativeFrame } from './NativeFrame.d.ts';

/**
 * A button on the card of a tab, as the native tab animation takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomButton extends NativeFrame {
  /** The corner radius. */
  radius: number;
}
