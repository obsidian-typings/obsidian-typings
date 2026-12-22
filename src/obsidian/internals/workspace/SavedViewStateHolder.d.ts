/**
 * What a saved view state is kept in: a deferred view, a history entry or a tab of a saved workspace.
 *
 * @public
 * @unofficial
 */
export interface SavedViewStateHolder {
  /** The title shown for the view. */
  title: string;
}
