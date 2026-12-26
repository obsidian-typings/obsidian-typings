export {};

declare global {
  /**
   * Creates a new element.
   *
   * @typeParam K - The type of the element to create.
   * @param tag - The tag name of the element to create.
   * @param o - The options, or a CSS class to add.
   * @param callback - Called with the new element before it is appended to the parent.
   * @returns The created element.
   * @example
   * ```ts
   * createEl('p', { text: 'foo' }, (p) => {
   *     p.createEl('strong', { text: 'bar' });
   * });
   * ```
   * @official
   */
  function createEl<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    o?: DomElementInfo | string,
    callback?: (el: HTMLElementTagNameMap[K]) => void
  ): HTMLElementTagNameMap[K];
}
