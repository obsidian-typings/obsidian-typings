import type { EditorSuggest } from 'obsidian';

import type { EditorSuggests } from './EditorSuggests.d.ts';
import type { FootnoteSuggestion } from './FootnoteSuggestion.d.ts';
import type { Runnable } from './Runnable.d.ts';

/**
 * The editor suggest that completes a `[^` footnote reference. It is the third of {@link EditorSuggests.suggests}.
 *
 * @public
 * @unofficial
 */
export interface FootnoteSuggest extends EditorSuggest<FootnoteSuggestion> {
  /** The search in progress, or the last one. Not set before the first search. */
  runnable?: Runnable;
}
