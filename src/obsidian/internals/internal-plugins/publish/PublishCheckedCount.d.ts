/**
 * The number of changes in a folder row, as {@link PublishFolderTreeItem.getChecked} returns it.
 *
 * @public
 * @unofficial
 */
export interface PublishCheckedCount {
  /** The number of selected changes. */
  checked: number;

  /** The number of changes. */
  count: number;
}
