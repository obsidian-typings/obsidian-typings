import type {
  App,
  Menu,
  TAbstractFile,
  TFile,
  View,
  WorkspaceLeaf
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { BacklinkPlugin } from './BacklinkPlugin.d.ts';
import type { BacklinkPluginInstanceOptions } from './BacklinkPluginInstanceOptions.d.ts';

/**
 * Plugin instance for backlinks, managing backlink view lifecycle and file event handling.
 *
 * @public
 * @unofficial
 */
export interface BacklinkPluginInstance extends InternalPluginInstance<BacklinkPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * The currently tracked file for backlinks.
   */
  file?: null | TFile;

  /**
   * Configuration options for the backlink plugin.
   */
  options: BacklinkPluginInstanceOptions;

  /**
   * Reference to the backlink plugin registration.
   */
  plugin: BacklinkPlugin;

  /** Whether the backlinks are to be counted again. */
  recountQueued: boolean;

  /**
   * Initialize the backlink view leaf.
   */
  initLeaf(): void;

  /**
   * Called when the plugin is enabled.
   *
   * @param app - The app instance.
   * @param plugin - The backlink plugin registration.
   * @returns A promise that resolves when the plugin is enabled.
   */
  onEnable(app: App, plugin: BacklinkPlugin): Promise<void>;

  /**
   * Handle external settings file changes and reload configuration.
   *
   * @returns A promise that resolves when the settings are reloaded.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Handle a file being opened and update backlink tracking.
   *
   * @param file - The opened file.
   */
  onFileOpen(file: TAbstractFile): void;

  /**
   * Add the item that opens the backlinks for the file of a leaf to the `leaf-menu` event.
   *
   * @param menu - The context menu to extend.
   * @param leaf - The leaf.
   */
  onLeafMenu(menu: Menu, leaf: WorkspaceLeaf): void;

  /** Count the backlinks again after links have been resolved. */
  onResolved(): void;

  /**
   * Called when the user disables the plugin.
   *
   * @param app - The app instance.
   */
  onUserDisable(app: App): void;

  /**
   * Called when the user enables the plugin.
   */
  onUserEnable(): void;

  /**
   * Add the menu item that shows backlinks in the document.
   *
   * @param menu - The menu.
   * @param view - The view.
   */
  onViewportMenu(menu: Menu, view: View): void;

  /**
   * Open the backlinks pane for the currently active file.
   *
   * @param skipSplit - Whether to skip splitting the pane.
   * @returns Whether the operation succeeded, or `undefined`.
   */
  openBacklinksForActiveFile(skipSplit: boolean): boolean | undefined;

  /**
   * Set whether backlinks are shown in the document, and trigger `backlink:in-document-change` if that changes.
   *
   * @param isShown - Whether they are shown.
   */
  setBacklinkInDocument(isShown: boolean): void;

  /**
   * Toggle the inline backlinks display within the document view.
   *
   * @param skip - Whether to skip the toggle action.
   * @returns Whether the operation succeeded, or `undefined`.
   */
  toggleBacklinksInDocument(skip: boolean): boolean | undefined;

  /**
   * Refresh the backlink results for the current file.
   */
  updateBacklinks(): void;
}
