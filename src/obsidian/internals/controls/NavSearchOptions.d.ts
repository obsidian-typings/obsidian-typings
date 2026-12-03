/**
 * Options for the search of a navigation header.
 *
 * @public
 * @unofficial
 */
export interface NavSearchOptions {
  /**
   * Check whether the search button is visible.
   *
   * @returns Whether it is.
   */
  isVisible?(): boolean;

  /**
   * Called when the query changes.
   *
   * @param query - The query.
   * @returns Any value.
   */
  onSearch(query: string): unknown;

  /**
   * Called when the search is shown or hidden.
   *
   * @param showing - Whether the search is shown.
   * @returns Any value.
   */
  onToggle?(showing: boolean): unknown;
}
