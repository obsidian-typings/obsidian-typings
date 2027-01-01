/**
 * A heading of a note, with the start and the end of its section.
 *
 * @public
 * @unofficial
 */
export interface HeadingSection {
  /** Where the section ends in the note. */
  endOffset: number;

  /**
   * The heading text content.
   */
  heading: string;

  /** Where the section starts in the note. */
  startOffset: number;
}
