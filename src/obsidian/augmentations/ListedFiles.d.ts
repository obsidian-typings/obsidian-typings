export {};

declare module 'obsidian' {
  /**
   * Listed content of the folder.
   */
  interface ListedFiles {
    /**
     * The vault absolute paths of the files directly in the folder.
     *
     * @official
     */
    files: string[];

    /**
     * The vault absolute paths of the folders directly in the folder.
     *
     * @official
     */
    folders: string[];
  }
}
