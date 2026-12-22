import type { NativePromptAction } from './NativePromptAction.d.ts';

/**
 * An action the native mobile interface shows when a row is swiped.
 *
 * @public
 * @unofficial
 */
export interface NativeSwipeAction {
  /** The label read by screen readers. */
  accessibilityLabel: string;

  /** The action sent back when it is chosen. */
  action: NativePromptAction;

  /** The label. */
  label: string;

  /** The name of the native symbol, such as `list.bullet.rectangle`. */
  symbol: string;
}
