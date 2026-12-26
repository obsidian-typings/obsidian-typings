/**
 * A key pressed on the custom keyboard.
 *
 * @public
 * @unofficial
 */
export interface MobileKeyboardCommandEvent {
  /** The id of the command, or of a key such as `return`, `backspace` or `select-all`. */
  commandId: string;

  /** The end of the selection that an arrow key moves. */
  edge?: 'end' | 'start';

  /** Whether selecting with the arrow keys is turned on, for the `select` key. */
  on?: boolean;
}
