/**
 * A single frontmatter property: its key, widget type and value.
 *
 * @typeParam T - The type of the property value.
 * @public
 * @unofficial
 */
export interface PropertyEntry<T> {
  /**
   * Property key.
   */
  key: string;

  /**
   * Property widget type.
   */
  type: string;

  /**
   * Property value.
   */
  value: T;
}
