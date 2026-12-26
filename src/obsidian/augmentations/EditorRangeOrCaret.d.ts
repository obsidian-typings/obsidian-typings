export {};

declare module 'obsidian' {
  /**
   * Represents a range or caret in the editor
   *
   * @since 0.12.11
   */
  interface EditorRangeOrCaret {
    /**
     * The start position.
     *
     * @official
     */
    from: EditorPosition;

    /**
     * The end position. If omitted, this represents a caret at `from`.
     *
     * @official
     */
    to?: EditorPosition;
  }
}
