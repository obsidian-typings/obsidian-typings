/**
 * A press of a native button that waits for its menu.
 *
 * @public
 * @unofficial
 */
export interface NativeMenuPress {
  /** The key the menu of the button is remembered by. */
  menuKey: string | undefined;

  /** The id of the request. */
  request: number;
}
