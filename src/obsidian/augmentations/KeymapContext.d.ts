export {};

declare module 'obsidian' {
  /**
   * The context passed to a keymap event listener.
   */
  interface KeymapContext extends KeymapInfo {
    /**
     * Interpreted virtual key.
     *
     * @official
     */
    vkey: string;
  }
}
