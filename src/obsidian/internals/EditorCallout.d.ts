/**
 * A callout found in an editor.
 *
 * @public
 * @unofficial
 */
export interface EditorCallout {
  /** The quote depth of the callout. */
  depth: number;

  /** Where the type starts in the line. */
  from: number;

  /** The line of the callout header. */
  line: number;

  /** The type of the callout. */
  type: string;
}
