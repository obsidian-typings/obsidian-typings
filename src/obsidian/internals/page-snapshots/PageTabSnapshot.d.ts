import type { PageSnapshot } from './PageSnapshot.d.ts';

/**
 * The snapshot of a tab, shown in the tab switcher and while the app starts.
 *
 * @public
 * @unofficial
 */
export interface PageTabSnapshot extends PageSnapshot {
  /** The path of the file of the view, or `null`. */
  file: null | string;

  /** The height of the page. */
  height: number;

  /** The height of the view header that the snapshot covers. */
  top: number;

  /** The type of the view. */
  type: string;

  /** The width of the page. */
  width: number;
}
