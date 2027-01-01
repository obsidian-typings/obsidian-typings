import type { Command } from 'obsidian';

import type { ControlButton } from '../controls/ControlButton.d.ts';
import type { MobileToolbarCommandButton } from './MobileToolbarCommandButton.d.ts';
import type { MobileToolbarContextualButton } from './MobileToolbarContextualButton.d.ts';

/**
 * The buttons of the mobile toolbar in the mobile app.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarButtons {
  /** The buttons of the commands the user added, by command id. */
  addedCommands: Map<string, MobileToolbarCommandButton>;

  /** The buttons in the order they are shown, without {@link MobileToolbarButtons.header}. */
  all: ControlButton[];

  /** The button that attaches a file. */
  attach: ControlButton;

  /** The button that toggles the keyboard with the block commands. */
  block: ControlButton;

  /** The buttons that come with the toolbar, by the id they have in the `mobileToolbarButtons` setting. */
  builtins: Map<string, ControlButton>;

  /** The button that opens the list of commands. */
  commands: ControlButton;

  /** The buttons that depend on where the cursor is: in a list, a table, a code block or a callout. */
  contextual: Map<ControlButton, MobileToolbarContextualButton>;

  /** The button that toggles the keyboard with the formatting commands. */
  format: ControlButton;

  /** Whether the user has the contextual buttons turned on. */
  hasContextual: boolean;

  /** The buttons shown while the inline title or the properties have the focus. */
  header: [button: ControlButton, command: Command][];

  /** The undo and redo buttons. */
  history: [button: ControlButton, command: Command, step: 'redo' | 'undo'][];
}
