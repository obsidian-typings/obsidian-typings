export {};

declare global {
  /**
   * Augments the built-in {@link HTMLElement} interface.
   */
  interface HTMLElement extends Element {
    /**
     * The delegated event listeners added to the element with `on()`, grouped by event type.
     *
     * @official
     */
    _EVENTS?: {
      [K in keyof HTMLElementEventMap]?: EventListenerInfo[];
    };

    /**
     * Get the inner height of this element without padding.
     *
     * @official
     */
    readonly innerHeight: number;

    /**
     * Get the inner width of this element without padding.
     *
     * @official
     */
    readonly innerWidth: number;

    /**
     * Adds a listener for each event named in the given map.
     *
     * @param listeners - The listener to add, keyed by the event it listens for.
     * @unofficial
     */
    addEventListeners(
      listeners: {
        [K in keyof HTMLElementEventMap]?: (this: HTMLElement, ev: HTMLElementEventMap[K]) => unknown;
      }
    ): void;

    /**
     * Hides the element by setting its CSS `display` property to `none`.
     *
     * @example
     * ```ts
     * document.body.hide();
     * ```
     * @official
     */
    hide(): void;

    /**
     * Returns whether this element is shown, when the element is attached to the DOM and
     * none of the parent and ancestor elements are hidden with `display: none`.
     *
     * Exception: Does not work on `<body>` and `<html>`, or on elements with `position: fixed`.
     *
     * @returns `true` if the element is shown, `false` otherwise.
     * @example
     * ```ts
     * const element = document.body.createEl('p');
     * console.log(element.isShown()); // true
     * element.hide();
     * console.log(element.isShown()); // false
     * ```
     * @official
     */
    isShown(): boolean;

    /**
     * Removes a delegated event listener that was added with `on()`.
     * The arguments must match the ones that were passed to `on()`.
     *
     * @typeParam K - The type of the event to listen for.
     * @param this - The element to remove the event listener from.
     * @param type - The type of event to listen for.
     * @param selector - The selector of the event target.
     * @param listener - The listener to call when the event is triggered.
     * @param options - The `addEventListener` options.
     * @example
     * ```ts
     * const listener = (ev: MouseEvent) => console.log(ev);
     * document.body.on('click', 'div', listener);
     * document.body.off('click', 'div', listener);
     * ```
     * @official
     */
    off<K extends keyof HTMLElementEventMap>(
      this: HTMLElement,
      type: K,
      selector: string,
      listener: (this: HTMLElement, ev: HTMLElementEventMap[K], delegateTarget: HTMLElement) => unknown,
      options?: AddEventListenerOptions | boolean
    ): void;

    /**
     * Adds a delegated event listener to the element. The listener is called when the event target,
     * or one of its ancestors, matches the selector.
     *
     * @typeParam K - The type of the event to listen for.
     * @param this - The element to add the event listener to.
     * @param type - The type of event to listen for.
     * @param selector - The selector of the event target.
     * @param listener - The listener to call when the event is triggered.
     * @param options - The `addEventListener` options.
     * @example
     * ```ts
     * document.body.on('click', 'div', (ev) => {
     *     console.log(ev);
     * });
     * ```
     * @official
     */
    on<K extends keyof HTMLElementEventMap>(
      this: HTMLElement,
      type: K,
      selector: string,
      listener: (this: HTMLElement, ev: HTMLElementEventMap[K], delegateTarget: HTMLElement) => unknown,
      options?: AddEventListenerOptions | boolean
    ): void;

    /**
     * Adds a listener for both `click` and `auxclick` (for example, middle click) events to the element.
     *
     * @param this - The element to add the event listener to.
     * @param listener - The listener to call when the click event is triggered.
     * @param options - The `addEventListener` options.
     * @example
     * ```ts
     * document.body.onClickEvent((ev) => {
     *     console.log(ev);
     * });
     * ```
     * @official
     */
    onClickEvent(
      this: HTMLElement,
      listener: (this: HTMLElement, ev: MouseEvent) => unknown,
      options?: AddEventListenerOptions | boolean
    ): void;

    /**
     * Registers a callback to be called when this element is inserted into the DOM.
     *
     * @param listener - the callback to call when this node is inserted into the DOM.
     * @param once - if `true`, this will only fire once and then unhook itself.
     * @returns A function that unregisters the callback, to avoid memory leaks.
     * @example
     * ```ts
     * document.body.onNodeInserted(() => {
     *     console.log('node inserted');
     * });
     * ```
     * @official
     */
    onNodeInserted(this: HTMLElement, listener: () => unknown, once?: boolean): () => void;

    /**
     * Registers a callback to be called when this element is moved to another window.
     *
     * @param listener - The callback, called with the new window.
     * @returns A function that unregisters the callback, to avoid memory leaks.
     * @example
     * ```ts
     * document.body.onWindowMigrated((win) => {
     *     console.log('window migrated');
     * });
     * ```
     * @official
     */
    onWindowMigrated(this: HTMLElement, listener: (win: Window) => unknown): () => void;

    /**
     * Sets the CSS properties of the element.
     *
     * @param props - The properties to set.
     * @example
     * ```ts
     * const element = document.body.createEl('p');
     * element.setCssProps({ color: 'red', 'font-size': '16px' });
     * ```
     * @official
     */
    setCssProps(props: Record<string, string>): void;

    /**
     * Sets the CSS styles of the element.
     *
     * @param styles - The styles to set.
     * @example
     * ```ts
     * const element = document.body.createEl('p');
     * element.setCssStyles({ color: 'red', fontSize: '16px' });
     * ```
     * @official
     */
    setCssStyles(styles: Partial<CSSStyleDeclaration>): void;

    /**
     * Shows the element by restoring its CSS `display` property, if it was hidden with `hide()`.
     *
     * @example
     * ```ts
     * document.body.show();
     * ```
     * @official
     */
    show(): void;

    /**
     * Toggles the visibility of the element using css `display` property.
     *
     * @param show - Whether to show the element.
     * @example
     * ```ts
     * document.body.toggle(true);
     * document.body.toggle(false);
     * ```
     * @official
     */
    toggle(show: boolean): void;

    /**
     * Toggles the visibility of the element using css `visibility` property.
     *
     * @param visible - Whether to show the element.
     * @example
     * ```ts
     * document.body.toggleVisibility(true);
     * document.body.toggleVisibility(false);
     * ```
     * @official
     */
    toggleVisibility(visible: boolean): void;

    /**
     * Dispatches a bubbling event of the given type on the element.
     *
     * @param eventType - the type of event to trigger.
     * @example
     * ```ts
     * document.body.trigger('click');
     * ```
     * @official
     */
    trigger(eventType: string): void;
  }
}
