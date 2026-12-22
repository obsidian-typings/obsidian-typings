/**
 * A remote vault to connect to, as {@link SyncPluginInstance.connectToVault} takes it.
 *
 * @public
 * @unofficial
 */
export interface SyncRemoteVault {
  /** The encryption version of the vault. */
  encryption_version: number;

  /** The host of the Sync server. */
  host: string;

  /** The vault id. */
  id: string;

  /** The vault name. */
  name: string;

  /** The encryption password. The user is asked for it when it is empty or absent. */
  password?: string;

  /** The salt of the encryption key. */
  salt: string;

  /** The id of the share, set when another user shares the vault with this account. */
  share_uid?: unknown;
}
