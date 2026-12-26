export {};

declare module 'obsidian' {
  /**
   * An object that contains a search result. Extend it with the item the result belongs to,
   * such as a file, to sort your items with {@link sortSearchResults}.
   *
   * @since 0.9.21
   */
  interface SearchResultContainer {
    /**
     * The search result.
     *
     * @official
     */
    match: SearchResult;
  }
}
