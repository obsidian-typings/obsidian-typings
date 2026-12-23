import type {
  App,
  Debouncer,
  EventRef,
  Events,
  Menu,
  TAbstractFile,
  Vault
} from 'obsidian';

import type { ControlButton } from '../../controls/ControlButton.d.ts';
import type { SyncSettingTab } from '../../setting-tabs/SyncSettingTab.d.ts';
import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { SyncBackoff } from './SyncBackoff.d.ts';
import type { SyncEncryptionProvider } from './SyncEncryptionProvider.d.ts';
import type { SyncFileRetry } from './SyncFileRetry.d.ts';
import type { SyncFilter } from './SyncFilter/SyncFilter.d.ts';
import type { SyncHistory } from './SyncHistory.d.ts';
import type { SyncLocalFile } from './SyncLocalFile.d.ts';
import type { SyncLogEntry } from './SyncLogEntry.d.ts';
import type { SyncPlugin } from './SyncPlugin.d.ts';
import type { SyncPushedFile } from './SyncPushedFile.d.ts';
import type { SyncRemoteVault } from './SyncRemoteVault.d.ts';
import type { SyncServer } from './SyncServer.d.ts';
import type { SyncServerFile } from './SyncServerFile.d.ts';
import type { SyncStatus } from './SyncStatus.d.ts';
import type { SyncUsage } from './SyncUsage.d.ts';

/**
 * Plugin instance for Obsidian Sync, managing cloud synchronization of vault data.
 *
 * @public
 * @unofficial
 */
export interface SyncPluginInstance extends InternalPluginInstance<SyncPlugin>, Events {
  /**
   * Reference to the app.
   */
  app: App;

  /** The delay between attempts to connect to the server. */
  backoff: SyncBackoff;

  /** What to do with a note changed on both sides: `merge` the changes, or keep the local one as a `conflict` copy. */
  conflictAction: 'conflict' | 'merge';

  /** Whether the saved sync data is loaded. */
  dataLoaded: boolean;

  /** The database that holds the sync data, `null` before it is opened. */
  db: IDBDatabase | null;

  /** Whether the plugin is enabled by default. */
  defaultOn: true;

  /** The name of this device; empty when {@link SyncPluginInstance.getDefaultDeviceName} applies. */
  deviceName: string;

  /** Whether the sync data has changes to save. */
  dirty: boolean;

  /** The encryption of the remote vault, `null` until the first connection. */
  encryptionProvider: null | SyncEncryptionProvider;

  /** The encryption version of the remote vault, `-1` when none is connected. */
  encryptionVersion: number;

  /** Whether the last sync failed. */
  error: boolean;

  /** The files that failed to sync, keyed by vault path. */
  fileRetry: Record<string, SyncFileRetry>;

  /** The selective-sync filter. */
  filter: SyncFilter;

  /** The pending call of {@link SyncPluginInstance.asyncGetServer}, shared by concurrent callers. */
  gettingServer?: null | Promise<null | SyncServer>;

  /** The host of the Sync server, `null` when no remote vault is connected. */
  host: null | string;

  /** Whether the initial sync is still to finish. */
  initial: boolean;

  /** Whether the plugin has finished its startup after the layout loaded. */
  initialized: boolean;

  /** The encryption key of the remote vault, `null` when none is connected. */
  key: ArrayBuffer | null;

  /** The local file records, keyed by vault path. */
  localFiles: Record<string, SyncLocalFile>;

  /** The server changes still to apply. */
  newServerFiles: SyncServerFile[];

  /** Whether Sync is paused. */
  pause: boolean;

  /**
   * Reference to the sync plugin registration.
   */
  plugin: SyncPlugin;

  /** Whether a mobile device is kept awake while syncing. */
  preventSleep: boolean;

  /** Whether the server has reported that it is ready since the connection was made. */
  ready: boolean;

  /** Debounced {@link SyncPluginInstance.saveData}. */
  requestSaveData: Debouncer<[], Promise<void>>;

  /** Debounced update of the status icon. */
  requestStatusBarUpdate: Debouncer<[], void>;

  /** The salt of the encryption key, `null` when no remote vault is connected. */
  salt: null | string;

  /** The paths in the configuration folder still to scan. */
  scanSpecialFileQueue: string[];

  /** Whether the next sync scans the whole configuration folder. */
  scanSpecialFiles: boolean;

  /** The connection to the server, `null` when there is none. */
  server: null | SyncServer;

  /** The file records the server pushed, keyed by vault path. */
  serverFiles: Record<string, SyncServerFile>;

  /** The settings tab of the plugin. */
  settingTab: SyncSettingTab;

  /** The reason each skipped file was last skipped, keyed by vault path, so the same reason is logged once. */
  skippedFiles: Record<string, string>;

  /** The status button in the mobile sidebar. */
  statusButton: ControlButton | null;

  /** The Sync status icon, in the status bar on desktop or the header on mobile; `null` before it is created. */
  statusIconEl: HTMLElement | null;

  /** Whether a sync is running. */
  syncing: boolean;

  /** The vault path being synced, empty or `null` when there is none. */
  syncingPath: null | string;

  /** The activity log, oldest first. */
  syncLog: SyncLogEntry[];

  /** The status text shown in the status icon's tooltip, such as `Connecting to server`. */
  syncStatus: string;

  /** The interval that requests a sync every 30 seconds, `0` when the plugin is disabled. */
  timer: number;

  /** Unregisters the status button. */
  unregisterStatusButton: (() => void) | null;

  /** The id of the current user, `-1` when it is not known. */
  userId: number;

  /** The vault. */
  vault: Vault;

  /** The id of the connected remote vault, `null` when none is connected. */
  vaultId: null | string;

  /** The name of the connected remote vault, `null` when none is connected. */
  vaultName: null | string;

  /** The last server version this device knows. */
  version: number;

  /**
   * Run one step of the sync: apply one server change, or push one local change.
   *
   * @returns Whether there is more to do.
   */
  _sync(): Promise<boolean>;

  /** Update the status icon and its tooltip. */
  _updateStatusBar(): void;

  /**
   * Add the items of the status menu.
   *
   * @param menu - The menu.
   * @returns The menu.
   */
  addStatusIconMenuItems(menu: Menu): Menu;

  /**
   * Connect to the server when there is no connection.
   *
   * @returns The connection, `null` when it cannot be made.
   */
  asyncGetServer(): Promise<null | SyncServer>;

  /**
   * {@link SyncPluginInstance.onFileAdd} bound to the instance, registered for the vault `create` and `modify` events.
   *
   * @param file - The created or modified file.
   */
  boundOnFileAdd(file: TAbstractFile): void;

  /**
   * {@link SyncPluginInstance.onFileRemove} bound to the instance, registered for the vault `delete` event.
   *
   * @param file - The deleted file.
   */
  boundOnFileRemove(file: TAbstractFile): void;

  /**
   * {@link SyncPluginInstance.onFileRename} bound to the instance, registered for the vault `rename` event.
   *
   * @param file - The renamed file.
   * @param oldPath - The path before the rename.
   */
  boundOnFileRename(file: TAbstractFile, oldPath: string): void;

  /**
   * {@link SyncPluginInstance.onRaw} bound to the instance, registered for the vault `raw` event.
   *
   * @param path - The changed path.
   */
  boundOnRaw(path: string): void;

  /**
   * Check whether enough time has passed since the last push of a file: 10, 20 or 30 seconds by its size.
   *
   * @param now - The current time, in milliseconds since the epoch.
   * @param file - The local file record.
   * @returns Whether the file can be pushed.
   */
  canSyncLocalFile(now: number, file: SyncLocalFile): boolean;

  /**
   * Check whether no failed sync still blocks a path.
   *
   * @param now - The current time, in milliseconds since the epoch.
   * @param path - The vault path.
   * @returns Whether the path can be synced.
   */
  canSyncPath(now: number, path: string): boolean;

  /**
   * Apply a selective-sync filter change and queue the files it newly allows.
   *
   * @param change - The callback that changes the filter.
   */
  changeFilter(change: (filter: SyncFilter) => void): void;

  /** Reset the sync state and the filter, and close the connection. */
  clear(): void;

  /**
   * Open the dialog that connects to a remote vault.
   *
   * @param vault - The remote vault.
   * @returns A promise that resolves when the dialog has tried to connect.
   */
  connectToVault(vault: SyncRemoteVault): Promise<void>;

  /**
   * Log a failed sync and delay the next attempt for {@link SyncPluginInstance.syncingPath}.
   *
   * @param message - The error message.
   */
  failedSync(message: string): void;

  /** Mark the sync data as changed and request to save it. */
  forceSaveData(): void;

  /**
   * Download a version of a file.
   *
   * @param uid - The server version.
   * @returns The contents, `null` when the version is a deletion.
   */
  getContentForVersion(uid: number): Promise<ArrayBuffer | null>;

  /**
   * Describe the Sync setup for a support request.
   *
   * @returns The lines of the description.
   */
  getDebugInfo(): string[];

  /**
   * Get the device name used when none is set.
   *
   * @returns The name the system reports, or `Unknown`.
   */
  getDefaultDeviceName(): string;

  /**
   * Set the hash of a local file record from the metadata cache, when the cache matches the file.
   *
   * @param file - The local file record.
   */
  getHashFromMetadataCache(file: SyncLocalFile): void;

  /**
   * Get a page of the history of a file.
   *
   * @param path - The vault path.
   * @param lastUid - The version to continue after, `null` for the first page.
   * @returns The page.
   */
  getHistory(path: string, lastUid: null | number): Promise<SyncHistory>;

  /**
   * Get the WebSocket URL of the server.
   *
   * @returns The URL.
   */
  getHost(): string;

  /**
   * Get whether Sync is paused.
   *
   * @returns Whether it is.
   */
  getPause(): boolean;

  /**
   * Get the id of the connected remote vault.
   *
   * @returns The vault id, `null` when none is connected.
   */
  getRemoteVaultId(): null | string;

  /**
   * Get the name of the connected remote vault.
   *
   * @returns The vault name, `null` when none is connected.
   */
  getRemoteVaultName(): null | string;

  /**
   * Get the connection to the server, connecting when there is none.
   *
   * @returns The connection, `null` when it cannot be made.
   */
  getServer(): Promise<null | SyncServer>;

  /**
   * Get the current sync state.
   *
   * @returns The sync state.
   */
  getStatus(): SyncStatus;

  /**
   * Get the names of the users of the remote vault.
   *
   * @returns The names, keyed by user id.
   */
  getUsernames(): Promise<Record<string, string>>;

  /**
   * Load the sync data and scan the vault. Pauses Sync when the vault is empty.
   *
   * @returns A promise that resolves when the data is loaded.
   */
  loadData(): Promise<void>;

  /**
   * Add an entry to the activity log.
   *
   * @param message - The message.
   * @param path - The vault path the entry is about.
   * @param isError - Whether the entry is an error.
   */
  log(message: string, path?: null | string, isError?: boolean): void;

  /**
   * Add an entry about a conflict merge to the activity log.
   *
   * @param message - The message.
   * @param path - The vault path the entry is about.
   * @param isError - Whether the entry is an error.
   */
  logMerge(message: string, path?: null | string, isError?: boolean): void;

  /**
   * Add an entry about a skipped file to the activity log, unless the file was last skipped for the same reason.
   *
   * @param message - The reason.
   * @param path - The vault path.
   */
  logSkip(message: string, path: string): void;

  /**
   * Add an entry to the activity log and trigger `new-log`. A repeated `Fully synced` is dropped.
   *
   * @param message - The message.
   * @param type - The kind of entry.
   * @param path - The vault path the entry is about.
   * @param isError - Whether the entry is an error.
   */
  logTags(message: string, type: SyncLogEntry['type'], path?: null | string, isError?: boolean): void;

  /**
   * Listen for a new activity log entry or for a change of the sync status.
   *
   * @param name - The name of the event.
   * @param callback - The callback to call when the event is triggered.
   * @param ctx - The context passed as `this` to the `callback`.
   * @returns A reference to the event listener.
   */
  on(name: 'new-log' | 'status-change', callback: () => unknown, ctx?: unknown): EventRef;

  /**
   * Create or update the local file record of a file or folder, and request a sync.
   *
   * @param file - The file or folder.
   */
  onFileAdd(file: TAbstractFile): void;

  /**
   * Add the version history item to the menu of a file.
   *
   * @param menu - The menu.
   * @param file - The file.
   * @param source - Where the menu was opened.
   */
  onFileMenu(menu: Menu, file: TAbstractFile, source: string): void;

  /**
   * Drop the local file record of a deleted file or folder, and request a sync.
   *
   * @param file - The deleted file or folder.
   */
  onFileRemove(file: TAbstractFile): void;

  /**
   * Move the local file record to the new path, keep the oldest path not yet pushed in
   * {@link SyncLocalFile.previouspath}, mark it as changed, and request a sync.
   *
   * @param file - The renamed file or folder.
   * @param oldPath - The path before the rename.
   */
  onFileRename(file: TAbstractFile, oldPath: string): void;

  /**
   * Queue a change the server announces, or record it when it is the echo of the last push.
   *
   * @param file - The change.
   */
  onPushedFile(file: SyncPushedFile): void;

  /**
   * Queue a changed path of the configuration folder for a scan, and request a sync.
   *
   * @param path - The changed path.
   */
  onRaw(path: string): void;

  /** Open the dialog that lists the remote vaults. */
  openChooseRemoteVaultModal(): void;

  /** Open the settings tab of the plugin. */
  openSettings(): void;

  /**
   * Open the menu of the status icon.
   *
   * @param $event - The mouse event.
   */
  openStatusIconMenu($event: MouseEvent): void;

  /**
   * Keep Sync enabled in the contents of `core-plugins.json`.
   *
   * @param data - The file contents.
   * @returns The contents with Sync enabled, or the same buffer when it already is.
   */
  patchCorePluginsFile(data: ArrayBuffer): ArrayBuffer;

  /**
   * Send the `purge` request for the remote vault.
   *
   * @returns A promise that resolves when the server has answered.
   */
  purge(): Promise<void>;

  /** Register the vault event handlers. */
  registerEvents(): void;

  /**
   * Sync until there is nothing more to do. Does nothing when a sync is running.
   *
   * @returns A promise that resolves when the sync ends.
   */
  requestSync(): Promise<void>;

  /**
   * Restore a version of a file.
   *
   * @param uid - The server version.
   * @param path - The vault path to write the version to as text. When it is empty or omitted, the server restores the version.
   * @returns A promise that resolves when the version is restored.
   */
  restoreVersion(uid: number, path?: string): Promise<void>;

  /**
   * Save the sync data when it has changes.
   *
   * @returns A promise that resolves when the data is saved.
   */
  saveData(): Promise<void>;

  /**
   * Record every file and folder in the vault in {@link SyncPluginInstance.localFiles}, drop the records of
   * paths that no longer exist, and schedule a scan of the configuration folder.
   */
  scanFiles(): void;

  /**
   * Include or exclude a configuration kind from sync.
   *
   * @param type - The configuration kind, such as `app`, `hotkey` or `community-plugin`.
   * @param isEnabled - Whether to sync it.
   */
  setAllowSpecialFile(type: string, isEnabled: boolean): void;

  /** Mark the sync data as changed and trigger `status-change`. */
  setDirty(): void;

  /**
   * Replace the folders excluded from sync.
   *
   * @param ignoreFolders - The folders to exclude.
   */
  setIgnoreFolders(ignoreFolders: string[]): void;

  /**
   * Pause or resume Sync.
   *
   * @param isPaused - Whether to pause.
   */
  setPause(isPaused: boolean): void;

  /**
   * Rename the connected remote vault locally and save the sync data.
   *
   * @param name - The new vault name.
   * @returns A promise that resolves when the data is saved.
   */
  setRemoteVaultName(name: string): Promise<void>;

  /**
   * Set {@link SyncPluginInstance.syncStatus} and trigger `status-change`.
   *
   * @param status - The status text.
   */
  setStatus(status: string): void;

  /**
   * Include or exclude an attachment kind from sync.
   *
   * @param type - The attachment kind: `image`, `audio`, `pdf`, `video` or `unsupported`.
   * @param isEnabled - Whether to sync it.
   */
  setSyncType(type: string, isEnabled: boolean): void;

  /**
   * Connect the vault to a remote vault, resetting the sync state.
   *
   * @param vaultId - The remote vault id.
   * @param vaultName - The remote vault name.
   * @param key - The encryption key.
   * @param salt - The salt of the encryption key.
   * @param host - The host of the Sync server.
   * @param encryptionVersion - The encryption version of the remote vault.
   * @param isShared - Whether another user shares the vault, which turns off the sync of the app, appearance and hotkey settings.
   * @returns A promise that resolves when the data is saved.
   */
  setup(vaultId: string, vaultName: string, key: ArrayBuffer, salt: string, host: string, encryptionVersion: number, isShared?: boolean): Promise<void>;

  /**
   * Rename the connected remote vault locally and request to save the sync data.
   *
   * @param name - The new vault name.
   * @returns A promise that resolves when the save is requested.
   */
  setVaultName(name: string): Promise<void>;

  /**
   * Open the list of the synced configuration files.
   *
   * @returns A promise that resolves when the dialog is open.
   */
  showConfigFiles(): Promise<void>;

  /**
   * Open the list of the deleted files.
   *
   * @param isBulkRestore - Whether to open the dialog that restores several files at once.
   * @returns A promise that resolves when the dialog is open.
   */
  showDeletedFiles(isBulkRestore?: boolean): Promise<void>;

  /** Open the activity log, or the settings when no remote vault is connected. */
  showSyncLog(): void;

  /**
   * Open the version history of a file.
   *
   * @param path - The vault path.
   * @returns A promise that resolves when the dialog is open.
   */
  showVersionHistory(path: string): Promise<void>;

  /**
   * Get the storage usage.
   *
   * @returns The usage.
   */
  size(): Promise<SyncUsage>;

  /**
   * Create or update a file or folder in the vault from its server record, downloading the contents of a file.
   *
   * @param server - The connection to the server.
   * @param file - The server file record.
   * @returns A promise that resolves when the vault is updated.
   */
  syncFileDown(server: SyncServer, file: SyncServerFile): Promise<void>;

  /** Unregister the vault event handlers. */
  unregisterEvents(): void;

  /**
   * Disconnect the vault from its remote vault and reset the sync state.
   *
   * @returns A promise that resolves when the data is saved.
   */
  unsetup(): Promise<void>;
}
