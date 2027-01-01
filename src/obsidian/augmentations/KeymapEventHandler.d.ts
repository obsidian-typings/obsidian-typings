export {};

declare module 'obsidian' {
  /**
   * A keymap event handler registered with {@link Scope.register}.
   */
  interface KeymapEventHandler extends KeymapInfo {
    /**
     * The callback passed to {@link Scope.register}. Obsidian always sets it.
     *
     * @unofficial
     */
    func?: KeymapEventListener;

    /**
     * The scope that the handler is registered in.
     *
     * @official
     */
    scope: Scope;
  }
}
