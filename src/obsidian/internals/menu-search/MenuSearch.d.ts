import type { SuggestModal } from 'obsidian';

import type { MenuSearchOptions } from './MenuSearchOptions.d.ts';

/**
 * Lets a prompt search the actions of the menu of its selected suggestion, with the arrow key that points to the end of the line.
 *
 * @typeParam T - The type of the suggestions.
 * @public
 * @unofficial
 */
export interface MenuSearch<T> {
  /** The options. */
  options: MenuSearchOptions<T>;

  /** The prompt. */
  prompt: SuggestModal<T>;

  /**
   * Handles the left and right arrow keys: at the end of the query, they search the menu of the selected suggestion.
   *
   * @param evt - The keyboard event.
   * @returns `false` when the menu was searched, to stop the key.
   */
  onArrow(evt: KeyboardEvent): false | undefined;

  /**
   * Search the actions of the menu of a suggestion.
   *
   * @param item - The suggestion.
   * @returns Whether a modal was opened. None is when the suggestion has no menu or the menu has no actions.
   */
  search(item: null | T): boolean;
}
