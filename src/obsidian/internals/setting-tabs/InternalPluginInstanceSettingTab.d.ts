import type { InternalPluginSettingTab } from './InternalPluginSettingTab.d.ts';
import type { SyncSettingTab } from './SyncSettingTab.d.ts';

/**
 * The setting tab of a core plugin that also holds the plugin instance. Every core plugin tab is one, except the {@link SyncSettingTab}.
 *
 * @typeParam Instance - The type of the plugin instance.
 * @public
 * @unofficial
 */
export interface InternalPluginInstanceSettingTab<Instance> extends InternalPluginSettingTab<Instance> {
  /** The plugin instance. */
  instance: Instance;
}
