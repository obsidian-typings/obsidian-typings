import type { SyncServerFile } from './SyncServerFile.d.ts';

/**
 * A file change the Sync server announces, as {@link SyncPluginInstance.onPushedFile} receives it.
 *
 * @public
 * @unofficial
 */
export interface SyncPushedFile extends SyncServerFile {
  /** Whether the change is the echo of the last push of this device. */
  wasJustPushed?: boolean;
}
