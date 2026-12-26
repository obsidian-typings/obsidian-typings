import type { SearchResult } from 'obsidian';

export {};

declare module 'obsidian' {
  /**
   * Render text with the matches of a search result highlighted.
   *
   * @param el - The element to append the rendered text to.
   * @param text - The text that was searched.
   * @param result - The search result.
   * @param offset - An offset to add to each match position before highlighting.
   *
   * @example
   * ```ts
   * renderResults(document.body, 'Hello, world', {
   *     score: 0.5,
   *     matches: [[0, 5]],
   * }); // <span class="suggestion-highlight">Hello</span>, world
   * ```
   *
   * @official
   */

  export function renderResults(el: HTMLElement, text: string, result: SearchResult, offset?: number): void;
}
