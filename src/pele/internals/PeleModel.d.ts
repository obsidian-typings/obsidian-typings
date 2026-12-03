/**
 * A parsed diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleModel {
  /** The Mermaid name of the diagram type. */
  readonly mermaidType: string;

  /** Other fields of the model. */
  [key: string]: unknown;
}
