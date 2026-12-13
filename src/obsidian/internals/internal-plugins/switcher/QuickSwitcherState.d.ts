import type { TFile } from 'obsidian';

/**
 * The state of the quick switcher, restored when it comes back from a file menu.
 *
 * @public
 * @unofficial
 */
export interface QuickSwitcherState {
  /** The alias that was selected. */
  alias?: string;

  /** The file that was selected. */
  file: TFile;

  /** The query. */
  query: string;

  /** The scroll position of the results. */
  scrollTop: number;
}
