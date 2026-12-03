import type { NativeSearch } from './NativeSearch.d.ts';
import type { NativeSearchFocusOptions } from './NativeSearchFocusOptions.d.ts';

/**
 * The native search field.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeSearchField {
  /** Whether a search is open. */
  readonly isOpen: boolean;

  /** The number of result rows in one page. */
  resultRows: number;

  /** The open searches. The last one is on top. */
  searches: NativeSearch[];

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
   * Check whether a search is on top.
   *
   * @param search - The search.
   * @returns Whether it is.
   */
  isOnTop(search: NativeSearch): boolean;

  /**
   * Open a search.
   *
   * @param search - The search.
   * @returns Whether it was opened natively.
   */
  open(search: NativeSearch): boolean;

  /** Show the searches in the page again. */
  restore(): void;
}
