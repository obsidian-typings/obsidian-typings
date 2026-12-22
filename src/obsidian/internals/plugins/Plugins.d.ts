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
import type { PromisedQueue } from '../PromisedQueue.d.ts';
import type { ManagedPlugins } from './ManagedPlugins.d.ts';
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

  /** The queue that runs the downloads of managed plugins one at a time. */
  downloadQueue: PromisedQueue;

  /** Whether the list of enabled plugins could not be read. It is not saved then, so that the file is not overwritten. */
  enabledListUnreadable: boolean;

  /**
   * Set of enabled plugin IDs.
   *
   * @remark The plugin ids aren't guaranteed to be either active (in `app.plugins.plugins`) or installed (in `app.plugins.manifests`).
   */
  enabledPlugins: Set<string>;

  /** The plugins that threw while loading, but are in {@link Plugins.plugins}. */
  failedLoads: Set<string>;

  /** When the last download of managed plugins started, in milliseconds. */
  lastDownloadAt: number;

  /**
   * Timestamp of the last update check.
   */
  lastUpdateCheck: number;

  /**
   * {@link obsidian#Plugin} ID that is currently being enabled.
   */
  loadingPluginId: null | string;

  /** The plugins that are loading, by id. */
  loadingPlugins: Map<string, Promise<null | Plugin>>;

  /** The plugins that a policy installs and enables. */
  managed: ManagedPlugins;

  /** The queue that runs the changes of {@link Plugins.manifests} one at a time. */
  manifestQueue: PromisedQueue;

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
  requestSaveConfig: Debouncer<[], Promise<boolean>>;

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
   * Download the managed plugins that are missing, and enable them.
   *
   * @returns A promise that resolves when it is done.
   */
  downloadManagedPlugins(): Promise<void>;

  /**
   * Enable a plugin while the app starts, and offer to disable it when it takes more than 3 seconds.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns A promise that resolves when it is done.
   */
  enableAtStartup(id: string): Promise<void>;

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
   * Find a symbolic link among the folder of a plugin and its files. Only looks on desktop, while community plugins are off.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @returns A promise that resolves to the path of the link, or to `null`.
   */
  findPluginLink(id: string): Promise<null | string>;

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
   * Check whether community plugins are enabled.
   *
   * @returns Whether community plugins are enabled.
   */
  isEnabled(): boolean;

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
   * @returns A promise that resolves to the loaded plugin instance, to `null` when it is not installed, or to `undefined` when it may not run while community plugins are off.
   */
  loadPlugin(id: string, isUserEnabled?: boolean): Promise<null | Plugin | undefined>;

  /**
   * Run {@link Plugins.loadPlugin} without joining a load in progress.
   *
   * @param id - {@link obsidian#Plugin} ID.
   * @param isUserEnabled - Whether the plugin was enabled by the user.
   * @returns A promise that resolves to the loaded plugin instance, or to `null` when it is not installed.
   */
  loadPluginOnce(id: string, isUserEnabled: boolean): Promise<null | Plugin>;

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
  parseManifest(folder: string, content: ArrayBuffer | null | string): null | PluginManifest;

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
   * Read the manifests of the installed plugins, without setting {@link Plugins.manifests}.
   *
   * @returns A promise that resolves to the manifests.
   */
  readManifests(): Promise<PluginsManifestsRecord>;

  /**
   * Read the manifests again, and enable the enabled managed plugins that are not running.
   *
   * @returns A promise that resolves when it is done.
   */
  reloadPlugins(): Promise<void>;

  /** Download the missing managed plugins again, unless the last download started less than 10 minutes ago. */
  retryDownloads(): void;

  /**
   * Save current plugin configs.
   *
   * @returns A promise that resolves to whether the config was saved. It is not while {@link Plugins.enabledListUnreadable} is `true`.
   */
  saveConfig(): Promise<boolean>;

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
   * Check whether a version of a plugin is on the deprecation list, and so is to be disabled.
   *
   * @param manifest - The manifest of the plugin.
   * @returns Whether it is. A forced plugin never is.
   */
  shouldDisableAsDeprecated(manifest: null | PluginManifest): boolean;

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
