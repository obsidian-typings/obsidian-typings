/**
 * Snapshot of a file, as stored in the `backups` object store of the file recovery core plugin.
 *
 * @public
 * @unofficial
 */
export interface FileRecoveryVersion {
  /** Content of the file. */
  data: string;

  /** Path of the file. */
  path: string;

  /** Time the snapshot was taken, in milliseconds since the epoch. */
  ts: number;
}
