/**
 * The text of a note, split into its content and its properties.
 *
 * @public
 * @unofficial
 */
export interface NoteParts {
  /** The text below the properties. */
  content: string;

  /** The properties. */
  frontmatter?: Record<string, unknown>;
}
