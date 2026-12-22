/**
 * An entry of the Sync activity log, as kept in {@link SyncPluginInstance.syncLog}.
 *
 * @public
 * @unofficial
 */
export interface SyncLogEntry {
  /** Whether the entry is an error. It is `true` for a skipped file too. */
  error: boolean;

  /** The vault path the entry is about, if any. */
  file: null | string | undefined;

  /** The message. */
  info: string;

  /** When the entry was logged, in milliseconds since the epoch. */
  ts: number;

  /** The kind of entry: `merge` for a conflict merge, `skip` for a skipped file, empty for the rest. */
  type: '' | 'merge' | 'skip';
}
