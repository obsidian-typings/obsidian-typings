import type { MobileCodeLanguage } from './MobileCodeLanguage.d.ts';

/**
 * The languages of a code block, as the custom keyboard offers them.
 *
 * @public
 * @unofficial
 */
export interface MobileCodeLanguages {
  /** The common languages, and the current one. */
  items: MobileCodeLanguage[];

  /** The other languages. */
  more: MobileCodeLanguage[];
}
