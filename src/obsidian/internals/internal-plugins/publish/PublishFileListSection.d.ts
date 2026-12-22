import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishFileTreeItem } from './PublishFileTreeItem.d.ts';
import type { PublishFolderTreeItem } from './PublishFolderTreeItem.d.ts';
import type { PublishPluginInstance } from './PublishPluginInstance.d.ts';

/**
 * One collapsible file list in the Publish changes dialog: changed, unchanged or new files.
 *
 * @public
 * @unofficial
 */
export interface PublishFileListSection {
  /** The top-level rows. */
  children: (PublishFileTreeItem | PublishFolderTreeItem)[];

  /** The element holding the rows. */
  childrenEl: HTMLElement;

  /** Whether the list is collapsed. */
  collapsed: boolean;

  /** The file rows, keyed by vault path. */
  files: Record<string, PublishFileTreeItem>;

  /** The folder rows, keyed by vault path. */
  folders: Record<string, PublishFolderTreeItem>;

  /** The list's header element. */
  headerEl: HTMLElement;

  /** The Publish plugin instance. */
  publish: PublishPluginInstance;

  /** The list's root element. */
  sectionEl: HTMLElement;

  /** The element that shows the number of selected changes. */
  selectedCountEl: HTMLSpanElement;

  /** The element holding {@link PublishFileListSection.selectedCountEl}. */
  selectedEl: HTMLDivElement;

  /**
   * Add a row under its parent folder, creating the folder rows it needs.
   *
   * @param item - The row.
   */
  addChild(item: PublishFileTreeItem | PublishFolderTreeItem): void;

  /**
   * Add a top-level row.
   *
   * @param item - The row.
   */
  addRoot(item: PublishFileTreeItem | PublishFolderTreeItem): void;

  /**
   * Hide the rows that are not selected and do not match a filter.
   *
   * @param query - The filter, in lower case.
   */
  applyQuery(query: string): void;

  /** Select every change in the list. */
  checkAll(): void;

  /** Remove every row. */
  clear(): void;

  /** Toggle every folder row, which collapses a newly filled list. */
  collapseAll(): void;

  /**
   * Add a row for a change.
   *
   * @param diff - The change.
   */
  createItem(diff: PublishFileDiff): void;

  /** Sort and render the rows, and update the count. */
  render(): void;

  /**
   * Collapse or expand the list.
   *
   * @param collapsed - Whether to collapse it.
   * @param animate - Whether to animate the change.
   * @returns A promise that resolves when the change is done.
   */
  setCollapsed(collapsed: boolean, animate?: boolean): Promise<void>;

  /**
   * Collapse the list when it is expanded, and expand it when it is collapsed.
   *
   * @param animate - Whether to animate the change.
   * @returns A promise that resolves when the change is done.
   */
  toggleCollapsed(animate?: boolean): Promise<void>;

  /** Deselect every change in the list. */
  uncheckAll(): void;

  /** Update the number of selected changes. */
  updateChecked(): void;
}
