import type { SearchResultContainer } from 'obsidian';

export {};

declare module 'obsidian' {
  /**
   * Sort search results by score, with the best match first. The array is sorted in place.
   *
   * @param results - The search results to sort.
   *
   * @example
   * ```ts
   * sortSearchResults([{ match: { score: 1, matches: [[0, 3]]} }]);
   * ```
   *
   * @official
   */

  export function sortSearchResults(results: SearchResultContainer[]): void;
}
