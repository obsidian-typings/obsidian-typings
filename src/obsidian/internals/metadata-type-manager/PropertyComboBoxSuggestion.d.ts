import type { SearchMatches } from 'obsidian';

import type { PropertyComboBoxItem } from './PropertyComboBoxItem.d.ts';

/**
 * A {@link PropertyComboBoxItem} that matches the search query of its combobox.
 *
 * @public
 * @unofficial
 */
export interface PropertyComboBoxSuggestion extends PropertyComboBoxItem {
  /**
   * The matched ranges of the label, or `null` if the label does not match.
   */
  displayMatches: null | SearchMatches;

  /**
   * The score of the match.
   */
  score: number;

  /**
   * The matched ranges of the value, or `null` if the value does not match.
   */
  valueMatches: null | SearchMatches;
}
