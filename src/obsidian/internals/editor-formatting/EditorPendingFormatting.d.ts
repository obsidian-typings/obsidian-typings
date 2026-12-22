import type { EditorPendingFormat } from './EditorPendingFormat.d.ts';

/**
 * The formats turned on at the empty cursors of the editor, before any text is typed in them.
 *
 * @public
 * @unofficial
 */
export interface EditorPendingFormatting {
  /** The offsets the text being composed starts at, one for each of {@link EditorPendingFormatting.positions}. Set while an input method composes. */
  composedFrom?: number[];

  /** The formats. */
  formats: EditorPendingFormat[];

  /** The offsets of the cursors. */
  positions: number[];
}
