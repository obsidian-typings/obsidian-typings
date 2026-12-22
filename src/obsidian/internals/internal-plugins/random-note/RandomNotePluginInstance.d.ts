import type {
  App,
  TFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { RandomNotePlugin } from './RandomNotePlugin.d.ts';

/**
 * Plugin instance for opening a random note from the vault.
 *
 * @public
 * @unofficial
 */
export interface RandomNotePluginInstance extends InternalPluginInstance<RandomNotePlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * The registration of the plugin; `null` before it is initialized.
   */
  pluginInstance: null | RandomNotePlugin;

  /**
   * Pick a random note.
   *
   * @param folder - The folder to pick from. Defaults to the whole vault.
   * @returns The note, or `null` if there is none.
   */
  getRandomFile(folder?: string): null | TFile;

  /**
   * Opens a random note, in a new tab when the event, or the last event of the app, has the modifier key.
   *
   * @param evt - The event that ran the command.
   */
  onRandomNote(evt?: KeyboardEvent | MouseEvent): Promise<void>;
}
