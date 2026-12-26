/**
 * What a native notice shows.
 *
 * @public
 * @unofficial
 */
export interface NativeNoticeContent {
  /** The titles of the buttons. */
  actions: string[];

  /** The progress between `0` and `1`, or `null` when it is not known. It is missing for a notice without progress. */
  progress?: null | number;

  /** The message. */
  text: string;
}
