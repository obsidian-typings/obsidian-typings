export {};

declare module 'obsidian' {
  /**
   * A set of changes to apply to the editor in one transaction.
   */
  interface EditorTransaction {
    /**
     * The changes to the editor.
     *
     * @official
     */
    changes?: EditorChange[];

    /**
     * Text to replace the current selection with.
     *
     * @official
     */
    replaceSelection?: string;

    /**
     * The new selection.
     *
     * @official
     */
    selection?: EditorRangeOrCaret;

    /**
     * List of selections for multiple cursors.
     *
     * @official
     */
    selections?: EditorRangeOrCaret[];
  }
}
