export {};

declare module 'obsidian' {
  /**
   * Information about the key combination.
   *
   * @since 0.10.4
   */
  interface KeymapInfo {
    /**
     * The main key of the keymap.
     *
     * @official
     * @since 0.10.4
     */
    key: null | string;

    /**
     * The modifier keys of the key combination, separated by commas, such as `'Mod,Shift'`.
     *
     * @official
     * @since 0.10.4
     */
    modifiers: null | string;
  }
}
