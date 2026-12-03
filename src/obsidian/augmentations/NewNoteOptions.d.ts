export {};

declare module 'obsidian' {
  /**
   * Options for {@link FileManager.createNewNote}.
   *
   * @since 1.16.0
   */
  interface NewNoteOptions {
    /**
     * The name or path of the note.
     *
     * @default `'Untitled'`
     * @official
     */
    name?: string;

    /**
     * The folder to create the note in, instead of the default location.
     *
     * @official
     */
    parent?: TFolder;

    /**
     * The path of the current file, used to choose the folder.
     *
     * @official
     */
    sourcePath?: string;
  }
}
