/**
 * A file published on a Publish site.
 *
 * @public
 * @unofficial
 */
export interface PublishRemoteFile {
  /** The creation time, in milliseconds since the epoch. */
  ctime: number;

  /** The content hash. */
  hash: string;

  /** The modification time, in milliseconds since the epoch. */
  mtime: number;

  /** The vault path. */
  path: string;

  /** The size in bytes. */
  size: number;
}
