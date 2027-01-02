import type { SharedFile } from './SharedFile.d.ts';
import type { ShareReceiver } from './ShareReceiver.d.ts';

/**
 * A shared file with the URL its content is read from. {@link ShareReceiver.handleShareFiles} adds the URL.
 *
 * @public
 * @unofficial
 */
export interface ImportableSharedFile extends SharedFile {
  /**
   * URL that the web view can fetch the content from.
   */
  url: string;
}
