import type {
  Command,
  FuzzyMatch,
  FuzzySuggestModal,
  Menu
} from 'obsidian';

import type { NativePromptAction } from '../../native-chrome/NativePromptAction.d.ts';
import type { CommandPalettePluginInstance } from './CommandPalettePluginInstance.d.ts';
import type { CommandPaletteState } from './CommandPaletteState.d.ts';

/**
 * Fuzzy suggest modal used by the command palette to search and execute commands.
 *
 * @public
 * @unofficial
 */
export interface CommandPaletteModal extends FuzzySuggestModal<Command> {
  /**
   * Cached list of available commands, or `null` if not yet populated.
   */
  commands: Command[] | null;

  /**
   * Reference to the command palette plugin instance.
   */
  plugin: CommandPalettePluginInstance;

  /**
   * Create the menu of a command, which pins it or opens its hotkeys.
   *
   * @param command - The command.
   * @param onPinToggled - Called after the command is pinned or unpinned.
   * @returns The menu.
   */
  createCommandMenu(command: Command, onPinToggled: () => void): Menu;

  /**
   * Get the menu of a suggestion.
   *
   * @param item - The suggestion.
   * @returns The menu.
   */
  getSuggestionMenu(item: FuzzyMatch<Command>): Menu;

  /**
   * Runs an action of the native results: `togglePin` pins or unpins the command.
   *
   * @param action - The action.
   * @param item - The suggestion of the row it is on, or `null`.
   * @returns Whether the action was handled.
   */
  onNativePromptAction(action: NativePromptAction, item: FuzzyMatch<Command> | null): boolean;

  /**
   * Restore the commands, the query, the scroll position and the selected command.
   *
   * @param state - The state.
   */
  restore(state: CommandPaletteState): void;

  /**
   * Pin or unpin a command, and draw the open palette again.
   *
   * @param commandId - The id of the command.
   */
  togglePinnedInPlace(commandId: string): void;
}
