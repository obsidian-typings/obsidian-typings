import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishTreeItem } from './PublishTreeItem.d.ts';

/**
 * A file row in one of the Publish changes dialog's file lists.
 *
 * @public
 * @unofficial
 */
export interface PublishFileTreeItem extends PublishTreeItem {
  /** A file row has no children. */
  children: null;

  /** The change the row shows. */
  diff: PublishFileDiff;

  /**
   * Open the menu of the row.
   *
   * @param $event - The mouse event.
   * @returns A promise that resolves when the menu is open.
   */
  onContextMenu($event: MouseEvent): Promise<void>;
}
