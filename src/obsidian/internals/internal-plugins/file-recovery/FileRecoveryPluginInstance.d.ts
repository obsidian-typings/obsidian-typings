import type {
  App,
  TAbstractFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { FileRecoveryOptions } from './FileRecoveryOptions.d.ts';
import type { FileRecoveryPlugin } from './FileRecoveryPlugin.d.ts';
import type { FileRecoveryVersion } from './FileRecoveryVersion.d.ts';

/**
 * Plugin instance for file recovery, managing file snapshots for restoration.
 *
 * @public
 * @unofficial
 */
export interface FileRecoveryPluginInstance extends InternalPluginInstance<FileRecoveryPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /** Database holding the snapshots, or `null` when the plugin is disabled or IndexedDB is not available. */
  db: IDBDatabase | null;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /** Options of the plugin. */
  options: FileRecoveryOptions;

  /** Paths of the files that changed before their interval ended and wait for the next {@link FileRecoveryPluginInstance.resave}. */
  pendingFiles: Set<string>;

  /** Reference to the file recovery plugin registration. */
  pluginInstance: FileRecoveryPlugin;

  /** Time of the last snapshot of each file, by path. */
  tsCache: Record<string, number>;

  /**
   * Delete the snapshots older than {@link FileRecoveryOptions.keepDays}.
   *
   * @returns A promise that resolves when they are deleted.
   */
  cleanup(): Promise<void>;

  /** Delete every snapshot. */
  clearData(): void;

  /**
   * Add a snapshot without waiting for the interval to end.
   *
   * @param path - The path of the file.
   * @param data - The content of the file.
   * @returns A promise that resolves when the snapshot is stored.
   */
  forceAdd(path: string, data: string): Promise<void>;

  /**
   * Get the last snapshot of a file.
   *
   * @param path - The path of the file.
   * @returns The snapshot, or `null` when the file has none.
   */
  getLastVersionByPath(path: string): Promise<FileRecoveryVersion | null>;

  /**
   * Read the options again after they changed on disk.
   *
   * @returns A promise that resolves when they are read.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Take a snapshot of a Markdown, canvas or base file when its interval has ended, or queue it otherwise.
   *
   * @param file - The changed file.
   * @returns A promise that resolves when the file is handled.
   */
  onFileChanged(file: null | TAbstractFile): Promise<void>;

  /**
   * Open the file recovery modal.
   *
   * @param path - The path of the file to select.
   */
  openModal(path?: string): void;

  /**
   * Handle every file in {@link FileRecoveryPluginInstance.pendingFiles} again.
   *
   * @returns A promise that resolves when they are handled.
   */
  resave(): Promise<void>;
}
