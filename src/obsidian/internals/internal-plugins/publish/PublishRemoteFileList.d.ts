import type { PublishRemoteFile } from './PublishRemoteFile.d.ts';

/**
 * The files of a Publish site, as {@link PublishPluginInstance.apiList} returns them.
 *
 * @public
 * @unofficial
 */
export interface PublishRemoteFileList {
  /** The published files. */
  files: PublishRemoteFile[];

  /** Whether the account owns the site, rather than collaborating on it. */
  owner: boolean;
}
