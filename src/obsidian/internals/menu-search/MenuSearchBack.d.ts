/**
 * How a menu search goes back to the prompt it came from.
 *
 * @public
 * @unofficial
 */
export interface MenuSearchBack {
  /** The label of the native back button. */
  nativeLabel: string;

  /** The tooltip of the back button. */
  tooltip: string;

  /** Called to go back, after the modal is closed. */
  onBack(): void;
}
