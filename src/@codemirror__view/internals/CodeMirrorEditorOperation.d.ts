/**
 * The batch of work an editor is in the middle of. Nested operations share one of these, and the
 * editor only reacts to what happened once the outermost one ends.
 *
 * @public
 * @unofficial
 */
export interface CodeMirrorEditorOperation {
  /**
   * The start of the first changed range so far, as an offset in the changed document.
   */
  $changeStart?: null | number;

  /**
   * How deeply operations are currently nested. The operation ends when this reaches zero.
   */
  $d: number;

  /**
   * The first change made during this operation. Each change links to the next one.
   */
  change?: unknown;

  /**
   * The `change` listeners to call when this operation ends.
   */
  changeHandlers?: ((...args: never[]) => void)[];

  /**
   * Whether the cursor moved during this operation.
   */
  cursorActivity?: boolean;

  /**
   * The `cursorActivity` listeners to call when this operation ends.
   */
  cursorActivityHandlers?: ((...args: never[]) => void)[];

  /**
   * Whether this operation was started by the Vim layer.
   */
  isVimOp?: boolean;

  /**
   * The most recent change made during this operation.
   */
  lastChange?: unknown;
}
