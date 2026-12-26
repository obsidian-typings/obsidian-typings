import type { IconName } from 'obsidian';

/**
 * An item of a list or a menu of the mobile toolbar.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarMenuItem {
  /** Whether the item is checked. */
  checked?: boolean;

  /** The icon. */
  icon?: IconName;

  /** The title. */
  title: string;

  /**
   * Called when the item is picked.
   *
   * @returns Any value.
   */
  onClick(): unknown;
}
