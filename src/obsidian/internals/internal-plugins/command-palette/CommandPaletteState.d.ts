import type { Command } from 'obsidian';

/**
 * The state of the command palette, restored when it comes back from the menu of a command.
 *
 * @public
 * @unofficial
 */
export interface CommandPaletteState {
  /** The commands, in the order they were shown. */
  commands: Command[];

  /** The id of the command that was selected. */
  id: string;

  /** The query. */
  query: string;

  /** The scroll position of the results. */
  scrollTop: number;
}
