export {};

declare module 'obsidian' {
  /**
   * A {@link Reference} with a position in the note.
   */
  interface ReferenceCache extends Reference, CacheItem {
  }
}
