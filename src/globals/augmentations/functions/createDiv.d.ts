export {};

declare global {
  /**
   * Creates a new `<div>` element.
   *
   * @param o - The options, or a CSS class to add.
   * @param callback - Called with the new element before it is appended to the parent.
   * @returns The created element.
   * @example
   * ```ts
   * createDiv({ text: 'foo' }, (div) => {
   *     div.createEl('strong', { text: 'bar' });
   * });
   * ```
   * @official
   */
  function createDiv(o?: DomElementInfo | string, callback?: (el: HTMLDivElement) => void): HTMLDivElement;
}
