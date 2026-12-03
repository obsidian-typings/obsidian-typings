import type { ControlButton } from './ControlButton.d.ts';

/**
 * A control button in the header of a view.
 *
 * @public
 * @unofficial
 */
export interface ViewHeaderButton extends ControlButton {
  /** Whether this is the "More options" button. */
  isMore: boolean;
}
