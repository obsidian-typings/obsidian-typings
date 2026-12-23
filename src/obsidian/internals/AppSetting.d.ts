import type {
  App,
  EventRef,
  Modal,
  PluginSettingTab,
  SearchComponent,
  SettingTab
} from 'obsidian';

import type { getAppSettingConstructor } from '../implementations/constructors/internals/getAppSettingConstructor.d.ts';
import type { ControlButton } from './controls/ControlButton.d.ts';
import type { ControlButtonGroup } from './controls/ControlButtonGroup.d.ts';
import type { ModalWindow } from './ModalWindow.d.ts';
import type { ModalWindowHost } from './ModalWindowHost.d.ts';
import type { ScreenSlide } from './motion/ScreenSlide.d.ts';
import type { SlideScreens } from './motion/SlideScreens.d.ts';
import type { NativeSearch } from './native-chrome/NativeSearch.d.ts';
import type { BuiltInSettingTabsMapping } from './setting-tabs/BuiltInSettingTabsMapping.d.ts';
import type { InternalPluginSettingTab } from './setting-tabs/InternalPluginSettingTab.d.ts';
import type { SettingTabNavigationOptions } from './setting-tabs/SettingTabNavigationOptions.d.ts';

/**
 * The settings modal for the application, managing core and plugin setting tabs.
 *
 * @public
 * @unofficial
 */
export interface AppSetting extends Modal {
  /**
   * Current active tab of the settings modal.
   */
  activeTab: null | SettingTab;

  /** The back button. */
  backButton: ControlButton;

  /**
   * Container element containing the community plugins
   */
  communityPluginTabContainer: HTMLElement;

  /**
   * Container element containing the community plugins header.
   */
  communityPluginTabHeaderGroup: HTMLElement;

  /**
   * Container element containing the core plugins.
   */
  corePluginTabContainer: HTMLElement;

  /**
   * Container element containing the core plugins header.
   */
  corePluginTabHeaderGroup: HTMLElement;

  /**
   * Feedback banner element.
   */
  feedbackBanner: unknown;

  /** The buttons in the header. */
  headerButtons: ControlButtonGroup;

  /** The tabs that are not shown. */
  hiddenTabs: Set<SettingTab>;

  /**
   * Whether the settings search is currently active.
   */
  isSearchActive: boolean;

  /** Whether the settings are shown as a native sheet. */
  isSheet: boolean;

  /**
   * Previously opened tab ID.
   */
  lastTabId: string;

  /**
   * Timestamp of the last Vim `g` keypress, used to detect `gg`.
   */
  lastVimGTimestamp: number;

  /** The search field, as the native interface shows it. */
  nativeSearch: NativeSearch;

  /**
   * The stack of open sub-pages.
   */
  pageStack: unknown[];

  /**
   * List of all plugin tabs (core and community, ordered by precedence).
   */
  pluginTabs: (InternalPluginSettingTab | PluginSettingTab)[];

  /** The window or native sheet the settings are open in, or `null` when they are open in the main window. */
  readonly popout: ModalWindow | null;

  /**
   * The local-storage key used to persist the popout-window state, or `null` when the settings are not open in a popout.
   */
  popoutStorageKey: null | string;

  /**
   * The search input component.
   */
  searchComponent: SearchComponent;

  /**
   * The internal index used to search settings.
   */
  searchIndex: unknown;

  /**
   * The navigable items shown for the current search results.
   */
  searchNavItems: unknown[];

  /**
   * The container element for search results.
   */
  searchResultsEl: HTMLElement;

  /**
   * List of all core settings tabs (editor, files & links, ...).
   */
  settingTabs: SettingTab[];

  /** Slides between the screens. */
  slide: ScreenSlide;

  /**
   * Container element containing the core settings.
   */
  tabContainer: HTMLElement;

  /**
   * Container for currently active settings tab.
   */
  tabContentContainer: HTMLElement;
  /**
   * The container element for the vertical tab header group.
   */
  tabGroupContainerEl: HTMLElement;

  /**
   * Container for all settings tabs.
   */
  tabHeadersEl: HTMLElement;

  /**
   * The navigable tab items in the sidebar.
   */
  tabNavItems: unknown[];

  /** The screen of the active tab. */
  tabScreenEl: HTMLDivElement;

  /** The title on the screen of the active tab. */
  tabTitleEl: HTMLDivElement;

  /**
   * The element displaying the current page title.
   */
  titleTextEl: HTMLElement;

  /** Opens and closes the window or native sheet of the settings. */
  windowHost: ModalWindowHost;
  /**
   * The title given to the popout window.
   */
  windowTitle: string;

  /**
   * Activates the navigable nav item matching the given element.
   *
   * @param el - The nav item element to activate.
   */
  activateNavItem(el: HTMLElement): void;
  /**
   * Activates the setting item for the given element (clicks it).
   *
   * @param el - The setting item element to activate.
   */
  activateSettingItem(el: HTMLElement): void;

  /**
   * Add a new plugin tab to the settings modal.
   *
   * @param tab - Tab to add.
   */
  addSettingTab(tab: SettingTab): void;

  /**
   * Closes and hides every open sub-page.
   */
  clearPageStack(): void;
  /**
   * Closes the currently active tab.
   */
  closeActiveTab(): void;

  /**
   * Closes the top-most sub-page.
   */
  closePage(): void;
  /**
   * Constructor.
   *
   * To get the constructor instance, use {@link getAppSettingConstructor} from `obsidian-typings/implementations`.
   *
   * @param app - The app.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(app: App): this;

  /**
   * Finds a built-in setting tab by its ID.
   *
   * @typeParam Id - The type of the tab ID.
   * @param id - The tab ID.
   * @returns The tab.
   */
  findTabById<Id extends keyof BuiltInSettingTabsMapping>(id: Id): BuiltInSettingTabsMapping[Id];

  /**
   * Finds a core or plugin setting tab by its ID.
   *
   * @param id - The tab ID.
   * @returns The tab, or `null` if none has that ID.
   */
  findTabById(id: string): null | SettingTab;

  /**
   * Focuses the given nav item.
   *
   * @param navItem - The nav item to focus.
   */
  focusNavItem(navItem: unknown): void;

  /**
   * Focuses the nav item at the given index. Does nothing when there is no item at that index.
   *
   * @param index - The index of the nav item.
   * @param navItems - The nav items to index into. Defaults to {@link AppSetting.getNavigableNavItems}.
   */
  focusNavItemAt(index: number, navItems?: unknown[]): void;

  /**
   * Moves focus to the nav item at the given offset from the current one.
   *
   * @param direction - The offset to move by (e.g. `1` or `-1`).
   */
  focusNextNavItem(direction: number): void;

  /**
   * Moves focus to the setting item at the given offset from the given one.
   *
   * @param settingEl - The current setting item element.
   * @param direction - The offset to move by (e.g. `1` or `-1`).
   */
  focusNextSettingItem(settingEl: HTMLElement, direction: number): void;
  /**
   * Focuses the settings search input and selects its text.
   */
  focusSearch(): void;

  /**
   * Focuses the given setting item element.
   *
   * @param settingEl - The setting item element to focus.
   * @param focusVisible - Whether to show the focus ring.
   */
  focusSettingItem(settingEl: HTMLElement, focusVisible?: boolean): void;

  /**
   * Focuses the setting item at the given index. Does nothing when there is no item at that index.
   *
   * @param index - The index of the setting item.
   * @param settingItems - The setting items to index into. Defaults to {@link AppSetting.getNavigableSettingItems}.
   */
  focusSettingItemAt(index: number, settingItems?: HTMLElement[]): void;
  /**
   * Moves focus to the sidebar.
   */
  focusSidebar(): void;

  /**
   * Get the screens of a slide that a touch can turn around.
   *
   * @param topEl - The upper screen.
   * @param bottomEl - The lower screen.
   * @returns The screens.
   */
  getCatchableScreens(topEl: HTMLElement, bottomEl: HTMLElement): SlideScreens;

  /**
   * Gets the root element of the current page.
   *
   * @returns The current page element, or `undefined` if none.
   */
  getCurrentPageEl(): HTMLElement | undefined;

  /**
   * Get the current screen.
   *
   * @returns The screen, or `null` without an active tab.
   */
  getCurrentScreenEl(): HTMLElement | null;
  /**
   * Gets the currently navigable nav items (search results or tabs).
   *
   * @returns The navigable nav items.
   */
  getNavigableNavItems(): unknown[];

  /**
   * Gets the currently navigable setting item elements.
   *
   * @returns The navigable setting item elements.
   */
  getNavigableSettingItems(): HTMLElement[];

  /**
   * Gets the options used when popping the settings out into a window.
   *
   * @returns The popout options.
   */
  getPopoutOptions(): unknown;

  /**
   * Get the screens of a slide.
   *
   * @param topEl - The upper screen.
   * @param bottomEl - The lower screen.
   * @param onSettle - Called when the slide has ended.
   * @returns The screens.
   */
  getSlideScreens(topEl: HTMLElement, bottomEl: HTMLElement, onSettle?: (back: boolean) => void): SlideScreens;

  /**
   * Get the screens for a swipe back.
   *
   * @returns The screens, or `null`.
   */
  getSwipeScreens(): null | SlideScreens;

  /**
   * Gets the visible elements of the current page that take part in tab-key focus cycling.
   *
   * @returns The setting items and focusable elements in document order.
   */
  getTabSequence(): HTMLElement[];

  /**
   * Check whether tab is a plugin tab.
   *
   * @param tab - Tab to check.
   * @returns Whether the tab is a plugin setting tab.
   */
  isPluginSettingTab(tab: SettingTab): tab is InternalPluginSettingTab | PluginSettingTab;

  /**
   * Check whether a tab is shown in the list of tabs.
   *
   * @param id - The id of the tab.
   * @returns Whether it is.
   */
  isTabVisible(id: string): boolean;

  /**
   * Detects the second `g` of a Vim-style `gg` keypress, at most 500 ms after the first.
   *
   * @param $event - The keyboard event of the `g` keypress.
   * @returns Whether this keypress completes `gg`. Otherwise it is recorded as the first `g`.
   */
  isVimGG($event: KeyboardEvent): boolean;
  /**
   * Opens the given tab and then each sub-page along the given path. Does nothing when that page is already open.
   *
   * @param tab - The tab to open.
   * @param pagePath - The sub-page path within the tab.
   * @param options - How to get there.
   */
  navigateToPage(tab: SettingTab, pagePath: string[], options?: SettingTabNavigationOptions): void;

  /**
   * Navigates to a search result, optionally scrolling to a specific definition.
   *
   * @param result - The search result to navigate to.
   * @param hit - The specific hit within the result to scroll to.
   */
  navigateToSearchResult(result: unknown, hit?: unknown): void;

  /**
   * Handles a change to the search query.
   */
  onSearchChanged(): void;

  /**
   * Opens a sub-page.
   *
   * @param page - The page to open.
   * @param animate - Whether to slide to it. Defaults to `true`.
   */
  openPage(page: unknown, animate?: boolean): void;

  /**
   * Opens the tab with the given ID and then the sub-page along the given path.
   *
   * @param tabId - The tab ID.
   * @param pagePath - The sub-page path within the tab.
   * @param keepTab - Whether to stay on the open page when the tab is already active. Defaults to `false`.
   * @returns The tab, or `null` if none has that ID.
   */
  openPagePath(tabId: string, pagePath: string[], keepTab?: boolean): null | SettingTab;

  /**
   * Open a specific tab by tab reference.
   *
   * @param tab - Tab to open.
   * @param animate - Whether to slide to it. Defaults to `true`.
   */
  openTab(tab: SettingTab, animate?: boolean): void;

  /**
   * Open a built-in setting tab by ID.
   *
   * @typeParam Id - The type of the tab ID.
   * @param id - The tab ID.
   * @param keepTab - Whether to stay on the open page when the tab is already active. Defaults to `false`.
   * @returns The opened setting tab.
   */
  openTabById<Id extends keyof BuiltInSettingTabsMapping>(id: Id, keepTab?: boolean): BuiltInSettingTabsMapping[Id];

  /**
   * Open a specific tab by ID.
   *
   * @param id - ID of the tab to open.
   * @param keepTab - Whether to stay on the open page when the tab is already active. Defaults to `false`.
   * @returns The opened setting tab.
   */
  openTabById(id: string, keepTab?: boolean): SettingTab;

  /** Leave the current screen. */
  popScreen(): void;

  /**
   * Rebuilds the sidebar tab nav items.
   */
  rebuildTabNavItems(): void;

  /**
   * Re-renders the current page for the given tab if it is active.
   *
   * @param tab - The tab whose page to refresh.
   */
  refreshCurrentPage(tab: SettingTab): void;

  /**
   * Re-runs the current search.
   */
  refreshSearch(): void;

  /**
   * Show or hide a tab in the list of tabs.
   *
   * @param tab - The tab.
   */
  refreshTabVisibility(tab: SettingTab): void;

  /**
   * Remove a plugin tab from the settings modal.
   *
   * @param tab - Tab to remove.
   */
  removeSettingTab(tab: SettingTab): void;

  /**
   * Scrolls to and focuses a setting definition within a tab.
   *
   * @param tab - The tab containing the definition.
   * @param definition - The definition to scroll to.
   */
  scrollToDefinition(tab: SettingTab, definition: unknown): void;

  /**
   * Scroll a setting item into view, focus it when there is a keyboard, and highlight it.
   *
   * @param settingEl - The element of the setting item.
   */
  scrollToSettingItem(settingEl: HTMLElement): void;

  /**
   * Whether the settings open in a popout window, from the vault's `settingsPopoutWindow` setting.
   *
   * @returns Whether to use a popout window.
   */
  shouldUsePopout(): boolean;

  /** Show the native search field on a phone. */
  showNativeSearch(): void;

  /**
   * Update the title of the modal.
   *
   * @param tab - Tab to update the title to.
   */
  updateModalTitle(tab: SettingTab): void;

  /**
   * Updates the displayed page title from the current page or active tab.
   */
  updatePageTitle(): void;

  /**
   * Update a tab section.
   */
  updatePluginSection(): void;
}
