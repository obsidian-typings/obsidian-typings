export {};

declare module 'obsidian' {
  /**
   * An object that can own a hover popover.
   *
   * @since 0.11.13
   */
  interface HoverParent {
    /**
     * The hover popover currently owned by this parent, if any.
     *
     * @official
     * @since 0.11.13
     */
    hoverPopover: HoverPopover | null;
  }
}
