import type {
  Command,
  EditorSuggest,
  FuzzyMatch
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { SlashCommandPlugin } from './SlashCommandPlugin.d.ts';

/**
 * Plugin instance for slash commands, providing inline command suggestions when typing "/".
 *
 * @public
 * @unofficial
 */
export interface SlashCommandPluginInstance extends InternalPluginInstance<SlashCommandPlugin> {
  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: false;

  /**
   * The editor suggest that offers the commands after a `/`; set when the plugin is initialized.
   */
  suggest: EditorSuggest<FuzzyMatch<Command>>;
}
