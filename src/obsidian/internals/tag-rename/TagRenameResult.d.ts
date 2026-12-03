/**
 * The result of renaming a tag.
 *
 * @public
 * @unofficial
 */
export interface TagRenameResult {
  /** The number of changed notes. */
  changed: number;

  /** The paths of the notes that could not be changed. */
  failed: string[];
}
