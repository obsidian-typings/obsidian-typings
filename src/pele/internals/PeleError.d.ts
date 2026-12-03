/**
 * An error in a diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleError extends Error {
  /** The kind of error, such as `'syntax'`, `'limit'` or `'unsupported-diagram'`. */
  code: string;

  /** The column, or 0. */
  column: number;

  /** The line, or 0. */
  line: number;

  /** The Mermaid name of the diagram type. */
  mermaidType: null | string;

  /** The text around the error. */
  snippet: string;

  /** The Pele name of the diagram type. */
  type: null | string;
}
