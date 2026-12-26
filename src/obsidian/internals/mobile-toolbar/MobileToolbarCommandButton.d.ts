import type { Command } from 'obsidian';

import type { ControlButton } from '../controls/ControlButton.d.ts';

/**
 * A button of the mobile toolbar and the command it runs.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarCommandButton {
  /** The button. */
  button: ControlButton;

  /** The command. */
  command: Command;
}
