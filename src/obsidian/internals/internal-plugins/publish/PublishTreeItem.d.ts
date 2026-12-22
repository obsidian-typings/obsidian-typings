import type { TreeCollapsibleItem } from '../../tree/TreeCollapsibleItem.d.ts';
import type { PublishFileListSection } from './PublishFileListSection.d.ts';
import type { PublishFolderTreeItem } from './PublishFolderTreeItem.d.ts';

/**
 * A file or folder row in one of the Publish changes dialog's file lists.
 *
 * @public
 * @unofficial
 */
export interface PublishTreeItem extends TreeCollapsibleItem {
  /** The checkbox that selects the change, or every change in the folder. */
  checkboxEl: HTMLInputElement;

  /** The displayed name: the file or folder name, without the extension for a note. */
  name: string;

  /** The folder row holding the row, absent at the top level. */
  parent?: PublishFolderTreeItem;

  /** The vault path. */
  path: string;

  /** The file list holding the row. */
  section: PublishFileListSection;

  /** Whether the row is shown by the filter. */
  visible: boolean;

  /**
   * Hide the row unless it is selected or matches a filter.
   *
   * @param query - The filter, in lower case.
   */
  applyQuery(query: string): void;

  /** Render the row and its children. */
  render(): void;

  /**
   * Select or deselect the change, or every change in the folder.
   *
   * @param checked - Whether to select it.
   */
  setChecked(checked: boolean): void;

  /**
   * Show or hide the row.
   *
   * @param isVisible - Whether to show it.
   */
  setVisible(isVisible: boolean): void;

  /** Update the checkbox from the selected changes. */
  updateChecked(): void;

  /** Update the checkboxes of the parent folders and the count of the list. */
  updateCheckedRecursive(): void;
}
