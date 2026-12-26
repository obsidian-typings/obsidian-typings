import type { Side } from 'obsidian';

import type { NativeButtonOption } from './NativeButtonOption.d.ts';
import type { NativeColor } from './NativeColor.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativeIcon } from './NativeIcon.d.ts';

/**
 * A button as the native mobile interface takes it.
 *
 * @public
 * @unofficial
 */
export interface NativeButton extends NativeIcon {
  /** The color of the icon on {@link NativeButton.tint}. */
  color?: NativeColor;

  /** Whether the button is enabled. */
  enabled: boolean;

  /** The position and the size of the button in its group. */
  frame?: NativeFrame;

  /** The id of the button, such as `view-actions:more`. {@link NativeChrome.press} takes it. */
  id: string;

  /** The text shown on the button. */
  label?: string;

  /** Whether the menu is a large one. */
  largeMenu?: boolean;

  /** What opens the menu, such as `tap` or `hold`. */
  menu?: string;

  /** The key the menu of the button is remembered by. */
  menuKey?: string;

  /** A value that changes whenever the content of the menu does. */
  menuVersion?: string;

  /** The id of the button this one is animated from. */
  morphsFrom?: string;

  /** Whether the sidebar that the button toggles is open. */
  open?: boolean;

  /** Whether the button opens a list. */
  opensList?: boolean;

  /** The options the button offers. */
  options?: NativeButtonOption[];

  /** Whether the button is active. */
  selected?: boolean;

  /** The side of the screen that the sidebar the button toggles is on. */
  sidebar?: Side;

  /** The background color of a prominent button. */
  tint?: NativeColor;

  /** The title of the button. */
  title: string;
}
