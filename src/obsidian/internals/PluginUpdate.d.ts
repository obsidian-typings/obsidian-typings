import type { PluginManifest } from 'obsidian';

/**
 * An available plugin update.
 *
 * @public
 * @unofficial
 */
export interface PluginUpdate {
  /**
   * Manifest of the plugin.
   */
  manifest: PluginManifest;

  /**
   * Repository of the plugin.
   */
  repo: string;

  /**
   * New version of the plugin.
   */
  version: string;
}
