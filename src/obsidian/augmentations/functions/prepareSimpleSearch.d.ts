import type { SearchResult } from 'obsidian';

export {};

declare module 'obsidian' {
  /**
   * Construct a simple search callback that runs on a target string.
   *
   * The callback searches only the string you pass to it, not the vault. Every word of the query must appear
   * in the text, in any order. Case and accents are ignored. See {@link SearchResult} for an example.
   *
   * @param query - the space-separated words.
   * @returns A function that runs the search on a text, returning the result or `null` if the text does not match.
   * An empty query matches every text, with no matched ranges.
   *
   * @official
   */

  export function prepareSimpleSearch(query: string): (text: string) => null | SearchResult;
}
