import type { NativeButton } from './NativeButton.d.ts';

/**
 * The header of the Android app.
 *
 * @public
 * @unofficial
 */
export interface NativeAndroidHeader {
  /** The actions of the view, followed by the button that toggles the right sidebar. */
  actions: NativeButton[];

  /** The button that toggles the left sidebar. */
  navigation: NativeButton | null;
}
