import type { NativeButton } from './NativeButton.d.ts';

/**
 * The editing toolbar of the Android app.
 *
 * @public
 * @unofficial
 */
export interface NativeAndroidEditingToolbar {
  /** The buttons. */
  items: NativeButton[];

  /** The button that closes the keyboard. */
  keyboard: NativeButton | null;

  /** Whether the keyboard is shown. */
  keyboardShown: boolean;

  /** The highest number of buttons that are spread over the width of the toolbar. */
  spreadCount: number;

  /** Whether the toolbar waits for the keyboard: the editor has the focus and the toolbar in the page is hidden. */
  waiting: boolean;

  /** The width. */
  width: number;

  /** The horizontal position. */
  x: number;
}
