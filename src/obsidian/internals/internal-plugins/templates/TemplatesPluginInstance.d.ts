import type {
  App,
  Editor,
  TFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { TemplatesOptions } from './TemplatesOptions.d.ts';
import type { TemplatesPlugin } from './TemplatesPlugin.d.ts';

/**
 * Plugin instance for templates, providing template file insertion into notes.
 *
 * @public
 * @unofficial
 */
export interface TemplatesPluginInstance extends InternalPluginInstance<TemplatesPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * The options of the plugin.
   */
  options: TemplatesOptions;

  /**
   * Reference to the templates plugin registration.
   */
  plugin: TemplatesPlugin;

  /**
   * The templates the last "Insert template" command found, sorted by path.
   */
  templateFiles: TFile[];

  /**
   * Inserts the current date at the cursor, in the date format of the options.
   *
   * @param editor - The editor.
   */
  insertCurrentDate(editor: Editor): void;

  /**
   * Inserts the current time at the cursor, in the time format of the options.
   *
   * @param editor - The editor.
   */
  insertCurrentTime(editor: Editor): void;

  /**
   * Inserts a template into the active editor, with its variables filled in. Its properties are merged into the note's when the cursor is at the start of the note's content.
   *
   * @param file - The template.
   */
  insertTemplate(file: TFile): Promise<void>;

  /**
   * Inserts text at the cursor and moves the cursor after it.
   *
   * @param editor - The editor.
   * @param text - The text.
   */
  insertText(editor: Editor, text: string): void;

  /**
   * Loads the options again after the settings file changed outside the app.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Collects the templates of the folder of the options and opens the modal to choose one, or shows a notice when the folder is not set, not found or the vault root.
   */
  onInsertTemplate(): Promise<void>;

  /**
   * Finds a template by its name, its path in the templates folder without `.md`, case-insensitively.
   *
   * @param name - The name.
   * @returns The template, or the message saying why none was found.
   */
  resolveTemplateFile(name: string | undefined): string | TFile;
}
