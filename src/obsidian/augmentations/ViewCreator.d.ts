export {};

declare module 'obsidian' {
  /**
   * A function that creates a view in the given leaf.
   *
   * @deprecated - Added only for typing purposes. Use {@link obsidian#ViewCreator} instead.
   */
  type ViewCreator__ = (leaf: WorkspaceLeaf) => View;
}
