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

  /** Show the suggestions in the page again, because the native list cannot be shown any more. */
  restore(): void;
}
