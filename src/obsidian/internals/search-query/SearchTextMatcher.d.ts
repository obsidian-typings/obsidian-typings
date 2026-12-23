import type { SearchMatcher } from './SearchMatcher.d.ts';

/**
 * An unquoted literal substring matcher.
 *
 * @public
 * @unofficial
 */
export interface SearchTextMatcher extends SearchMatcher {
  /** The literal substring. */
  text: string;

  /**
   * Replaces the text.
   *
   * @param text - The replacement literal.
   */
  setText(text: string): void;
}
