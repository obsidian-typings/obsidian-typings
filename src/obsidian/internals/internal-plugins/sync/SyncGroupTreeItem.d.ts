import type { Tree } from '../../tree/Tree.d.ts';
import type { TreeCollapsibleItem } from '../../tree/TreeCollapsibleItem.d.ts';
import type { TreeItem } from '../../tree/TreeItem.d.ts';
import type { TreeNodeLayout } from '../../tree/TreeNodeLayout.d.ts';
import type { TreeNodeVChildren } from '../../tree/TreeNodeVChildren.d.ts';

/**
 * A collapsible group of recent changes in the Sync history view.
 *
 * @public
 * @unofficial
 */
export interface SyncGroupTreeItem extends TreeCollapsibleItem {
  /** The element that shows the number of changes. */
  flairEl: HTMLElement;

  /** The id of the group. */
  id: 'older' | 'today' | 'week' | 'yesterday';

  /** Layout information used by the virtual scrolling system. */
  info: TreeNodeLayout;

  /** Virtual scrolling spacer. */
  pusherEl: HTMLElement;

  /** The owning tree. */
  tree: Tree<TreeItem>;

  /** The rows of the group. */
  vChildren: TreeNodeVChildren<TreeItem, SyncGroupTreeItem>;

  /**
   * Add a row.
   *
   * @param item - The row.
   */
  addChild(item: TreeItem): void;

  /** Remove every row and reset the count. */
  clear(): void;

  /**
   * Show the number of changes.
   *
   * @param count - The number.
   */
  setFlair(count: number): void;
}
