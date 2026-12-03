/**
 * Owns the native suggestion list.
 *
 * @public
 * @unofficial
 */
export interface NativeSuggestionOwner {
  /**
   * Pick a suggestion.
   *
   * @param index - The index of the suggestion.
   */
  pick(index: number): void;
}
