import type { EditorFormattingType } from './EditorFormattingType.d.ts';

/**
 * A format that applies to the text typed next at an empty cursor.
 *
 * @public
 * @unofficial
 */
export interface EditorPendingFormat {
  /** The color of a highlight. */
  color?: null | string;

  /** The format. */
  type: EditorFormattingType;
}
