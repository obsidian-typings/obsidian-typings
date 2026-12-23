import type { SyncPluginInstance } from '../internal-plugins/sync/SyncPluginInstance.d.ts';
import type { InternalPluginSettingTab } from './InternalPluginSettingTab.d.ts';

/**
 * The setting tab of the Sync core plugin.
 *
 * @public
 * @unofficial
 */
export interface SyncSettingTab extends InternalPluginSettingTab<SyncPluginInstance> {
  /** The plugin instance. */
  sync: SyncPluginInstance;

  /** An empty list, which the app does not use. */
  vaults: unknown[];

  /** Show that Sync is still starting. */
  displayInitializing(): void;

  /** Show that an account is needed. */
  displayRequireLogin(): void;

  /**
   * Collect the text that is copied as debug info.
   *
   * @returns The text.
   */
  gatherSyncSystemInfo(): Promise<string>;

  /** Open the dialog that chooses the excluded folders. */
  manageExclusions(): void;
}
