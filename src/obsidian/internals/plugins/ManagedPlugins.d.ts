import type { PromisedQueue } from '../PromisedQueue.d.ts';
import type { ManagedPluginCheck } from './ManagedPluginCheck.d.ts';
import type { ManagedPluginEntry } from './ManagedPluginEntry.d.ts';
import type { PluginReleaseFiles } from './PluginReleaseFiles.d.ts';
import type { Plugins } from './Plugins.d.ts';

/**
 * The plugins that a policy installs and enables: checks their files, downloads and repairs them.
 *
 * @public
 * @unofficial
 */
export interface ManagedPlugins {
  /** The hash of the approved files of each plugin that a source holds, or `null` when those files are not usable. */
  bundles: Map<string, null | string>;

  /** The store of the downloaded plugins, or `null` when no policy is loaded. */
  cache: unknown;

  /** The last download error of each plugin. */
  downloadErrors: Map<string, string>;

  /** Why each unavailable plugin is not available. */
  errors: Map<string, string>;

  /** The manager of the community plugins. */
  plugins: Plugins;

  /** The queue that runs {@link ManagedPlugins.reconcile} one at a time. */
  reconciling: PromisedQueue;

  /** The repairs in progress. */
  repairs: Map<string, Promise<void>>;

  /** The stores that approved plugin files are read from. */
  sources: unknown[];

  /** The plugins that are not repaired because their folder or a file in it is a symbolic link, and community plugins are off. */
  waitingForTrust: Set<string>;

  /**
   * Add the forced plugins, and the default ones that were never enabled before, to the enabled plugins.
   *
   * @returns A promise that resolves when they are added.
   */
  applyEnableStates(): Promise<void>;

  /**
   * Download plugins, and check all the plugins again.
   *
   * @param entries - The plugins.
   * @returns A promise that resolves to the ids of the downloaded plugins that are available.
   */
  download(entries: ManagedPluginEntry[]): Promise<string[]>;

  /**
   * Get the installed plugins that are available and have an enable state.
   *
   * @param enable - The enable state.
   * @returns Their ids.
   */
  getAvailableIds(enable: 'default' | 'forced'): string[];

  /**
   * Get why a plugin may not be enabled.
   *
   * @param id - The id of the plugin.
   * @returns `'managed-error'` when a managed plugin is not available, `'not-permitted'` when the policy does not allow its version, or `null` when it may be enabled.
   */
  getEnableBlocker(id: string): 'managed-error' | 'not-permitted' | null;

  /**
   * Get the plugins that are not downloaded yet.
   *
   * @returns The plugins.
   */
  getPendingDownloads(): ManagedPluginEntry[];

  /**
   * Get the plugins enabled by default that were never enabled before.
   *
   * @param ids - The ids to look at. Defaults to the available plugins enabled by default.
   * @returns A promise that resolves to their ids.
   */
  getUnappliedDefaultIds(ids?: string[]): Promise<string[]>;

  /**
   * Check whether a folder holds the given files.
   *
   * @param dir - The folder of the plugin.
   * @param hash - The hash of the files.
   * @returns A promise that resolves to whether it does.
   */
  isInstalledCopyOf(dir: string, hash: string): Promise<boolean>;

  /**
   * Check whether the policy, not the user, installs and updates a plugin.
   *
   * @param id - The id of the plugin.
   * @returns Whether it does.
   */
  isManagedBySource(id: string): boolean;

  /**
   * Read the files of a plugin from the first source that has it.
   *
   * @param id - The id of the plugin.
   * @param hash - The hash the files must have.
   * @returns A promise that resolves to the files, or to `null` when there are none or they changed.
   */
  readSourceCopy(id: string, hash: string): Promise<null | PluginReleaseFiles>;

  /**
   * Check every managed plugin, and repair the installed copies.
   *
   * @returns A promise that resolves when it is done.
   */
  reconcile(): Promise<void>;

  /**
   * Check one managed plugin.
   *
   * @param entry - The plugin.
   * @param isPrivate - Whether it is a private plugin.
   * @returns A promise that resolves to the hash of its approved files and the error, if any.
   */
  reconcileEntry(entry: ManagedPluginEntry, isPrivate: boolean): Promise<ManagedPluginCheck>;

  /**
   * Run {@link ManagedPlugins.reconcile} without waiting in the queue.
   *
   * @returns A promise that resolves when it is done.
   */
  reconcileOnce(): Promise<void>;

  /**
   * Install the approved files of a plugin again when the installed ones differ. Joins a repair in progress.
   *
   * @param id - The id of the plugin.
   * @returns A promise that resolves when it is done.
   */
  repair(id: string): Promise<void>;

  /**
   * Repair every plugin that a source holds.
   *
   * @returns A promise that resolves when it is done.
   */
  repairAll(): Promise<void>;

  /**
   * Run {@link ManagedPlugins.repair} without joining a repair in progress.
   *
   * @param id - The id of the plugin.
   * @returns A promise that resolves when it is done.
   */
  repairOnce(id: string): Promise<void>;

  /**
   * Check whether a plugin runs even while community plugins are off.
   *
   * @param id - The id of the plugin.
   * @returns Whether it does.
   */
  runsInRestrictedMode(id: string): boolean;
}
