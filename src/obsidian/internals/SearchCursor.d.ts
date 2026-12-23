import type { ChangeDesc } from '@codemirror/state';
import type { EditorRange } from 'obsidian';

/**
 * Cursor for navigating through search results in the editor.
 *
 * @public
 * @unofficial
 */
export interface SearchCursor {
  /**
   * Current editor search position.
   *
   * @returns The range of the current match, or `null` before the first search, after a search that found nothing, and after a change of the document that dropped the match.
   */
  current(): EditorRange | null;

  /**
   * All search results.
   *
   * @returns Array of all matching ranges.
   */
  findAll(): EditorRange[];

  /**
   * Next editor search position. Starts again from the beginning of the document when nothing is left below.
   *
   * @returns The range of the next match, or `null` if the document has no match.
   */
  findNext(): EditorRange | null;

  /**
   * Previous editor search position. Starts again from the end of the document when nothing is left above.
   *
   * @returns The range of the previous match, or `null` if the document has no match.
   */
  findPrevious(): EditorRange | null;

  /**
   * Get the position of the current match among all the matches.
   *
   * @returns The number of the current match, or `0`, and the number of matches, up to `9999`.
   */
  getIndexAndCount(): [index: number, count: number];

  /**
   * Move the current match with a change of the document. Drops it when its text no longer matches.
   *
   * @param changes - The change.
   */
  mapChanges(changes: ChangeDesc): void;

  /**
   * Replace current search result with specified text.
   *
   * @param replacement - The text to replace with.
   * @param origin - The origin identifier for the change.
   * @remark origin is used by CodeMirror to determine which component was responsible for the change.
   */
  replace(replacement: string, origin: string): void;

  /**
   * Replace all search results with specified text.
   *
   * @param replacement - The text to replace with.
   * @param origin - The origin identifier for the change.
   */
  replaceAll(replacement: string, origin: string): void;
}
