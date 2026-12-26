import type { Side } from 'obsidian';

import type { NativeButton } from './NativeButton.d.ts';

/**
 * The bars of an open sidebar in the Android app.
 *
 * @public
 * @unofficial
 */
export interface NativeAndroidSidebarBar {
  /** The button at the end of the bottom bar. */
  end: NativeButton | null;

  /** The button that opens the menu of the view. */
  more: NativeButton | null;

  /** The side of the sidebar. */
  side: Side;

  /** The button that switches between vaults. */
  title: NativeButton | null;

  /** The button that switches between the views of the sidebar. */
  views: NativeButton | null;

  /** The width of the sidebar. */
  width: number;
}
