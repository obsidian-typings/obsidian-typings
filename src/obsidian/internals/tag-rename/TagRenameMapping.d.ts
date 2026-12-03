import type { TagMergeEntry } from './TagMergeEntry.d.ts';
import type { TagRenameEntry } from './TagRenameEntry.d.ts';

/**
 * What renaming a tag does to the tags of the vault.
 *
 * @public
 * @unofficial
 */
export interface TagRenameMapping {
  /** The tags that are merged into existing ones. */
  merges: TagMergeEntry[];

  /** The tags that get a new name, nested ones too. */
  renames: TagRenameEntry[];
}
