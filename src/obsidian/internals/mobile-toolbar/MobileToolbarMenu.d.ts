import type { MobileToolbarMenuItem } from './MobileToolbarMenuItem.d.ts';
import type { MobileToolbarSubmenu } from './MobileToolbarSubmenu.d.ts';

/**
 * A menu of the mobile toolbar.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarMenu {
  /** The items. */
  items: MobileToolbarMenuItem[];

  /** The submenu at the end. A list shows its items after the others. */
  more?: MobileToolbarSubmenu;
}
