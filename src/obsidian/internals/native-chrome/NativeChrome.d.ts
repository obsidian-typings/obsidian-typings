import type {
  App,
  Debouncer
} from 'obsidian';

import type { NativeChromeFootnotePanel } from './NativeChromeFootnotePanel.d.ts';
import type { NativeChromeMenus } from './NativeChromeMenus.d.ts';
import type { NativeChromeNotices } from './NativeChromeNotices.d.ts';
import type { NativeChromeSearchField } from './NativeChromeSearchField.d.ts';
import type { NativeSuggestionAnchor } from './NativeSuggestionAnchor.d.ts';
import type { NativeSuggestionOwner } from './NativeSuggestionOwner.d.ts';
import type { NativeTabZoom } from './NativeTabZoom.d.ts';

/**
 * The native toolbars, menus and alerts of the mobile apps.
 *
 * @public
 * @unofficial
 */
export interface NativeChrome {
  /** The app. */
  app: App;

  /** The native footnote panel. */
  footnotePanel: NativeChromeFootnotePanel;

  /** Whether the native suggestion list is shown. */
  readonly hasSuggestions: boolean;

  /** Whether the native command list is open. */
  isCommandListOpen: boolean;

  /** Whether an overlay other than a menu covers the page. */
  isPageCovered: boolean;

  /** Whether the keyboard is shown. */
  keyboardUp: boolean;

  /** The number of suggestion rows in one page. */
  listRows: number;

  /** Whether the app has finished loading. */
  loaded: boolean;

  /** The native menus and alerts. */
  menus: NativeChromeMenus;

  /** The native notices. */
  notices: NativeChromeNotices;

  /** Debounced {@link NativeChrome.post}. */
  requestPost: Debouncer<[], void>;

  /** The native search field. */
  searchField: NativeChromeSearchField;

  /** Whether the splash screen is hidden. */
  splashHidden: boolean;

  /** The owner of the native suggestion list. */
  suggestionOwner: NativeSuggestionOwner | null;

  /** The native animation of the tab switcher, or `null` outside the Android app. */
  tabZoom: NativeTabZoom | null;

  /**
   * Check whether a native notice can be shown.
   *
   * @returns Whether it can.
   */
  canShowNotice(): boolean;

  /**
   * Choose a suggestion.
   *
   * @param owner - The owner of the list.
   * @param index - The index of the suggestion.
   */
  chooseSuggestion(owner: NativeSuggestionOwner, index: number): void;

  /**
   * Close the suggestion list.
   *
   * @param owner - The owner of the list.
   */
  closeSuggestions(owner: NativeSuggestionOwner): void;

  /**
   * Check whether the native interface is turned on.
   *
   * @returns Whether it is.
   */
  isEnabled(): boolean;

  /**
   * Check whether the native interface is shown.
   *
   * @returns Whether it is.
   */
  isShown(): boolean;

  /**
   * Move the suggestion list.
   *
   * @param owner - The owner of the list.
   * @param anchor - Where to show it.
   */
  placeSuggestions(owner: NativeSuggestionOwner, anchor: NativeSuggestionAnchor): void;

  /** Send the state of the interface to the native side. */
  post(): void;

  /**
   * Press a native button.
   *
   * @param id - The id of the button.
   * @param action - The action.
   * @param request - The menu request.
   * @param rect - The rectangle of the button.
   */
  press(id: string, action?: string, request?: null | number, rect?: DOMRect): void;

  /**
   * Set the loading view.
   *
   * @param view - The loading view.
   */
  setLoadingView(view: unknown): void;

  /**
   * Show the suggestion list.
   *
   * @param owner - The owner of the list.
   * @param rows - The rows.
   * @param chosen - The index of the chosen row.
   * @param anchor - Where to show it.
   * @returns Whether it is shown.
   */
  showSuggestions(owner: NativeSuggestionOwner, rows: unknown[], chosen: number, anchor: NativeSuggestionAnchor | null): boolean;

  /**
   * Watch the focus of a document.
   *
   * @param doc - The document.
   */
  watchFocus(doc: Document): void;
}
