/**
 * A window or sheet opened for a modal.
 *
 * @public
 * @unofficial
 */
export interface ModalWindow {
  /** The window. */
  win: Window;

  /** Close the window and drop what was set up for it. */
  cleanup(): void;
}
