import type { SettingTab } from 'obsidian';

import type { InternalPlugin } from '../internal-plugins/InternalPlugin.d.ts';

/**
 * The setting tab of a core plugin.
 *
 * @typeParam Instance - The type of the plugin instance.
 * @public
 * @unofficial
 */
export interface InternalPluginSettingTab<Instance = unknown> extends SettingTab {
  /** The core plugin that the tab belongs to. */
  plugin: InternalPlugin<Instance>;
}
