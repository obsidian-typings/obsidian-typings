import type { getMenuItemConstructor } from '../implementations/constructors/augmentations/getMenuItemConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A menu item.
   */
  interface MenuItem {
    /**
     * The label for screen readers, when the quick title is too short.
     *
     * @unofficial
     */
    accessibilityLabel: null | string;

    /**
     * Whether the menu item is checked.
     *
     * @unofficial
     */
    checked: boolean | null;

    /**
     * Check icon element of the menu item, only present if the item is checked.
     *
     * @unofficial
     */
    checkIconEl?: HTMLElement;

    /**
     * Whether the menu item is disabled.
     *
     * @unofficial
     */
    disabled: boolean;

    /**
     * Dom element of the menu item.
     *
     * @unofficial
     */
    dom: HTMLElement;

    /**
     * Icon element of the menu item.
     *
     * @unofficial
     */
    iconEl: HTMLElement;

    /**
     * {@link obsidian#Menu} the item is in.
     *
     * @unofficial
     */
    menu: Menu;

    /**
     * The short title for the row of quick actions.
     *
     * @unofficial
     */
    quickTitle: null | string;

    /**
     * The section the item belongs to.
     *
     * @unofficial
     */
    section: string;

    /**
     * The submenu that is attached to the item.
     *
     * @unofficial
     */
    submenu: Menu | null;

    /**
     * Title of the menu item.
     *
     * @unofficial
     */
    titleEl: HTMLElement;

    /**
     * The callback that is executed when the menu item is clicked.
     *
     * @unofficial
     */
    callback?(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMenuItemConstructor} from `obsidian-typings/implementations`.
     *
     * @param menu - The menu.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(menu: unknown): this;

    /**
     * Executes the callback of the onClick event (if not disabled).
     *
     * @param e - Mouse or keyboard event.
     * @unofficial
     */
    handleEvent(e: KeyboardEvent | MouseEvent): void;

    /**
     * Whether the item has a callback.
     *
     * @returns Whether it has.
     * @unofficial
     */
    get hasAction(): boolean;

    /**
     * Set the callback function to be called when the menu item is clicked.
     *
     * @param callback - The callback function.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.onClick(() => {
     *     console.log('Menu item clicked');
     * });
     * ```
     * @official
     */
    onClick(callback: (evt: KeyboardEvent | MouseEvent) => unknown): this;

    /**
     * Remove the icon element from the menu item.
     *
     * @unofficial
     */
    removeIcon(): void;

    /**
     * Calls {@link setChecked}, prefer usage of that function instead.
     *
     * @param active - Whether the menu item should be checked.
     * @returns The menu item instance.
     * @deprecated
     * @unofficial
     */
    setActive(active: boolean): this;

    /**
     * Set the checked state of the menu item.
     *
     * @param checked - Whether the menu item is checked.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setChecked(true);
     * ```
     * @official
     * @since 0.16.2
     */
    setChecked(checked: boolean | null): this;

    /**
     * Set the disabled state of the menu item.
     *
     * @param disabled - Whether the menu item is disabled.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setDisabled(true);
     * ```
     * @official
     * @since 0.15.0
     */
    setDisabled(disabled: boolean): this;

    /**
     * Set the icon of the menu item.
     *
     * @param icon - ID of the icon, can use any icon loaded with {@link obsidian#addIcon} or from the built-in lucide library.
     * @see The Obsidian icon library includes the {@link https://lucide.dev/ Lucide icon library}, any icon name from their site will work here.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setIcon('dice');
     * ```
     * @official
     * @since 0.16.2
     */
    setIcon(icon: IconName | null): this;

    /**
     * Set the menu item to be a label.
     *
     * @param isLabel - Whether the menu item is a label.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setIsLabel(true);
     * ```
     * @official
     * @since 0.15.0
     */
    setIsLabel(isLabel: boolean): this;

    /**
     * Set the short title for the row of quick actions.
     *
     * @param title - The short title.
     * @param accessibilityLabel - The label for screen readers.
     * @returns The menu item.
     * @unofficial
     */
    setQuickTitle(title: string, accessibilityLabel?: null | string): this;

    /**
     * Sets the section this menu item should belong in.
     * To find the section IDs of an existing menu, inspect the DOM elements
     * to see their `data-section` attribute.
     *
     * @param section - The section of the menu item.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setSection('danger');
     * ```
     * @official
     * @since 0.15.3
     */
    setSection(section: string): this;

    /**
     * Create a submenu on the menu item.
     *
     * @returns The created submenu.
     * @tutorial Creates the foldable menus with more options as seen when you right-click in the editor (e.g. 'Insert', 'Format', ...).
     * @unofficial
     */
    setSubmenu(): Menu;

    /**
     * Set the title of the menu item.
     *
     * @param title - The title of the menu item.
     * @returns The menu item instance.
     * @example
     * ```ts
     * menuItem.setTitle('foo');
     *
     * const fragment = createFragment();
     * fragment.createEl('strong', { text: 'bar' });
     * menuItem.setTitle(fragment);
     * ```
     * @official
     */
    setTitle(title: DocumentFragment | string): this;

    /**
     * Add warning styling to the menu item.
     *
     * @param warning - Whether the menu item should be styled as a warning.
     * If set to `true` the {@link obsidian#MenuItem}'s title and icon will become red. Or whatever color is applied to the class 'is-warning' by a theme.
     * @returns The menu item instance.
     * @unofficial
     * @since 0.15.0
     */
    setWarning(warning: boolean): this;
  }

  namespace MenuItem {
    /**
     * Creates a menu item.
     *
     * @param menu - The menu the item belongs to.
     * @returns The menu item.
     *
     * @unofficial
     */
    function create(menu: Menu): MenuItem;
  }
}
