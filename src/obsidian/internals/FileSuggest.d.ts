import type { EditorSuggest } from 'obsidian';

import type { EditorSuggests } from './EditorSuggests.d.ts';
import type { FileSuggestManager } from './FileSuggestManager.d.ts';

/**
 * The editor suggest that completes a `[[` link. It is the first of {@link EditorSuggests.suggests}.
 *
 * @typeParam T - The type of the suggestion items.
 * @public
 * @unofficial
 */
export interface FileSuggest<T> extends EditorSuggest<T> {
  /**
   * Finds the files, headings, blocks and display texts to suggest.
   */
  suggestManager: FileSuggestManager;
}
