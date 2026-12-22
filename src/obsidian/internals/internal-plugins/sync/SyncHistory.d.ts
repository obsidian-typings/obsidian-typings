import type { SyncHistoryItem } from './SyncHistoryItem.d.ts';

/**
 * A page of the Sync history of a file, as {@link SyncPluginInstance.getHistory} returns it.
 *
 * @public
 * @unofficial
 */
export interface SyncHistory {
  /** The versions, newest first. */
  items: SyncHistoryItem[];

  /** Whether older versions exist. */
  more: boolean;
}
