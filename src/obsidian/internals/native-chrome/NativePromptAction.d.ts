/**
 * An action the native mobile interface sends back to a prompt, such as a swipe on a row or the back button of its header.
 *
 * @public
 * @unofficial
 */
export interface NativePromptAction {
  /** The id of the action, such as `searchFileMenu` or `back`. */
  id: string;

  /** The menu key of the row the action is on, when it is on a row. */
  menuKey?: string;
}
