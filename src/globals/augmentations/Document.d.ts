export {};

declare global {
  /**
   * Augments the built-in {@link Document} interface.
   */
  interface Document {
    /**
     * The delegated event listeners added to the document with `on()`, grouped by event type.
     *
     * @official
     */
    _EVENTS?: {
      [K in keyof DocumentEventMap]?: EventListenerInfo[];
    };

    /**
     * Removes a delegated event listener that was added with `on()`.
     * The arguments must match the ones that were passed to `on()`.
     *
     * @typeParam K - The type of the event to listen for.
     * @param this - The document to remove the event listener from.
     * @param type - The type of event to listen for.
     * @param selector - The selector of the event target.
     * @param listener - The listener to call when the event is triggered.
     * @param options - The `addEventListener` options.
     * @example
     * ```ts
     * const listener = (ev: MouseEvent) => console.log(ev);
     * document.on('click', 'div', listener);
     * document.off('click', 'div', listener);
     * ```
     * @official
     */
    off<K extends keyof DocumentEventMap>(
      this: Document,
      type: K,
      selector: string,
      listener: (this: Document, ev: DocumentEventMap[K], delegateTarget: HTMLElement) => unknown,
      options?: AddEventListenerOptions | boolean
    ): void;

    /**
     * Adds a delegated event listener to the document. The listener is called when the event target,
     * or one of its ancestors, matches the selector.
     *
     * @typeParam K - The type of the event to listen for.
     * @param this - The document to add the event listener to.
     * @param type - The type of event to listen for.
     * @param selector - The selector of the event target.
     * @param listener - The listener to call when the event is triggered.
     * @param options - The `addEventListener` options.
     * @example
     * ```ts
     * document.on('click', 'div', (ev) => {
     *     console.log(ev);
     * });
     * ```
     * @official
     */
    on<K extends keyof DocumentEventMap>(
      this: Document,
      type: K,
      selector: string,
      listener: (this: Document, ev: DocumentEventMap[K], delegateTarget: HTMLElement) => unknown,
      options?: AddEventListenerOptions | boolean
    ): void;
  }
}
