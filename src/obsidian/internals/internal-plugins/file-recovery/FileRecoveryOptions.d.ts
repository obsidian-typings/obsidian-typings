/**
 * Options of the file recovery core plugin.
 *
 * @public
 * @unofficial
 */
export interface FileRecoveryOptions {
  /** Minimum time between two snapshots of a file, in minutes. */
  intervalMinutes?: number;

  /** Number of days a snapshot is kept. */
  keepDays?: number;
}
