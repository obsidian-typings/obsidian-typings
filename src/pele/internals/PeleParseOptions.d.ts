/**
 * Options for parsing a diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleParseOptions {
  /** The diagram configuration. */
  config?: Record<string, unknown>;

  /** The longest source, in characters. */
  limit?: number;

  /** The largest number of edges. */
  maxEdges?: number;
}
