import type { NativeButton } from './NativeButton.d.ts';

/**
 * The bottom bar of the Android app, in a note or in the tab switcher.
 *
 * @public
 * @unofficial
 */
export interface NativeAndroidButtonBar {
  /** The buttons. */
  buttons: NativeButton[];

  /** The floating button that creates a note or a tab. */
  fab: NativeButton;

  /** Whether the bar is hidden. */
  hidden: boolean;
}
