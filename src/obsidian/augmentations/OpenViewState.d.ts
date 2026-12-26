export {};

declare module 'obsidian' {
  /**
   * Options for opening a file in a leaf.
   */
  interface OpenViewState {
    /**
     * Whether to make the leaf active. Omit to follow the user's preference.
     *
     * @official
     */
    active?: boolean;

    /**
     * The ephemeral state of the view.
     *
     * @official
     */
    eState?: Record<string, unknown>;

    /**
     * A leaf to link this leaf with. See {@link WorkspaceLeaf.setGroupMember}.
     *
     * @official
     */
    group?: WorkspaceLeaf;

    /**
     * The state of the view.
     *
     * @official
     */
    state?: Record<string, unknown>;
  }
}
