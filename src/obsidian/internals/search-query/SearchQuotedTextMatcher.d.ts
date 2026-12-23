import type { SearchMatcher } from './SearchMatcher.d.ts';

/**
 * A quoted text matcher. Content uses core's word boundaries; filenames use a substring.
 *
 * @public
 * @unofficial
 */
export interface SearchQuotedTextMatcher extends SearchMatcher {
  /** Whether the text ends with a word character, so a match in content must not be followed by another one. */
  endsWord: boolean;

  /** Whether the text starts with a word character, so a match in content must not be preceded by another one. */
  startsWord: boolean;

  /** The decoded quoted text. */
  text: string;
}
