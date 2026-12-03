/**
 * A tag that is merged into one that exists already.
 *
 * @public
 * @unofficial
 */
export interface TagMergeEntry {
  /** The old tag. */
  from: string;

  /** The tag it is merged into. */
  into: string;
}
