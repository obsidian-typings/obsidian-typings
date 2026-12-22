/**
 * The retry state of a file that failed to sync, as kept in {@link SyncPluginInstance.fileRetry}.
 *
 * @public
 * @unofficial
 */
export interface SyncFileRetry {
  /** The number of failures so far. */
  count: number;

  /** The message of the last failure. */
  error: string;

  /** When the file may be tried again, in milliseconds since the epoch. */
  ts: number;
}
