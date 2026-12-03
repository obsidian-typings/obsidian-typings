import type {
  App,
  Menu
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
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
}
