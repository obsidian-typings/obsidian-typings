import type { Command } from 'obsidian';

/**
 * What a contextual button of the mobile toolbar stands for.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarContextualButton {
  /** The command, or `undefined` for a button that opens a menu. */
  command: Command | undefined;

  /** The id of the command, or `code-language` or `callout-type`. */
  id: string;
}
