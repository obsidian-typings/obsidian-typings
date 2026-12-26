import type { NativeButton } from './NativeButton.d.ts';
import type { NativeColor } from './NativeColor.d.ts';

/**
 * The editing toolbar as the native mobile interface takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeToolbar {
  /** The background color of an active button. */
  activeBackground: NativeColor | null;

  /** The icon color of an active button. */
  activeColor: NativeColor | null;

  /** The distance from the bottom of the window, or `undefined` for the default one. */
  bottom: number | undefined;

  /** Whether the toolbar is hidden. */
  hidden: boolean;

  /** The buttons. */
  items: NativeButton[];

  /** The button that closes the keyboard. */
  keyboard: NativeButton | null;

  /** The highest number of buttons that are spread over the width of the toolbar. */
  spreadCount: number;

  /** The width. */
  width: number;

  /** The horizontal position. */
  x: number;
}
