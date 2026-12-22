import type { PublishCheckedCount } from './PublishCheckedCount.d.ts';
import type { PublishFileTreeItem } from './PublishFileTreeItem.d.ts';
import type { PublishTreeItem } from './PublishTreeItem.d.ts';

/**
 * A folder row in one of the Publish changes dialog's file lists.
 *
 * @public
 * @unofficial
 */
export interface PublishFolderTreeItem extends PublishTreeItem {
  /** The rows in the folder. */
  children: (PublishFileTreeItem | PublishFolderTreeItem)[];

  /**
   * Count the changes in the folder, nested folders included.
   *
   * @returns The counts.
   */
  getChecked(): PublishCheckedCount;
}
