/**
 * A link in a Pele diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleLink {
  /** The id of the linked node. */
  id: string;

  /** Other fields of the link. */
  [key: string]: unknown;
}
