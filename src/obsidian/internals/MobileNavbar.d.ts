import type { App } from 'obsidian';

/**
 * Navigation bar component for the mobile interface.
 *
 * @public
 * @unofficial
 */
export interface MobileNavbar {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * The back button (`.mobile-navbar-action-back`).
   */
  backButtonEl: HTMLButtonElement;

  /**
   * The navigation bar's own element (`.mobile-navbar`), holding the action buttons.
   */
  containerEl: HTMLDivElement;

  /**
   * The forward button (`.mobile-navbar-action-forward`).
   */
  forwardButtonEl: HTMLButtonElement;

  /**
   * Whether the navigation bar is currently attached to the app container.
   */
  isVisible: boolean;

  /**
   * Flair shown on the menu button when a quick ribbon item replaces the ribbon menu.
   */
  ribbonMenuFlairEl: HTMLDivElement;

  /**
   * Icon element of the menu button (`.mobile-navbar-action-menu`).
   */
  ribbonMenuItemEl: HTMLSpanElement;

  /**
   * Last known scroll position of each scrolled element.
   */
  scrollTops: WeakMap<HTMLElement, number>;

  /**
   * Element showing the number of open tabs in the tab button (`.mobile-navbar-tabs-number`).
   */
  tabButtonEl: HTMLDivElement;

  /**
   * Detach the navigation bar from the app container.
   */
  hide(): void;

  /**
   * Hide the navigation on phones.
   */
  hideNavigation(): void;

  /**
   * Handle the active leaf change by updating the back and forward buttons.
   */
  onLeafChange(): void;

  /**
   * Handle a click on the menu button.
   *
   * @param evt - The mouse event.
   */
  onRibbonMenuClick(evt: MouseEvent): void;

  /**
   * Hide or restore the navigation bar when an element is scrolled.
   *
   * @param el - The scrolled element.
   * @param scrollTop - The new scroll position of the element.
   */
  onScroll(el: HTMLElement, scrollTop: number): void;

  /**
   * Restore the hidden navigation.
   *
   * @param animate - Whether to animate the restore.
   */
  restoreNavigation(animate?: boolean): void;

  /**
   * Attach the navigation bar to the app container.
   */
  show(): void;

  /**
   * Show the ribbon menu below the menu button.
   *
   * @param evt - The mouse event.
   */
  showRibbonMenu(evt: MouseEvent): void;

  /**
   * Update the menu button from the `mobileQuickRibbonItem` setting.
   */
  updateRibbonMenuItem(): void;
}
