/**
 * The last change this device pushed, kept to recognize its echo from the Sync server.
 *
 * @public
 * @unofficial
 */
export interface SyncJustPushedFile {
  /** Whether the change is a deletion. */
  deleted: boolean;

  /** Whether the entry is a folder. */
  folder: boolean;

  /** The encrypted content hash; empty for a folder and a deletion. */
  hash: string;

  /** The modification time, in milliseconds since the epoch; `0` for a folder and a deletion. */
  mtime: number;

  /** The encrypted path. */
  path: string;
}
