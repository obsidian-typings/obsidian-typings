/**
 * A window or sheet opened for a modal.
 *
 * @public
 * @unofficial
 */
export interface ModalWindow {
  /** The window. */
  win: Window;

  /**
   * Close the window and drop what was set up for it.
   *
   * @param shouldRestoreSelection - Whether to restore the text selection of the window below. Only a native sheet does. Defaults to `true`.
   */
  cleanup(shouldRestoreSelection?: boolean): void;
}
