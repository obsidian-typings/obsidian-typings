/**
 * The first visible line of an editor when a history snapshot was taken.
 *
 * @public
 * @unofficial
 */
export interface PageSnapshotEditorTop {
  /** The distance of the top of the line from the top of the editor. */
  offset: number;

  /** The position of the start of the line. */
  pos: number;
}
