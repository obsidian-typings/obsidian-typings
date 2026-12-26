export {};

declare module 'obsidian' {
  /**
   * A top-level split of the workspace, which belongs to a single window.
   *
   * @since 0.15.4
   */
  interface WorkspaceContainer extends WorkspaceSplit {
    /**
     * The document this container is in.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link doc} instead.
     * @since 0.15.4
     */
    doc__?: Document;

    /**
     * The window this container is in.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link win} instead.
     * @since 0.15.4
     */
    win__?: Window;

    /**
     * Focuses the container's window (restoring it first if minimized, on desktop).
     *
     * @unofficial
     */
    focus(): void;

    /**
     * Handles the container's window gaining focus, updating the active leaf.
     *
     * @unofficial
     */
    onFocus(): void;
  }
}
