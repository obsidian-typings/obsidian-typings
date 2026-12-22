import type {
  App,
  Menu,
  TAbstractFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { SlidesPlugin } from './SlidesPlugin.d.ts';

/**
 * Plugin instance for slides, providing presentation mode for Markdown files.
 *
 * @public
 * @unofficial
 */
export interface SlidesPluginInstance extends InternalPluginInstance<SlidesPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Handles the `file-menu` event of the workspace: adds the item that starts a presentation of a note, except to the menu of a link.
   *
   * @param menu - The menu.
   * @param file - The file of the menu.
   * @param source - Where the menu was opened.
   */
  onFileMenu(menu: Menu, file: TAbstractFile, source: string): void;
}
