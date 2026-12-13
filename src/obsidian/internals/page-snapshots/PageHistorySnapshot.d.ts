import type { PageSnapshot } from './PageSnapshot.d.ts';
import type { PageSnapshotEditorTop } from './PageSnapshotEditorTop.d.ts';

/**
 * The snapshot of a page of the history of a leaf, shown while the history is swiped.
 *
 * @public
 * @unofficial
 */
export interface PageHistorySnapshot {
  /** The first visible line of the editor, if the view was a note in source mode. */
  editorTop?: PageSnapshotEditorTop;

  /** The width of the page and the size of its text, which the snapshot is valid for. */
  layout: string;

  /** The snapshot of the page. */
  page: PageSnapshot;
}
