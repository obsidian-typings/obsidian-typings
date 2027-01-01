/**
 * Query for fuzzy search, as `prepareQuery()` returns it.
 *
 * @public
 * @unofficial
 */
export interface PreparedQuery {
  /**
   * The fuzzy tokens of the query.
   */
  fuzzy: string[];

  /**
   * The query string.
   */
  query: string;

  /**
   * The tokens of the query.
   */
  tokens: string[];
}
