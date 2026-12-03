import type { TagCache } from 'obsidian';

import type { TagRenameMapping } from './TagRenameMapping.d.ts';

/**
 * Rewrites a tag and its nested tags.
 *
 * @public
 * @unofficial
 */
export interface TagRename {
  /** The old tag. */
  from: string;

  /** The new tag. */
  to: string;

  /**
   * Get what the rename does to a list of tags.
   *
   * @param tags - The tags.
   * @returns The renames and the merges.
   */
  getMapping(tags: string[]): TagRenameMapping;

  /**
   * Rewrite a tag.
   *
   * @param tag - The tag.
   * @returns The new tag, or `null` when the rename does not touch it.
   */
  rewrite(tag: string): null | string;

  /**
   * Rewrite the tags in a text.
   *
   * @param text - The text.
   * @param tags - The tags in it.
   * @returns The new text.
   */
  rewriteInline(text: string, tags?: TagCache[]): string;

  /**
   * Rewrite the value of the `tags` property.
   *
   * @param value - The value.
   * @returns The new value, or `undefined` when nothing changes.
   */
  rewriteProperty(value: unknown): unknown;

  /**
   * Rewrite one item of the `tags` property.
   *
   * @param item - The item.
   * @returns The new item, or `null` when nothing changes.
   */
  rewritePropertyItem(item: string): null | string;
}
