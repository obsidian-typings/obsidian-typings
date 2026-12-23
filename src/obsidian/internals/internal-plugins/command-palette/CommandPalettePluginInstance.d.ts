import type {
  App,
  Command
} from 'obsidian';

import type { InternalPluginInstanceSettingTab } from '../../setting-tabs/InternalPluginInstanceSettingTab.d.ts';
import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { CommandPaletteModal } from './CommandPaletteModal.d.ts';
import type { CommandPaletteOptions } from './CommandPaletteOptions.d.ts';
import type { CommandPalettePlugin } from './CommandPalettePlugin.d.ts';

/**
 * Plugin instance for the command palette, providing the fuzzy command search modal.
 *
 * @public
 * @unofficial
 */
export interface CommandPalettePluginInstance extends InternalPluginInstance<CommandPalettePlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * The command palette fuzzy suggest modal.
   */
  modal: CommandPaletteModal;

  /**
   * Configuration options for the command palette.
   */
  options: CommandPaletteOptions;

  /**
   * Reference to the command palette plugin registration.
   */
  plugin: CommandPalettePlugin;

  /**
   * List of recently used command IDs.
   */
  recentCommands: string[];

  /** The settings tab of the plugin, or `null` while it is disabled. */
  settingTab: InternalPluginInstanceSettingTab<CommandPalettePluginInstance> | null;

  /**
   * Get the list of available commands for the palette.
   *
   * @returns The available commands.
   */
  getCommands(): Command[];

  /**
   * Check whether a command is pinned.
   *
   * @param commandId - The id of the command.
   * @returns Whether it is.
   */
  isPinned(commandId: string): boolean;

  /**
   * Handle external settings file changes and reload configuration.
   *
   * @returns A promise that resolves when the settings are reloaded.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Called when the command palette is opened.
   *
   * @returns Whether the command palette was successfully opened.
   */
  onOpen(): boolean;

  /**
   * Callback invoked to open the command palette.
   *
   * @returns Whether the callback was successfully executed.
   */
  openCallback(): boolean;

  /**
   * Save the command palette settings.
   *
   * @param plugin - The command palette plugin to save settings for.
   */
  saveSettings(plugin: CommandPalettePlugin): void;

  /**
   * Set the pinned commands, and save the settings.
   *
   * @param commandIds - The ids of the commands, in order.
   */
  setPinned(commandIds: string[]): void;

  /**
   * Pin or unpin a command, and save the settings.
   *
   * @param commandId - The id of the command.
   */
  togglePinned(commandId: string): void;
}
