/**
 * Argument of `setHighlight()`: what to highlight in the editor.
 *
 * @public
 * @unofficial
 */
export interface SetHighlightOptions {
  /**
   * End character offset of the highlight.
   */
  endLoc?: number;

  /**
   * Whether to focus the editor on the highlighted match.
   */
  focus: boolean;

  /**
   * Line number of the highlight.
   */
  line?: number;

  /**
   * The match data associated with this highlight.
   */
  match?: unknown;

  /**
   * Start character offset of the highlight.
   */
  startLoc?: number;
}
