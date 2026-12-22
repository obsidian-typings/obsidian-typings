/**
 * The options of a native sheet opened for a modal.
 *
 * @public
 * @unofficial
 */
export interface ModalWindowSheetOptions {
  /** Whether the sheet covers half of the screen. */
  halfHeight?: boolean;

  /** What draws the header of the sheet. */
  header?: unknown;

  /** The title of the sheet. */
  title: string;
}
