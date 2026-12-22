import type { EditorFormattingType } from './EditorFormattingType.d.ts';

/**
 * The formatting of a selection.
 *
 * @public
 * @unofficial
 */
export interface EditorFormattingInfo extends Record<EditorFormattingType, boolean> {
  /** The heading level of the selected lines, or `0`. */
  headingLevel: number;

  /** The color of the highlight, or an empty string. */
  highlightColor: string;

  /** Whether all selected lines have the same heading level. */
  uniformHeading: boolean;
}
