import type { SearchResult } from 'obsidian';

export {};

declare module 'obsidian' {
  /**
   * Construct a fuzzy search callback that runs on a target string.
   * Performance may be an issue if you are running the search for more than a few thousand times.
   * If performance is a problem, consider using `prepareSimpleSearch` instead.
   *
   * The callback searches only the string you pass to it, not the vault. The characters of the query must
   * appear in the text in the same order, but they do not have to be adjacent: `hlo` matches `Hello`.
   * Case and accents are ignored. See {@link SearchResult} for an example.
   *
   * @param query - the fuzzy query.
   * @returns A function that runs the search on a text, returning the result or `null` if the text does not match.
   * An empty query matches every text, with no matched ranges.
   *
   * @official
   */

  export function prepareFuzzySearch(query: string): (text: string) => null | SearchResult;
}
