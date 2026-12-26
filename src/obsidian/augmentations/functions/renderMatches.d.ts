export {};

declare module 'obsidian' {
  /**
   * Render text with the given matches highlighted.
   *
   * @param el - The element to append the rendered text to.
   * @param text - The text that was searched.
   * @param matches - The matches to render.
   * @param offset - An offset to add to each match position before highlighting.
   *
   * @example
   * ```ts
   * renderMatches(document.body, 'Hello, world', [[0, 5]]); // <span class="suggestion-highlight">Hello</span>, world
   * ```
   *
   * @official
   */

  export function renderMatches(
    el: DocumentFragment | HTMLElement,
    text: string,
    matches: null | SearchMatches,
    offset?: number
  ): void;
}
