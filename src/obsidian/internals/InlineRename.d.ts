import type { Scope } from 'obsidian';

import type { InlineRenameOptions } from './InlineRenameOptions.d.ts';
import type { TreeItem } from './tree/TreeItem.d.ts';

/**
 * Renames a tree item in place.
 *
 * @public
 * @unofficial
 */
export interface InlineRename<T extends TreeItem> {
  /** Whether the title lost the focus while it was being saved. */
  blurredWhileSaving: boolean;

  /** The item being renamed. */
  item: null | T;

  /** The options. */
  opts: InlineRenameOptions<T>;

  /** The save in progress. */
  saving: null | Promise<boolean>;

  /** The scope that is active while renaming. */
  scope: Scope;

  /** Cancel the renaming. */
  cancel(): void;

  /**
   * Save the title.
   *
   * @param keepEditing - Whether to keep editing when the title is not valid.
   * @returns Whether the renaming ended.
   */
  commit(keepEditing: boolean): Promise<boolean>;

  /** End the renaming. */
  exit(): void;

  /**
   * Check whether an element is the title being edited.
   *
   * @param el - The element.
   * @returns Whether it is.
   */
  isTitleEl(el: EventTarget | null): boolean;

  /** Validate the title while it is being edited. */
  onInput(): void;

  /**
   * Run a save.
   *
   * @param keepEditing - Whether to keep editing when the title is not valid.
   * @returns Whether the renaming ended.
   */
  runSave(keepEditing: boolean): Promise<boolean>;

  /**
   * Save the title once.
   *
   * @param keepEditing - Whether to keep editing when the title is not valid.
   * @returns Whether the renaming ended.
   */
  save(keepEditing: boolean): Promise<boolean>;

  /**
   * Start renaming.
   *
   * @param item - The item.
   * @param title - The title to edit.
   * @param spellcheck - Whether to check the spelling.
   */
  start(item: T, title: string, spellcheck?: boolean): void;
}
