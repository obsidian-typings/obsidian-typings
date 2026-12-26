import type { NativeButton } from './NativeButton.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';

/**
 * The part of a native button group that switches between the views of a sidebar.
 *
 * @public
 * @unofficial
 */
export interface NativeViewSwitcher {
  /** The buttons. */
  buttons: NativeButton[];

  /** The position and the size. */
  frame: NativeFrame;

  /** The background shapes the buttons are on. */
  shapes: NativeFrame[];
}
