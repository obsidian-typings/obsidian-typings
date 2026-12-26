import type { MobileToolbarMenuItem } from './MobileToolbarMenuItem.d.ts';

/**
 * The submenu at the end of a menu of the mobile toolbar.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarSubmenu {
  /** The items. */
  items: MobileToolbarMenuItem[];

  /** The title of the item that opens it. */
  title: string;
}
