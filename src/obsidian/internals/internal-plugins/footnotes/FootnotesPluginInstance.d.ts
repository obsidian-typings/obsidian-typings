import type { App } from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { FootnotesPlugin } from './FootnotesPlugin.d.ts';

/**
 * Plugin instance for footnotes, providing the view that lists the footnotes of the current file.
 *
 * @public
 * @unofficial
 */
export interface FootnotesPluginInstance extends InternalPluginInstance<FootnotesPlugin> {
  /**
   * Reference to the app; set when the plugin is initialized.
   */
  app: App;

  /**
   * Whether the plugin is enabled by default.
   */
  defaultOn: false;

  /**
   * Reference to the plugin registration; set when the plugin is initialized.
   */
  plugin: FootnotesPlugin;

  /**
   * Opens the footnotes view in the right sidebar if it is not there, without revealing it.
   */
  initLeaf(): void;
}
