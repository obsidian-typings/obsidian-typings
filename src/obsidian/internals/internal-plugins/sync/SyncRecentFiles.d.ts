import type { SyncServerFile } from './SyncServerFile.d.ts';

/**
 * The recent changes of the Sync history view, newest first in each group.
 *
 * @public
 * @unofficial
 */
export interface SyncRecentFiles {
  /** The older changes. */
  older: SyncServerFile[];

  /** The changes of today. */
  today: SyncServerFile[];

  /** The changes of the five days before yesterday. */
  week: SyncServerFile[];

  /** The changes of yesterday. */
  yesterday: SyncServerFile[];
}
