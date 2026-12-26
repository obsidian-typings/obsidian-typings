import type { IconName } from 'obsidian';

import type { ControlButtonOptions } from '../controls/ControlButtonOptions.d.ts';

/**
 * Options for a button of the mobile toolbar that runs a command.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarCommandButtonOptions extends ControlButtonOptions {
  /** The icon. Defaults to the icon of the command. */
  icon?: IconName;

  /** The title. Defaults to the name of the command. */
  name?: string;

  /** Called instead of the command while the inline title has the focus. */
  inTitle?(): void;
}
