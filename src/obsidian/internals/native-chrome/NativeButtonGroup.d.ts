import type { NativeButton } from './NativeButton.d.ts';
import type { NativeColor } from './NativeColor.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';

/**
 * A group of buttons as the native interface of the iOS app takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeButtonGroup {
  /** The buttons. */
  buttons: NativeButton[];

  /** The rectangle outside which the group is not drawn. */
  clip?: NativeFrame;

  /** The color of the icons. */
  color?: NativeColor;

  /** Whether an overlay covers the group. */
  covered?: boolean;

  /** The color of the backdrop over the group. */
  dim?: NativeColor;

  /** The position and the size of the group. */
  frame: NativeFrame;

  /** Whether the group is hidden. */
  hidden: boolean;

  /** The size of the icons. */
  iconSize?: number;

  /** The id of the group, such as `navbar`, `left-sidebar` or `view-actions`. */
  id: string;

  /** Whether the buttons can be pressed. */
  interactive: boolean;

  /** The background shapes the buttons are on. */
  shapes?: NativeFrame[];

  /** Whether a swipe over the group switches between tabs. */
  swipesTabs?: boolean;

  /** The theme of the group, when it differs from the theme of the app. */
  theme?: 'dark' | 'light';

  /** Whether the group is in the title bar of a sidebar. */
  titleBar?: boolean;

  /** Whether the group is in the web view of a sidebar. */
  under?: boolean;
}
