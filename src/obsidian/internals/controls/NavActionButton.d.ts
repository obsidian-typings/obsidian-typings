/**
 * The button of a navigation action.
 *
 * @public
 * @unofficial
 */
export interface NavActionButton {
  /** The element of the button. */
  el: HTMLElement;

  /** Whether the button was passed in, so that it is not redrawn from the action. */
  owned: boolean;
}
