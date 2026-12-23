import type {
  SettingDefinitionRender,
  SettingTab
} from 'obsidian';

/**
 * The "Core plugins" setting tab, which lists the core plugins.
 *
 * @public
 * @unofficial
 */
export interface CorePluginsSettingTab extends SettingTab {
  /** The setting definition of each plugin, keyed by the plugin id. */
  pluginDefinitions: Record<string, SettingDefinitionRender>;

  /**
   * Scroll to a plugin in the list.
   *
   * @param id - The id of the plugin.
   */
  revealPlugin(id: string): void;
}
