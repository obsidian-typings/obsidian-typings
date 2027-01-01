import type { EditorRange } from 'obsidian';

/**
 * Ephemeral editor state of a closed tab (cursor and scroll position).
 *
 * @public
 * @unofficial
 */
export interface ClosedTabEphemeralState {
  /**
   * Cursor selection range in the editor.
   */
  cursor: EditorRange;

  /**
   * Scroll position in the editor.
   */
  scroll: number;
}
