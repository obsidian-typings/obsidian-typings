export {};

declare module 'obsidian' {
  /**
   * Represents a selection in the editor
   *
   * @since 0.12.11
   */
  interface EditorSelection {
    /**
     * The position where the selection started.
     *
     * @official
     */
    anchor: EditorPosition;

    /**
     * The position of the cursor, where the selection ends.
     *
     * @official
     */
    head: EditorPosition;
  }
}
