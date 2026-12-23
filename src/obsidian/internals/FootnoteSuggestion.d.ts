import type { SearchResult } from 'obsidian';

import type { FootnoteSuggest } from './FootnoteSuggest.d.ts';

/**
 * A footnote that the {@link FootnoteSuggest} suggests.
 *
 * @public
 * @unofficial
 */
export interface FootnoteSuggestion extends SearchResult {
  /** The text of the footnote definition. */
  footnote: string;

  /** The id of the footnote. */
  id: string;

  /** Whether to create a new footnote or to refer to an existing one. */
  type: 'create' | 'match';
}
