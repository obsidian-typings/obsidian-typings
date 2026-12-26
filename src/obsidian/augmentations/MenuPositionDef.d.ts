export {};

declare module 'obsidian' {
  /**
   * A definition for the position of the menu.
   *
   * @since 1.1.0
   */
  interface MenuPositionDef {
    /**
     * Whether to prefer opening the menu towards the left.
     *
     * @official
     */
    left?: boolean;

    /**
     * Whether the menu should overlap the element described by `x` and `width`, instead of opening beside it.
     *
     * @official
     */
    overlap?: boolean;

    /**
     * The width of the element the menu is shown next to, starting at `x`.
     *
     * @official
     */
    width?: number;

    /**
     * The x position of the menu.
     *
     * @official
     */
    x: number;

    /**
     * The y position of the menu.
     *
     * @official
     */
    y: number;
  }
}
