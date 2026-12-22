import type { Modal } from 'obsidian';

import type { MenuSearchTarget } from './MenuSearchTarget.d.ts';

/**
 * The options of a menu search.
 *
 * @typeParam T - The type of the suggestions.
 * @public
 * @unofficial
 */
export interface MenuSearchOptions<T> {
  /**
   * Get what to search for a suggestion.
   *
   * @param item - The suggestion.
   * @returns The menu and its header, or nothing when the suggestion has none.
   */
  getTarget(item: T): MenuSearchTarget | null | undefined;

  /**
   * Show the modal that searches the menu, in place of the prompt.
   *
   * @param modal - The modal.
   */
  show(modal: Modal): void;
}
