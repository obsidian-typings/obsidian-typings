import type { NativeButton } from './NativeButton.d.ts';
import type { NativeColor } from './NativeColor.d.ts';

/**
 * The buttons of an open sheet in the Android app.
 *
 * @public
 * @unofficial
 */
export interface NativeAndroidSheet {
  /** The button that goes back. */
  back: NativeButton;

  /** Whether the back button closes the sheet. */
  backCloses: boolean;

  /** The button that closes the sheet, when there is a back button beside it. */
  close: NativeButton | null;

  /** Whether an overlay covers the sheet. */
  covered: boolean;

  /** The color of the backdrop over the sheet. */
  dim?: NativeColor;

  /** Whether the buttons can be pressed. */
  interactive: boolean;
}
