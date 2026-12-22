import type {
  App,
  Editor,
  TFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { ZkPrefixerOptions } from './ZkPrefixerOptions.d.ts';
import type { ZkPrefixerPlugin } from './ZkPrefixerPlugin.d.ts';

/**
 * Plugin instance for the Zettelkasten prefixer, prepending unique IDs to new note filenames.
 *
 * @public
 * @unofficial
 */
export interface ZkPrefixerPluginInstance extends InternalPluginInstance<ZkPrefixerPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * The options of the plugin.
   */
  options: ZkPrefixerOptions;

  /**
   * Reference to the Zettelkasten prefixer plugin registration.
   */
  plugin: ZkPrefixerPlugin;

  /**
   * Replaces each selection of an editor with a link to a new unique name, built from the selected text.
   *
   * @param editor - The editor.
   */
  addUniqueLink(editor: Editor): void;

  /**
   * Creates a unique note, from the template when there is one.
   *
   * @returns The note, or `null` when no unique name was found, the folder or the template does not exist, or the note could not be created.
   */
  createUniqueNote(): Promise<null | TFile>;

  /**
   * Gets the format of the prefix.
   *
   * @returns The format of the options, or `YYYYMMDDHHmm`.
   */
  getFormat(): string;

  /**
   * Gets a name for a unique note that no file starts with: the current time in the format, then the suffix. When taken, the time is moved forward until it is free.
   *
   * @param suffix - The text after the time.
   * @returns The name, or `null` when the format does not change with the time.
   */
  getUniquePath(suffix?: string): null | string;

  /**
   * Creates a unique note and opens it to rename it, in a new tab when the event, or the last event of the app, has the modifier key.
   *
   * @param evt - The event that ran the command.
   */
  onCreateNote(evt?: KeyboardEvent | MouseEvent): Promise<void>;

  /**
   * Loads the options again after the settings file changed outside the app.
   */
  onExternalSettingsChange(): Promise<void>;
}
