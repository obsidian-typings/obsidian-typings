/**
 * What hides a popover.
 *
 * @public
 * @unofficial
 */
export interface PopoverDismiss {
  /** Whether the popover is hidden when its anchor is hidden, not only when it is removed. */
  anchorHidden?: boolean;

  /** Whether scrolling the anchor or resizing the window hides the popover. */
  move?: boolean;

  /** Whether a click or a focus outside hides the popover. */
  outside?: boolean;
}
