/**
 * Information about a heading section in a note, including its text and position range.
 *
 * @public
 * @unofficial
 */
export interface HeadingInfo {
  /** Where the section ends in the note. */
  endOffset: number;

  /**
   * The heading text content.
   */
  heading: string;

  /** Where the section starts in the note. */
  startOffset: number;
}
