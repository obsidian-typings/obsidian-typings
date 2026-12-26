import type { ControlButtonMenuPosition } from './ControlButtonMenuPosition.d.ts';

/**
 * The menu of a control button.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonMenu {
  /** Whether the menu is a large one. */
  large?: boolean;

  /** What opens the menu. `'tap'` opens it when the button is clicked. */
  on: string;

  /** The title the native mobile interface shows instead of the title of the button. */
  title?: string;

  /**
   * Show the menu.
   *
   * @param position - Where to show it.
   */
  show(position: ControlButtonMenuPosition): void;
}
