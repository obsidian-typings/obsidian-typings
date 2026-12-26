export {};

declare module 'obsidian' {
  /**
   * A keymap event handler registered with {@link Scope.register}.
   */
  interface KeymapEventHandler extends KeymapInfo {
    /**
     * The scope that the handler is registered in.
     *
     * @official
     */
    scope: Scope;
  }
}
