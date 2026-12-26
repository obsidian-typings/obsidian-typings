export {};

declare module 'obsidian' {
  /**
   * Represents a selection or caret in the editor
   *
   * @since 0.12.11
   */
  interface EditorSelectionOrCaret {
    /**
     * The position where the selection started.
     *
     * @official
     */
    anchor: EditorPosition;

    /**
     * The position of the cursor, where the selection ends. If omitted, this represents a caret at `anchor`.
     *
     * @official
     */
    head?: EditorPosition;
  }
}
