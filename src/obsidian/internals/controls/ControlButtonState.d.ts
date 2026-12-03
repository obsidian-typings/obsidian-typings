import type { IconName } from 'obsidian';

import type { ControlButtonMenu } from './ControlButtonMenu.d.ts';

/**
 * The state a control button is drawn from.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonState {
  /** Whether the button is active. `undefined` when it has no active state. */
  active?: boolean;

  /** Whether the button is enabled. `undefined` counts as enabled. */
  enabled?: boolean;

  /** Whether the button is hidden. */
  hidden?: boolean;

  /** The icon of the button. */
  icon: IconName;

  /** The menu of the button. */
  menu?: ControlButtonMenu;

  /** A value that changes whenever the content of the menu does. */
  menuVersion?: string;

  /** Whether the button opens a list. */
  opensList?: boolean;

  /** The options the button offers. */
  options?: unknown;

  /** The title of the button. */
  title: string;

  /**
   * Called when the button is clicked.
   *
   * @param $event - The mouse event, when there is one.
   * @returns Any value.
   */
  onClick?($event?: MouseEvent): unknown;

  /**
   * Called when an option is picked.
   *
   * @param option - The picked option.
   */
  onPick?(option: string): void;
}
