import type { SyncGroupTreeItem } from './SyncGroupTreeItem.d.ts';

/**
 * The groups of the Sync history view.
 *
 * @public
 * @unofficial
 */
export interface SyncViewGroups {
  /** The older changes. */
  older: SyncGroupTreeItem;

  /** The changes of today. */
  today: SyncGroupTreeItem;

  /** The changes of the five days before yesterday. */
  week: SyncGroupTreeItem;

  /** The changes of yesterday. */
  yesterday: SyncGroupTreeItem;
}
