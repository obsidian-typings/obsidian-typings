import type { SearchMatches } from 'obsidian';

import type { PropertyPropertyWidgetComponentComboBoxItem } from './PropertyPropertyWidgetComponentComboBoxItem.d.ts';

/**
 * A {@link PropertyPropertyWidgetComponentComboBoxItem} that matches the search query of its combobox.
 *
 * @public
 * @unofficial
 */
export interface PropertyPropertyWidgetComponentComboBoxSuggestion extends PropertyPropertyWidgetComponentComboBoxItem {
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
