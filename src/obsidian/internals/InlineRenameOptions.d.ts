import type { App } from 'obsidian';

import type { TreeItem } from './tree/TreeItem.d.ts';

/**
 * Options for renaming a tree item in place.
 *
 * @public
 * @unofficial
 */
export interface InlineRenameOptions<T extends TreeItem> {
  /** The app. */
  app: App;

  /** The element that holds the items. */
  containerEl: HTMLElement;

  /**
   * Get the title element of an item.
   *
   * @param item - The item.
   * @returns The title element.
   */
  getTitleEl(item: T): HTMLElement;

  /**
   * Called with a valid new title.
   *
   * @param item - The item.
   * @param title - The new title.
   */
  onCommit?(item: T, title: string): void;

  /**
   * Called when the renaming ends.
   *
   * @param item - The item.
   */
  onExit(item: T): void;

  /**
   * Save the new title.
   *
   * @param item - The item.
   * @param title - The new title.
   * @returns The error message, or `null`.
   */
  onSave?(item: T, title: string): Promise<null | string>;

  /**
   * Validate a title.
   *
   * @param item - The item.
   * @param title - The title.
   * @returns The error message, or `null`.
   */
  validate(item: T, title: string): null | string;
}
