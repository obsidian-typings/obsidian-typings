/**
 * Range of an image in a live preview editor.
 *
 * @public
 * @unofficial
 */
export interface LivePreviewImageRange {
  /** Document offset the image ends at. */
  end: number;

  /** Document offset the image starts at. */
  start: number;
}
