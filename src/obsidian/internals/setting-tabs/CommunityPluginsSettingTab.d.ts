import type {
  Menu,
  PluginManifest,
  Setting,
  SettingDefinitionItem,
  SettingDefinitionRender,
  SettingTab
} from 'obsidian';

/**
 * The "Community plugins" setting tab, which lists the installed plugins.
 *
 * @public
 * @unofficial
 */
export interface CommunityPluginsSettingTab extends SettingTab {
  /** The setting definition of each plugin, keyed by the plugin id. Empty in restricted mode. */
  pluginDefinitions: Record<string, SettingDefinitionRender>;

  /**
   * Build the settings shown when community plugins are turned on.
   *
   * @returns The setting definitions.
   */
  buildEnabledSettings(): SettingDefinitionItem[];

  /**
   * Add the actions for a plugin to a menu.
   *
   * @param menu - The menu.
   * @param manifest - The manifest of the plugin.
   */
  buildPluginActionsMenu(menu: Menu, manifest: PluginManifest): void;

  /**
   * Build the settings shown in restricted mode.
   *
   * @returns The setting definitions.
   */
  buildRestrictedModeSettings(): SettingDefinitionItem[];

  /**
   * Render an installed plugin in the list.
   *
   * @param setting - The setting to render it in.
   * @param manifest - The manifest of the plugin.
   */
  renderInstalledPlugin(setting: Setting, manifest: PluginManifest): void;

  /**
   * Scroll to a plugin in the list.
   *
   * @param id - The id of the plugin.
   */
  revealPlugin(id: string): void;
}
