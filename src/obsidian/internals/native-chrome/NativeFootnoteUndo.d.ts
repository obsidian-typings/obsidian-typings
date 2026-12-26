/**
 * Undoes the insertion of the footnote that is open in the native footnote panel.
 *
 * @public
 * @unofficial
 */
export interface NativeFootnoteUndo {
  /**
   * Check whether the insertion can be undone.
   *
   * @returns Whether it can.
   */
  canUndo(): boolean;

  /** Undo the insertion. */
  undo(): void;
}
