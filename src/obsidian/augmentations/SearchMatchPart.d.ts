export {};

declare module 'obsidian' {
  /**
   * A text range `[fromOffset, toOffset]`, as offsets in the text that was searched.
   * `toOffset` is exclusive, so `text.slice(fromOffset, toOffset)` is the matched part.
   *
   * @deprecated - Added only for typing purposes. Use {@link SearchMatchPart} instead.
   */
  type SearchMatchPart__ = [number, number];
}
