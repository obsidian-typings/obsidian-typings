import type {
  Menu,
  MenuPositionDef
} from 'obsidian';

import type { NativeAlertHandle } from './NativeAlertHandle.d.ts';
import type { NativeMenuHandle } from './NativeMenuHandle.d.ts';

/**
 * The native menus and alerts.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeMenus {
  /**
   * Show a menu.
   *
   * @param menu - The menu.
   * @param position - Where to show it.
   * @param doc - The document.
   * @returns The native menu, or `null` when it cannot be shown natively.
   */
  show(menu: Menu, position: MenuPositionDef, doc: Document): NativeMenuHandle | null;

  /**
   * Show an alert.
   *
   * @param alert - The description of the alert.
   * @param onPick - Called with the picked action and the value of the field.
   * @returns The alert, or `null` when it cannot be shown natively.
   */
  showAlert(alert: unknown, onPick: (index: number, value: null | string) => void): NativeAlertHandle | null;
}
