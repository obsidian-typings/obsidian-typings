import type {
  App,
  CachedMetadata,
  Menu,
  TFile,
  WorkspaceLeaf
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { FilePropertiesView } from './FilePropertiesView.d.ts';
import type { PropertiesPlugin } from './PropertiesPlugin.d.ts';

/**
 * Plugin instance for properties, managing frontmatter metadata views.
 *
 * @public
 * @unofficial
 */
export interface PropertiesPluginInstance extends InternalPluginInstance<PropertiesPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: false;

  /**
   * Reference to the properties plugin registration.
   */
  plugin: PropertiesPlugin;

  /**
   * Show the file properties of a file and add an empty property to them.
   *
   * @param file - The file.
   * @returns A promise that resolves when the property is added.
   */
  addProperty(file: null | TFile): Promise<void>;

  /**
   * Show the file properties of a file, reusing an open view that is not pinned to another file.
   *
   * @param file - The file.
   * @returns The view.
   */
  ensurePropertiesView(file: null | TFile): Promise<FilePropertiesView>;

  /** Open the "All properties" view in the sidebar without revealing it. */
  initLeaf(): void;

  /**
   * Update the status bar when the metadata of the active file changes.
   *
   * @param file - The changed file.
   * @param data - The content of the file.
   * @param cache - The new metadata.
   */
  onCacheChanged(file: TFile, data: string, cache: CachedMetadata): void;

  /**
   * Update the status bar for the opened file.
   *
   * @param file - The opened file.
   */
  onFileOpen(file: null | TFile): void;

  /**
   * Add the item that opens the file properties for the file of a leaf to the `leaf-menu` event.
   *
   * @param menu - The context menu to extend.
   * @param leaf - The leaf.
   */
  onLeafMenu(menu: Menu, leaf: WorkspaceLeaf): void;

  /**
   * Add the menu item that reveals a property.
   *
   * @param menu - The menu.
   * @param properties - The properties.
   */
  onPropertyMenu(menu: Menu, properties: string[]): void;

  /**
   * Reveal a property in the "All properties" view.
   *
   * @param property - The property.
   * @returns A promise that resolves when the view is shown.
   */
  revealProperty(property: string): Promise<void>;

  /**
   * Show the number of properties in the status bar, or hide the item when there are none.
   *
   * @param count - The number of properties.
   */
  updateStatusbar(count: number): void;
}
