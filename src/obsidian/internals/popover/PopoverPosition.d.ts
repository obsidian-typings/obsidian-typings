/**
 * How a popover is placed next to its anchor.
 *
 * @public
 * @unofficial
 */
export interface PopoverPosition {
  /** The side of the anchor the popover is aligned to. */
  align?: 'center' | 'left' | 'right';

  /** Whether the popover is made shorter when it does not fit. */
  fitHeight?: boolean;

  /** The gap between the popover and the anchor, in pixels. */
  gap?: number;
}
