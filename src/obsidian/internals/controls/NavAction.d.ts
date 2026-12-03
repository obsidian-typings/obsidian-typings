import type {
  IconName,
  Menu
} from 'obsidian';

/**
 * An action of a navigation header. It is shown as a button, or as an item of the "More options" menu.
 *
 * @public
 * @unofficial
 */
export interface NavAction {
  /** The menu section of the action. */
  section?: string;

  /**
   * Get the icon.
   *
   * @returns The icon.
   */
  icon(): IconName;

  /**
   * Check whether the action is on.
   *
   * @returns Whether it is.
   */
  isChecked?(): boolean;

  /**
   * Check whether the action is enabled.
   *
   * @returns Whether it is.
   */
  isEnabled?(): boolean;

  /**
   * Check whether the action is visible.
   *
   * @returns Whether it is.
   */
  isVisible?(): boolean;

  /**
   * Run the action.
   *
   * @param $event - The event that ran it.
   * @returns Any value.
   */
  onClick?($event: KeyboardEvent | MouseEvent): unknown;

  /**
   * Fill the submenu of the action.
   *
   * @param menu - The menu to fill.
   */
  onSubmenu?(menu: Menu): void;

  /**
   * Get the title.
   *
   * @returns The title.
   */
  title(): string;
}
