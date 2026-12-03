/**
 * A button next to a native search field.
 *
 * @public
 * @unofficial
 */
export interface NativeSearchButton {
  /** The element of the button. */
  el: HTMLElement;

  /** The id of the button. */
  id: string;

  /** The menu of the button. */
  menu?: unknown;

  /** The symbol of the button when it is on. */
  selectedSymbol?: string;
}
