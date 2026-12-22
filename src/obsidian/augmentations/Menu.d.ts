import type { getMenuConstructor } from '../implementations/constructors/augmentations/getMenuConstructor.d.ts';
import type { MenuAction } from '../internals/MenuAction.d.ts';
import type { MenuSheetState } from '../internals/MenuSheetState.d.ts';
import type { MenuSubmenuConfigRecord } from '../internals/MenuSubmenuConfigRecord.d.ts';
import type { NativeMenuHandle } from '../internals/native-chrome/NativeMenuHandle.d.ts';
import type { SheetPresenter } from '../internals/SheetPresenter.d.ts';
import type { Submenu } from '../internals/Submenu.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A component for context menus.
   */
  interface Menu extends Component, HistoryHandler {
    /**
     * The outermost menu, whose {@link Menu.beforeAction} runs before an action.
     *
     * @unofficial
     */
    readonly actionRoot: Menu;

    /**
     * The currently active submenu, if any.
     *
     * @unofficial
     */
    currentSubmenu?: Menu;

    /**
     * DOM element of the menu.
     *
     * @unofficial
     */
    dom: HTMLElement;

    /**
     * Items and separators contained in the menu.
     *
     * @unofficial
     */
    items: (MenuItem | MenuSeparator)[];

    /**
     * The scope pushed while the menu is shown, or `null`. A scope of its own when the menu is drawn natively.
     *
     * @unofficial
     */
    keyScope: null | Scope;

    /**
     * The native menu.
     *
     * @unofficial
     */
    nativeHandle: NativeMenuHandle | null;

    /**
     * The element {@link Menu.setParentElement} anchored the menu to; it carries the `has-active-menu` class while the
     * menu is shown. `undefined` until it is set, and `null` again once the menu is hidden.
     *
     * @unofficial
     */
    parentEl?: HTMLElement | null;

    /**
     * Parent menu of the current menu.
     *
     * @unofficial
     */
    parentMenu: Menu | null;

    /**
     * Shows the menu in place, or as a sheet on phones; owns the background element the menu used to carry as `bgEl`.
     *
     * @unofficial
     */
    presenter: SheetPresenter;

    /**
     * {@link obsidian#Scope} in which the menu is active.
     *
     * @unofficial
     */
    scope: Scope;

    /**
     * The scrollable container element of the menu.
     *
     * @unofficial
     */
    scrollEl: HTMLElement;

    /**
     * Sections within the menu.
     *
     * @unofficial
     */
    sections: string[];

    /**
     * Which menuitem is currently selected.
     *
     * @unofficial
     */
    selected: number;

    /**
     * The parent menu, while this submenu is shown in its bottom sheet.
     *
     * @unofficial
     */
    sheet: MenuSheetState | null;

    /**
     * Whether to show the macOS writing-tools entries.
     *
     * @unofficial
     */
    showMacWritingTools: boolean;

    /**
     * Stops watching the parent element.
     *
     * @unofficial
     */
    stopWatchingParent: (() => void) | null;

    /**
     * Configurations for the submenu configs.
     *
     * @unofficial
     */
    submenuConfig: MenuSubmenuConfigRecord;

    /**
     * Configuration for menu sections that open as submenus, keyed by section name.
     *
     * @unofficial
     */
    submenuConfigs: MenuSubmenuConfigRecord;

    /**
     * Whether the submenu is currently unloading.
     *
     * @unofficial
     */
    unloading: boolean;

    /**
     * Whether the menu is rendered in native mode.
     *
     * @unofficial
     */
    useNativeMenu: boolean;

    /**
     * Adds a menu item. Only works when menu is not shown yet.
     *
     * @param cb - The callback function.
     * @returns The menu instance.
     * To get the constructor instance, use {@link getMenuConstructor} from `obsidian-typings/implementations`.
     * @example
     * ```ts
     * menu.addItem((item) => {
     *     item.setTitle('foo');
     * });
     * ```
     * @official
     * @since 0.15.3
     */
    addItem(cb: (item: MenuItem) => unknown): this;

    /**
     * Add a section to the menu.
     *
     * @param items - The section names to add.
     * @returns The menu instance.
     * @unofficial
     */
    addSections(items: string[], after?: string): this;

    /**
     * Adds a separator. Only works when menu is not shown yet.
     *
     * @returns The menu instance.
     * @official
     * @since 0.15.3
     */
    addSeparator(): this;

    /**
     * Set the native menu.
     *
     * @param handle - The native menu.
     * @unofficial
     */
    attachNativeHandle(handle: NativeMenuHandle): void;

    /**
     * Called before the action of an item.
     *
     * @unofficial
     */
    beforeAction?(): void;

    /**
     * Close the menu.
     *
     * @deprecated Previously existed to satisfy ClosableComponent.
     * @official
     */
    close(): void;

    /**
     * Close the currently open submenu.
     *
     * @unofficial
     */
    closeSubmenu(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMenuConstructor} from `obsidian-typings/implementations`.
     *
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(): this;

    /**
     * List the actions of the menu and of its submenus, without labels and disabled items.
     *
     * @returns The actions.
     * @unofficial
     */
    getActions(): MenuAction[];

    /**
     * Get the menu that the keyboard controls.
     *
     * @returns The menu.
     * @unofficial
     */
    getKeyboardMenu(): Menu;

    /**
     * Hides the menu when a click occurs outside of it.
     *
     * @param evt - The mouse event.
     * @unofficial
     */
    handleClickOutside(evt: MouseEvent): void;

    /**
     * Hide the menu.
     *
     * @returns The menu instance.
     * @official
     */
    hide(): this;

    /**
     * Callback to execute when the menu is hidden.
     *
     * @unofficial
     */
    hideCallback(): void;

    /**
     * Check whether the clicked element is inside the menu.
     *
     * @param e - The element to check.
     * @returns Whether the element is inside the menu.
     * @unofficial
     */
    isInside(e: HTMLElement): boolean;

    /**
     * Map the items and the items of the submenus.
     *
     * @param mapItem - Maps an item.
     * @param mapSeparator - Maps a separator.
     * @param path - The indexes that lead to this menu.
     * @returns The mapped items.
     * @unofficial
     */
    mapItems<T>(mapItem: (item: MenuItem, path: number[], submenu: null | T[]) => T, mapSeparator: () => T, path?: number[]): T[];

    /**
     * Move selection to the next item in the menu.
     *
     * @param e - Keyboard event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onArrowDown(e: KeyboardEvent): boolean;

    /**
     * Move selection out of the submenu.
     *
     * @param e - Keyboard event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onArrowLeft(e: KeyboardEvent): boolean;

    /**
     * Move selection into the submenu.
     *
     * @param e - Keyboard event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onArrowRight(e: KeyboardEvent): boolean;

    /**
     * Move selection to the previous item in the menu.
     *
     * @param e - Keyboard event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onArrowUp(e: KeyboardEvent): boolean;

    /**
     * Execute selected menu item (does nothing if item is submenu).
     *
     * @param e - Keyboard event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onEnter(e: KeyboardEvent): boolean;

    /**
     * Add a callback to be called when the menu is hidden.
     *
     * @param callback - The callback function.
     * @returns The menu instance.
     * @example
     * ```ts
     * menu.onHide(() => {
     *     console.log('Menu hidden');
     * });
     * ```
     * @official
     */
    onHide(callback: () => unknown): void;

    /**
     * Called when the user navigates back in the history.
     *
     * @official
     */
    onHistoryBack(): void;

    /**
     * Preemptively closes the menu if click is registered on menu item.
     *
     * @param e - Mouse event.
     * @unofficial
     */
    onMenuClick(e: MouseEvent): void;

    /**
     * Opens submenu if mouse is hovering over item with submenu.
     *
     * @param e - Mouse event.
     * @returns Whether the event was handled.
     * @unofficial
     */
    onMouseOver(e: MouseEvent): boolean;

    /**
     * Handles the pointer moving over a menu element.
     *
     * @param evt - The pointer event.
     * @unofficial
     */
    onPointerOver(evt: PointerEvent): void;

    /**
     * Registers dom events and scope for the menu.
     *
     * @param item - {@link obsidian#Menu} item.
     * @unofficial
     */
    openSubmenu(item: MenuItem): void;

    /**
     * Callback that opens the submenu after a delay.
     *
     * @unofficial
     */
    openSubmenuSoon(): void;

    /**
     * Get the menu ready to be shown.
     *
     * @returns Whether there is something to show.
     * @unofficial
     */
    prepareToShow(): boolean;

    /**
     * Run the action of an item and close the menu.
     *
     * @param item - The item.
     * @param $event - The event.
     * @param callback - The action.
     * @unofficial
     */
    runItemAction(item: MenuItem, $event: KeyboardEvent | MouseEvent, callback?: ($event: KeyboardEvent | MouseEvent) => unknown): void;

    /**
     * Select the item at the specified index (after either hovering or arrowing over it).
     *
     * @param index - Index of the item to select.
     * @unofficial
     */
    select(index: number): void;

    /**
     * Selects the menu item containing the given element, optionally opening its submenu immediately.
     *
     * @param el - The element within the item to select.
     * @param immediate - Whether to open the submenu immediately rather than after a delay.
     * @unofficial
     */
    selectElement(el: Node, immediate?: boolean): void;

    /**
     * Set the menu to not use an icon.
     *
     * @returns The menu instance.
     * @official
     */
    setNoIcon(): this;

    /**
     * Set the parent element of the menu (i.e. for workspace leaf context menu).
     *
     * @param el - Element to set as parent.
     * @returns The menu instance.
     * @official
     * @since 0.16.0
     */
    setParentElement(el: HTMLElement): this;

    /**
     * Add a section to the submenu config.
     *
     * @param section - Section to add.
     * @param submenu - {@link Submenu} to add.
     * @returns The menu instance.
     * @unofficial
     */
    setSectionSubmenu(section: string, submenu: Submenu): this;

    /**
     * Set the sheet state.
     *
     * @param sheet - The sheet state.
     * @unofficial
     */
    setSheet(sheet: MenuSheetState | null): void;

    /**
     * Set whether a phone shows the menu as a bottom sheet.
     *
     * @param sheetOnPhone - Whether it does.
     * @returns The menu.
     * @unofficial
     */
    setSheetOnPhone(sheetOnPhone: boolean): this;

    /**
     * Sets whether to show the macOS writing-tools entries.
     *
     * @param show - Whether to show the entries.
     * @returns The menu instance, for chaining.
     * @unofficial
     */
    setShowMacWritingTools(show: boolean): this;

    /**
     * Force this menu to use native or DOM.
     * (Only works on the desktop app)
     *
     * @param useNativeMenu - Whether to use a native menu.
     * @returns The menu instance.
     * @example
     * ```ts
     * menu.setUseNativeMenu(true);
     * ```
     * @official
     * @since 0.16.0
     */
    setUseNativeMenu(useNativeMenu: boolean): this;

    /**
     * Show the menu at the position of the mouse event.
     *
     * @param evt - The mouse event.
     * @returns The menu instance.
     * @example
     * ```ts
     * menu.showAtMouseEvent(evt);
     * ```
     * @official
     * @since 0.12.6
     */
    showAtMouseEvent(evt: MouseEvent): this;

    /**
     * Show the menu at a specific position.
     *
     * @param position - The position of the menu.
     * @param doc - The document. Use if you need to show the menu in another window.
     * @returns The menu instance.
     * @example
     * ```ts
     * menu.showAtPosition({ x: 100, y: 100 });
     * ```
     * @official
     * @since 1.1.0
     */
    showAtPosition(position: MenuPositionDef, doc?: Document): this;

    /**
     * Sort the items in the menu.
     *
     * @unofficial
     */
    sort(): void;

    /**
     * Unselect the currently selected item and closes the submenu.
     *
     * @unofficial
     */
    unselect(): void;
  }

  namespace Menu {
    /**
     * Shows a menu natively, or returns `null` when it cannot be shown natively. Set by the native chrome of the mobile app.
     *
     * @unofficial
     */
    let nativePresenter: ((menu: Menu, position: MenuPositionDef, doc: Document) => NativeMenuHandle | null) | null;

    /**
     * The value a new menu starts its `useNativeMenu` field with.
     *
     * @unofficial
     */
    let useNativeMenu: boolean;

    /**
     * Get or create a menu from a mouse event.
     *
     * @param evt - The mouse event.
     * @returns The menu instance.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link forEvent} instead.
     * @since 1.6.0
     */
    function forEvent__(evt: MouseEvent): Menu;
  }
}
