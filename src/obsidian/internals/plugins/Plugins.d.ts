import type {
  App,
  Debouncer,
  EventRef,
  Events,
  Plugin,
  PluginManifest
} from 'obsidian';

import type { getPluginsConstructor } from '../../implementations/constructors/internals/getPluginsConstructor.d.ts';
import type { PluginUpdateManifest } from '../PluginUpdateManifest.d.ts';
import type { PluginReleaseFiles } from './PluginReleaseFiles.d.ts';
import type { PluginsManifestsRecord } from './PluginsManifestsRecord.d.ts';
import type { PluginsPluginsRecord } from './PluginsPluginsRecord.d.ts';

/**
 * Manager for community plugins, handling installation, enabling, and lifecycle.
 *
 * @public
 * @unofficial
 */
export interface Plugins extends Events {
  /**
   * Reference to the {@link obsidian#App}.
   */
  app: App;

  /**
   * Whether automatic update checking is enabled.
   */
  autoCheckForUpdates: boolean;

  /**
   * Debounced callback that fires a `changed` event when the plugin set changes.
   */
  didChange: Debouncer<[], void>;

  /**
   * Set of enabled plugin IDs.
   *
   * @remark The plugin ids aren't guaranteed to be either active (in `app.plugins.plugins`) or installed (in `app.plugins.manifests`).
   */
  enabledPlugins: Set<string>;

  /**
   * Timestamp of the last update check.
   */
  lastUpdateCheck: number;

  /**
   * {@link obsidian#Plugin} ID that is currently being enabled.
   */
  loadingPluginId: null | string;

  /**
   * Manifests of all the plugins that are installed.
   */
  manifests: PluginsManifestsRecord;

  /**
   * Mapping of plugin ID to active plugin instance.
   *
   * @remark Prefer usage of getPlugin to access a plugin.
   */
  plugins: PluginsPluginsRecord;

  /**
   * Debounced function to save the plugin configuration.
   */
  requestSaveConfig: Debouncer<[], Promise<void>>;

  /**
   * Mapping of plugin ID to available updates.
   */
  updates: Map<string, PluginUpdateManifest>;

  /**
   * Check online list for deprecated plugins to automatically disable.
   *
   * @returns A promise that resolves when the deprecation check is complete.
   * To get the constructor instance, use {@link getPluginsConstructor} from `obsidian-typings/implementations`.
   */
  checkForDeprecations(): Promise<void>;

  /**
   * Check for plugin updates.
   *
   * @returns A promise that resolves when the update check is complete.
   */
  checkForUpdates(showNotice?: boolean): Promise<void>;

  /**
   * Clears the set of enabled plugins and persists the change.
   *
   * @returns A promise that resolves when the change has been saved.
   */
  clearEnabledPlugins(): Promise<void>;

  /**
   * Constructor.
   *
   * To get the constructor instance, use {@link getPluginsConstructor} from `obsidian-typings/implementations`.
   *
   * @param app - The app.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App): this;

  /**
   * Unload a plugin by ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param isUserDisabled - Whether the plugin was disabled by the user.
   * @returns A promise that resolves when the plugin is disabled.
   */
  disablePlugin(id: string, isUserDisabled?: boolean): Promise<void>;

  /**
   * Unload a plugin by ID and save config for persistence.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns A promise that resolves when the plugin is disabled and the config is saved.
   */
  disablePluginAndSave(id: string): Promise<void>;

  /**
   * Enable a plugin by ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param isUserEnabled - Whether the plugin was enabled by the user.
   * @returns A promise that resolves to `true` if the plugin was loaded, or `false` if it was refused (unknown, deprecated or desktop-only plugin) or threw while loading.
   */
  enablePlugin(id: string, isUserEnabled?: boolean): Promise<boolean>;

  /**
   * Enable a plugin by ID and save config for persistence.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns A promise that resolves to `true` if the plugin was enabled and the config saved, or `false` if {@link Plugins.enablePlugin} refused it, in which case nothing is saved.
   */
  enablePluginAndSave(id: string): Promise<boolean>;

  /**
   * Get a plugin by ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns The plugin instance or `null` if not found.
   */
  getPlugin(id: string): null | Plugin;

  /**
   * Get the folder where plugins are stored.
   *
   * @returns Path to the plugins folder.
   */
  getPluginFolder(): string;

  /**
   * Get the loaded manifest of an installed plugin.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns The manifest, or `null` when no plugin with that ID is installed.
   */
  getPluginManifest(id: string): null | PluginManifest;

  /**
   * Load plugin manifests and enable plugins from config.
   *
   * @returns A promise that resolves when initialization is complete.
   */
  initialize(): Promise<void>;

  /**
   * Install a plugin from a given URL.
   *
   * @param repo - Repository identifier.
   * @param version - Version to install.
   * @param manifest - {@link obsidian#Plugin} manifest data.
   * @returns A promise that resolves to `true` once the plugin files are written and its manifest is reloaded, or `false` when the install was refused or failed: an invalid plugin ID, a version that is not permitted (requested or downloaded), a downloaded manifest whose ID does not match, or a download or write error. Each `false` case is reported to the user in a notice.
   */
  installPlugin(repo: string, version: string, manifest: PluginManifest): Promise<boolean>;

  /**
   * Check whether a plugin is deprecated.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns Whether the plugin is deprecated.
   */
  isDeprecated(id: string): boolean;

  /**
   * Check whether community plugins are enabled.
   *
   * @returns Whether community plugins are enabled.
   */
  isEnabled(): boolean;

  /**
   * Check whether a plugin is installed: its manifest is loaded, or the given folder holds a manifest with its ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param dir - The plugin folder to check when no manifest is loaded for the ID.
   * @returns A promise that resolves to whether the plugin is installed.
   */
  isInstalled(id: string, dir: string): Promise<boolean>;

  /**
   * Load a specific plugin's manifest by its folder path.
   *
   * @param path - Folder path containing the manifest.
   * @returns A promise that resolves when the manifest is loaded.
   */
  loadManifest(path: string): Promise<void>;

  /**
   * Load all plugin manifests from plugin folder.
   *
   * @returns A promise that resolves when all manifests are loaded.
   */
  loadManifests(): Promise<void>;

  /**
   * Load a plugin by its ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param isUserEnabled - Whether the plugin was enabled by the user.
   * @returns The loaded plugin instance.
   */
  loadPlugin(id: string, isUserEnabled?: boolean): Promise<Plugin>;

  /**
   * Called when the set of loaded community plugins changes: a plugin was enabled, disabled, installed or uninstalled.
   *
   * Fired through the debounced {@link Plugins.didChange}, so several changes in one tick fire it once.
   *
   * @param name - The event name.
   * @param callback - The callback to invoke.
   * @param ctx - The `this` context for the callback.
   * @returns The event reference.
   */
  on(name: 'changed', callback: () => unknown, ctx?: unknown): EventRef;

  /**
   * Handle raw file system change events for plugin config files.
   *
   * @param e - The raw file system change event.
   */
  onRaw(e: unknown): void;

  /**
   * Parse the manifest of a plugin.
   *
   * @param folder - The folder of the plugin.
   * @param content - The content of the manifest file.
   * @returns The manifest, or `null`.
   */
  parseManifest(folder: string, content: null | string): null | PluginManifest;

  /**
   * Read and validate the `manifest.json` in a plugin folder, without loading it.
   *
   * Sets the manifest's `dir` to the folder, and clears an `author` that is empty or `Obsidian`.
   *
   * @param dir - The plugin folder path.
   * @returns A promise that resolves to the manifest, or `null` when it is missing, unreadable or invalid.
   */
  readManifest(dir: string): Promise<null | PluginManifest>;

  /**
   * Save current plugin configs.
   *
   * @returns A promise that resolves when the config is saved.
   */
  saveConfig(): Promise<void>;

  /**
   * Set whether automatic update checking is enabled.
   */
  setAutomaticUpdateCheck(enabled: boolean): void;

  /**
   * Toggle whether community plugins are enabled.
   *
   * @param enabled - Whether to enable community plugins.
   * @returns A promise that resolves when the setting is applied.
   */
  setEnable(enabled: boolean): Promise<void>;

  /**
   * Uninstall a plugin by ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns A promise that resolves when the plugin is uninstalled.
   */
  uninstallPlugin(id: string): Promise<void>;

  /**
   * Unload a plugin by ID.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param isUserDisabled - Whether the plugin was disabled by the user.
   * @returns A promise that resolves when the plugin is unloaded.
   */
  unloadPlugin(id: string, isUserDisabled?: boolean): Promise<void>;

  /**
   * Write a plugin's release files into its folder under {@link Plugins.getPluginFolder}, creating the folders as needed and removing a stale `styles.css` when the release has none.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param files - The downloaded release files.
   * @returns A promise that resolves to the plugin's folder path.
   */
  writePluginFiles(id: string, files: PluginReleaseFiles): Promise<string>;
}
