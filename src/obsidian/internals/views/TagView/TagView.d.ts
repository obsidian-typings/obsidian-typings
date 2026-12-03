import type {
  Debouncer,
  ItemView,
  SearchComponent
} from 'obsidian';

import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { Draggable } from '../../drag-manager/Draggable.d.ts';
import type { DropResult } from '../../drag-manager/DropResult.d.ts';
import type { InlineRename } from '../../InlineRename.d.ts';
import type { ObsidianSearchQuery } from '../../search-query/ObsidianSearchQuery.d.ts';
import type { TagRename } from '../../tag-rename/TagRename.d.ts';
import type { TagRenameMapping } from '../../tag-rename/TagRenameMapping.d.ts';
import type { Tree } from '../../tree/Tree.d.ts';
import type { TagTreeItem } from './TagTreeItem.d.ts';

/**
 * View for browsing and navigating tags in the vault.
 *
 * @public
 * @unofficial
 */
export interface TagView extends ItemView {
  /** Message displayed when the vault has no tags. */
  emptyEl: HTMLDivElement;

  /** Whether the tags are to be updated after the renaming. */
  hasDeferredUpdate: boolean;

  /** Whether a tag is being renamed in the notes. */
  isRenaming: boolean;

  /** Whether the search input is shown. */
  isShowingSearch: boolean;

  /** The tag to focus after the next update. */
  pendingFocusId: null | string;

  /** Renames a tag in place. */
  rename: InlineRename<TagTreeItem>;

  /** Debounced tag refresh. */
  requestUpdateTags: Debouncer<[], void>;

  /** Tag search input component. */
  searchComponent: SearchComponent;

  /** Compiled tag filter, or `null`. */
  searchQuery: null | ObsidianSearchQuery;

  /** Current ordering of tags. */
  sortOrder: 'alphabetical' | 'alphabeticalReverse' | 'frequency' | 'frequencyReverse';

  /** Rows indexed by lower-case tag. */
  tagDoms: Record<string, TagTreeItem>;

  /** Container for the tag tree. */
  tagPaneEl: HTMLDivElement;

  /** Tree of tag rows. */
  tree: Tree<TagTreeItem>;

  /** Whether nested tags are displayed hierarchically. */
  useHierarchy: boolean;

  /**
   * Rename a tag in all notes.
   *
   * @param from - The old tag.
   * @param to - The new tag.
   * @returns A promise that resolves when it is done.
   */
  applyRename(from: string, to: string): Promise<void>;

  /** Attach the menu and drag handlers of the rows. */
  attachRowHandlers(): void;

  /**
   * Ask whether tags may be merged.
   *
   * @param rename - The rename.
   * @param mapping - The renames and the merges.
   * @param count - The number of notes that change.
   * @returns A promise with the answer.
   */
  confirmMerge(rename: TagRename, mapping: TagRenameMapping, count: number): Promise<boolean>;

  /**
   * Get the item of an element.
   *
   * @param el - The element.
   * @returns The item, or `null`.
   */
  getDomForEl(el: EventTarget | null): null | TagTreeItem;

  /**
   * Get the tag for an edited title.
   *
   * @param item - The item.
   * @param title - The title.
   * @returns The tag.
   */
  getEditedTag(item: TagTreeItem, title: string): string;

  /**
   * Get the identifier of a tag tree node.
   *
   * @param item - The tag tree node.
   * @returns The node identifier.
   */
  getNodeId(item: TagTreeItem): string;

  /**
   * Get the current view type.
   *
   * @returns The view type identifier.
   */
  getViewType(): typeof ViewType.Tag;

  /**
   * Check whether the given item is a valid tag view item.
   *
   * @param item - The item to check.
   * @returns Whether the item is a valid tag view item.
   */
  isItem(item: unknown): boolean;

  /**
   * Carry the folds over to the new tags.
   *
   * @param rename - The rename.
   * @param mapping - The renames and the merges.
   * @param keepOld - Whether to keep the folds of the old tags.
   */
  migrateFolds(rename: TagRename, mapping: TagRenameMapping, keepOld: boolean): void;

  /**
   * Move a tag under another one.
   *
   * @param tag - The tag.
   * @param parentTag - The new parent, empty for the top level.
   * @returns A promise that resolves when it is done.
   */
  moveTag(tag: string, parentTag: string): Promise<void>;

  /**
   * Handle a drop.
   *
   * @param draggable - What is dropped.
   * @param isOver - Whether it is still being dragged.
   * @param target - The item under it.
   * @returns The result, or `null`.
   */
  onDrop(draggable: Draggable, isOver: boolean, target: null | TagTreeItem): DropResult | null;

  /**
   * Rename the focused tag.
   *
   * @param $event - The keyboard event.
   */
  onKeyRename($event: KeyboardEvent): void;

  /**
   * Toggle search visibility and focus the input.
   */
  onToggleShowSearch(): void;

  /**
   * Show the context menu of a tag.
   *
   * @param $event - The mouse event.
   * @param item - The item.
   */
  openContextMenu($event: MouseEvent, item: TagTreeItem): void;

  /**
   * Rename a tag and update the view.
   *
   * @param rename - The rename.
   * @param mapping - The renames and the merges.
   * @returns A promise that resolves when it is done.
   */
  renameAndUpdatePane(rename: TagRename, mapping: TagRenameMapping): Promise<void>;

  /**
   * Set search visibility, clearing the query when hidden.
   *
   * @param value - Whether to show the search input.
   */
  setShowSearch(value: boolean): void;

  /**
   * Set whether tags should be displayed in a nested hierarchy.
   *
   * @param e - Whether to use hierarchy.
   */
  setUseHierarchy(e: unknown): void;

  /**
   * Show and focus the search input.
   */
  showSearch(): void;

  /**
   * Start renaming a tag.
   *
   * @param item - The item.
   */
  startRename(item: TagTreeItem): void;

  /**
   * Compile the input and update the tag filter.
   */
  updateSearch(): void;

  /**
   * Reloads all tags from vault, update all items and sort those.
   */
  updateTags(): void;
}
