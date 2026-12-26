export {};

declare global {
  /**
   * Creates a new `<span>` element.
   *
   * @param o - The options, or a CSS class to add.
   * @param callback - Called with the new element before it is appended to the parent.
   * @returns The created element.
   * @example
   * ```ts
   * createSpan({ text: 'foo' }, (span) => {
   *     span.createEl('strong', { text: 'bar' });
   * });
   * ```
   * @official
   */
  function createSpan(o?: DomElementInfo | string, callback?: (el: HTMLSpanElement) => void): HTMLSpanElement;
}
