import type { Command } from 'obsidian';

import type { MobileToolbarContextualKind } from './MobileToolbarContextualKind.d.ts';
import type { MobileToolbarContextualMenu } from './MobileToolbarContextualMenu.d.ts';

/**
 * What a contextual button of the mobile toolbar stands for.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarContextualButton {
  /** The command, or `undefined` for a button that opens a menu. */
  command: Command | undefined;

  /** Where the cursor has to be for the button to be shown. */
  kind: MobileToolbarContextualKind;

  /** The menu the button opens, or `undefined` for a button that runs a command. */
  menuOption: MobileToolbarContextualMenu | undefined;
}
