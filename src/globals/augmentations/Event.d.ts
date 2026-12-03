export {};

declare global {
  /**
   * Augments the built-in {@link Event} interface.
   */
  interface Event {
    /**
     * The window whose constructors were used to create this event.
     *
     * @official
     */
    constructorWin: Window;
  }
}
