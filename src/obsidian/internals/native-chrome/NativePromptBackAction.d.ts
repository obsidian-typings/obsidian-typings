/**
 * The back button a prompt asks the native mobile interface to show in its header.
 *
 * @public
 * @unofficial
 */
export interface NativePromptBackAction {
  /** The id of the action sent back when the button is pressed. */
  id: string;

  /** The label of the button. */
  label: string;
}
