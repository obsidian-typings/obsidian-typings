import type { DatePropertyInput } from './DatePropertyInput.d.ts';
import type { PropertyWidgetComponentBase } from './PropertyWidgetComponentBase.d.ts';

/**
 * Base interface for date property widget components.
 *
 * @public
 * @unofficial
 */
export interface DatePropertyWidgetComponentBase extends PropertyWidgetComponentBase {
  /** The input. */
  dateInput: DatePropertyInput;

  /** Whether the property has a time. */
  includeTime: boolean;

  /** The formats the value is parsed with. */
  inputFormats: string[];

  /**
   * The value of the property widget.
   */
  value: string;

  /** Finish editing in the popover. */
  finishPopoverEdit(): void;

  /** Called when the date changes. */
  onDateChange(): void;
}
