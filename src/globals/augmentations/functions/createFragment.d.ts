export {};

declare global {
  /**
   * Creates a new document fragment.
   *
   * @param callback - Called with the new fragment.
   * @returns The created element.
   * @example
   * ```ts
   * createFragment((fragment) => {
   *     fragment.createEl('p', { text: 'foo' });
   * });
   * ```
   * @official
   */
  function createFragment(callback?: (el: DocumentFragment) => void): DocumentFragment;
}
