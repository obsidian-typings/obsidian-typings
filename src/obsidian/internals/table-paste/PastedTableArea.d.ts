/**
 * The cells a pasted table covers.
 *
 * @public
 * @unofficial
 */
export interface PastedTableArea {
  /** The last row. */
  bottom: number;

  /** The last column. */
  end: number;

  /** The first column. */
  start: number;

  /** The first row. */
  top: number;
}
