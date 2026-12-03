import type {
  Menu,
  MenuItem
} from 'obsidian';

/**
 * The state of a submenu shown in the bottom sheet of its parent menu.
 *
 * @public
 * @unofficial
 */
export interface MenuSheetState {
  /** The item that goes back to the parent menu. */
  backItem: MenuItem;

  /** The parent menu. */
  menu: Menu;
}
