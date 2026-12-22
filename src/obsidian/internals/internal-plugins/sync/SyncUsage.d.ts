/**
 * The Sync storage usage, as {@link SyncPluginInstance.size} returns it. Every number is `-1` when there is no connection.
 *
 * @public
 * @unofficial
 */
export interface SyncUsage {
  /** The storage limit of the account, in bytes. */
  limit: number;

  /** The storage the account uses, in bytes. */
  size: number;

  /** The storage the remote vault uses, in bytes. */
  vault_size: number;
}
