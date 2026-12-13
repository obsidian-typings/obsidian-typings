/**
 * The opening fence of a code block found in an editor.
 *
 * @public
 * @unofficial
 */
export interface EditorCodeFence {
  /** The offset where the language starts. */
  from: number;

  /** The language of the code block. */
  language: string;
}
