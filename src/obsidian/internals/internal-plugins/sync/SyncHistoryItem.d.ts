/**
 * One version of a file in the Sync history.
 *
 * @public
 * @unofficial
 */
export interface SyncHistoryItem {
  /** Whether the version records a deletion. */
  deleted: boolean;

  /** The name of the device that pushed the version. */
  device: string;

  /** The email address of the user who pushed the version. Empty or absent for the current user. */
  email?: string;

  /** Whether the entry is a folder. */
  folder: boolean;

  /** The vault path. */
  path: string;

  /** The other path of a rename; empty when the version is not a rename. */
  relatedpath: null | string;

  /** The size in bytes. */
  size: number;

  /** When the version was pushed, in milliseconds since the epoch. */
  ts: number;

  /** The server version, which {@link SyncPluginInstance.getContentForVersion} and {@link SyncPluginInstance.restoreVersion} take. */
  uid: number;

  /** The name of the user who pushed the version. Empty or absent for the current user. */
  username?: string;
}
