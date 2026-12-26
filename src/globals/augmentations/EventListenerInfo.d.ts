export {};

declare global {
  /**
   * Information about a delegated event listener added with `on()`.
   */
  interface EventListenerInfo {
    /**
     * The wrapper function registered with `addEventListener`, which calls the listener when the selector matches.
     *
     * @official
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type -- No other way.
    callback: Function;

    /**
     * The listener passed to `on()`.
     *
     * @official
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type -- No other way.
    listener: Function;

    /**
     * The options passed to `on()`.
     *
     * @official
     */
    options?: AddEventListenerOptions | boolean;

    /**
     * The selector that the event target, or one of its ancestors, must match.
     *
     * @official
     */
    selector: string;
  }
}
