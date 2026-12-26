export {};

declare module 'obsidian' {
  /**
   * The parts of a text that match a search query, sorted by position. The ranges do not overlap.
   * Pass them to {@link renderMatches} to show the text with the matches highlighted.
   *
   * @deprecated - Added only for typing purposes. Use {@link SearchMatches} instead.
   */
  type SearchMatches__ = SearchMatchPart[];
}
