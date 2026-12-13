/**
 * The back button of the header of a suggest modal.
 *
 * @public
 * @unofficial
 */
export interface SuggestModalHeaderBackButton {
  /** The tooltip of the button. */
  tooltip: string;

  /**
   * Called when the button is clicked.
   *
   * @param evt - The click event.
   */
  onClick(evt: MouseEvent): void;
}
