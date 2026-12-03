import type { TooltipOptions } from 'obsidian';

/**
 * Options for a control button.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonOptions {
  /** The element that holds the icon. `null` leaves the icon alone, `undefined` uses the button element. */
  iconEl?: HTMLElement | null;

  /** The role of the button in its group. */
  role?: string;

  /** Tooltip options. Without them the title is not shown as a tooltip. */
  tooltip?: TooltipOptions;
}
