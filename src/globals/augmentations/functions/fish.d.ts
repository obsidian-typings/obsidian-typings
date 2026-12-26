export {};

declare global {
  /**
   * Finds the first element in the document that matches the selector, or `null` if none match.
   *
   * @param selector - The selector to find the element with.
   * @returns The first element that matches the selector, or `null` if no match is found.
   * @example
   * ```ts
   * const element = document.body.createEl('p');
   * element.createEl('strong', { cls: 'foo' });
   * console.log(fish('.foo')); // <strong class="foo"></strong>
   * console.log(fish('.bar')); // null
   * ```
   * @official
   */
  function fish(selector: string): HTMLElement | null;
}
