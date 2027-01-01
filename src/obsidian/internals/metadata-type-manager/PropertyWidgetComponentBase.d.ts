import type { FocusSelection } from '../FocusSelection.d.ts';

/**
 * Base class for property widget components.
 *
 * @public
 * @unofficial
 */
export interface PropertyWidgetComponentBase {
  /**
   * The type of the property widget.
   */
  type: string;

  /**
   * Finish editing in the popover of the widget. The metadata editor calls it on every rendered widget when it is cleared, so a custom widget needs it too. Only the date widgets do something in it.
   */
  finishPopoverEdit?(): void;

  /**
   * Focus the property widget.
   *
   * @param mode - The focus mode.
   */
  focus(mode?: FocusSelection): void;
}
