import type { NativeMenuEntry } from './NativeMenuEntry.d.ts';
import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';
import type { NativePromptAction } from './NativePromptAction.d.ts';
import type { NativeSearch } from './NativeSearch.d.ts';
import type { NativeSearchFocusOptions } from './NativeSearchFocusOptions.d.ts';

/**
 * The native search field.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeSearchField {
  /** The timer that closes the native field, or `null`. */
  closeTimer: null | number;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** Whether the field is hidden, because something covers the search. */
  isHidden: boolean;

  /** Whether a search is open. */
  readonly isOpen: boolean;

  /** The searches that are open, natively or in the page. */
  opened: Set<NativeSearch>;

  /** The number of result rows in one page. */
  resultRows: number;

  /** The open searches. The last one is on top. */
  searches: NativeSearch[];

  /**
   * Blur the field, if a search is on top.
   *
   * @param search - The search.
   */
  blur(search: NativeSearch): void;

  /**
   * Close a search.
   *
   * @param search - The search.
   */
  close(search: NativeSearch): void;

  /**
   * Focus the field.
   *
   * @param inputEl - The input in the page.
   * @param options - The options.
   * @returns Whether it was focused.
   */
  focus(inputEl: HTMLInputElement, options?: NativeSearchFocusOptions): boolean;

  /**
   * Get the element of a button of the search on top.
   *
   * @param id - The id of the button.
   * @returns The element, or `null`.
   */
  getButtonEl(id: string): HTMLElement | null;

  /**
   * Get the menu of a result row.
   *
   * @param menuKey - The menu key of the row.
   * @returns The menu with its document, or `undefined`.
   */
  getRowMenu(menuKey: string): NativeMenuEntry | undefined;

  /**
   * Check whether the native interface is turned on.
   *
   * @returns Whether it is.
   */
  isEnabled(this: void): boolean;

  /**
   * Check whether a search is on top.
   *
   * @param search - The search.
   * @returns Whether it is.
   */
  isOnTop(search: NativeSearch): boolean;

  /**
   * Check whether the field is shown over a sheet.
   *
   * @param modalEl - The element of the sheet.
   * @returns Whether it is.
   */
  isOverSheet(modalEl: HTMLElement): boolean;

  /**
   * Called when the last search has been closed.
   *
   * @param isInputFocused - Whether an input in the page has the focus.
   */
  onClosed(this: void, isInputFocused: boolean): void;

  /**
   * Handle an event of the native field.
   *
   * @param type - The type of the event.
   * @param $event - The event.
   */
  onEvent(type: string, $event: unknown): void;

  /**
   * Open a search.
   *
   * @param search - The search.
   * @returns Whether it was opened natively.
   */
  open(search: NativeSearch): boolean;

  /**
   * Run an action of the native results.
   *
   * @param action - The action.
   */
  performPromptAction(action: NativePromptAction): void;

  /**
   * Pick a result.
   *
   * @param index - The index of the row.
   */
  pickResult(index: number): void;

  /**
   * Post the state of the search on top to the native side.
   *
   * @param withValue - Whether to post the value of the input too.
   */
  post(withValue: boolean): void;

  /** Post the state of the native interface soon. */
  requestChromeUpdate(this: void): void;

  /** Show the searches in the page again. */
  restore(): void;

  /**
   * Whether the field shows a find in page.
   *
   * @returns Whether it does.
   */
  get showsFind(): boolean;

  /**
   * Hide or show the field, depending on whether something covers the search on top.
   *
   * @param overlayEls - Receives the overlays the search on top belongs to.
   */
  update(overlayEls: HTMLElement[]): void;
}
