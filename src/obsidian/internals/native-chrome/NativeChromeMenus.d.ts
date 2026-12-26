import type {
  App,
  Debouncer,
  Menu,
  MenuPositionDef
} from 'obsidian';

import type { NativeAlertHandle } from './NativeAlertHandle.d.ts';
import type { NativeMenuEntry } from './NativeMenuEntry.d.ts';
import type { NativeMenuHandle } from './NativeMenuHandle.d.ts';
import type { NativeMenuPress } from './NativeMenuPress.d.ts';
import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';

/**
 * The native menus and alerts.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeMenus {
  /** Called with the picked action of each shown alert, by the id of the alert. */
  alerts: Map<number, (index: number, values: string[]) => void>;

  /** The app. */
  app: App;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** The frontmatter of the active note when it was last checked, as JSON. */
  lastFrontmatter: string;

  /** The menus that are shown, by id. */
  menus: Map<number, NativeMenuEntry>;

  /** The id of the next alert. */
  nextAlertId: number;

  /** The id of the next menu. */
  nextMenuId: number;

  /** The press that waits for its menu. */
  pendingPress: NativeMenuPress | null;

  /** The documents that are being touched. */
  pressedDocs: WeakSet<Document>;

  /** Tells the native side to ask again for the menus of its bars. */
  refreshBarMenus: Debouncer<[], void>;

  /** The documents whose touches are watched. */
  watchedDocs: WeakSet<Document>;

  /**
   * Answer a request with a menu, or decline it when the menu cannot be shown natively.
   *
   * @param request - The id of the request.
   * @param menu - The menu.
   * @param doc - The document.
   */
  answer(request: number | undefined, menu: Menu | undefined, doc: Document): void;

  /**
   * Hide a menu that the native side has closed.
   *
   * @param id - The id of the menu.
   */
  closeMenu(id: number): void;

  /**
   * Tell the native side that there is no menu for a request.
   *
   * @param request - The id of the request.
   */
  decline(request: number | undefined): void;

  /**
   * Pick an action of an alert.
   *
   * @param id - The id of the alert.
   * @param index - The index of the action.
   * @param values - The values of the fields.
   */
  pickAlertAction(id: number, index: number, values: string[]): void;

  /**
   * Click an item of a menu.
   *
   * @param id - The id of the menu.
   * @param path - The index of the item in each menu on the way to it, joined with `.`.
   */
  pickMenuItem(id: number, path: string): void;

  /**
   * Post a menu to the native side.
   *
   * @param menu - The menu.
   * @param doc - The document.
   * @param position - Where to show it.
   * @param request - The id of the request the menu answers.
   * @param menuKey - The key the menu is remembered by.
   * @returns The native menu.
   */
  present(menu: Menu, doc: Document, position: MenuPositionDef | null, request: null | number, menuKey?: string): NativeMenuHandle;

  /**
   * Press a button in the page, and answer the request with the menu it opens.
   *
   * @param request - The id of the request, or `undefined` for a press that does not ask for a menu.
   * @param menuKey - The key the menu is remembered by.
   * @param press - Presses the button in the page.
   */
  request(request: number | undefined, menuKey: string | undefined, press: () => void): void;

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
   * @param onPick - Called with the picked action and the values of the fields.
   * @returns The alert, or `null` when it cannot be shown natively.
   */
  showAlert(alert: unknown, onPick: (index: number, values: string[]) => void): NativeAlertHandle | null;
}
