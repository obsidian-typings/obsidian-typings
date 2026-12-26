import type { NativeColor } from './NativeColor.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativeTabZoomButton } from './NativeTabZoomButton.d.ts';
import type { NativeTabZoomOutline } from './NativeTabZoomOutline.d.ts';

/**
 * The card of a tab, as the native tab animation takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoomCard {
  /** The background color of the tab switcher. */
  background: NativeColor;

  /** The buttons shown on the card. */
  buttons: NativeTabZoomButton[];

  /** The position and the size of the card. */
  card: NativeFrame;

  /** The position and the size of the menu bar, or `null` when it is not shown. */
  menuBar: NativeFrame | null;

  /** Whether the tab switcher opens. */
  opening: boolean;

  /** The outline of the card, or `null` when the tab is not the active one. */
  outline: NativeTabZoomOutline | null;

  /** The corner radius of the card. */
  radius: number;

  /** The height of the view header that the picture of the page covers. */
  top: number;
}
