import type { PrismModule } from '../../../prismjs/internals/PrismModule.d.ts';

/**
 * The remembered list of the languages that Prism highlights.
 *
 * @public
 * @unofficial
 */
export interface MobileOtherCodeLanguages {
  /** The registry the list was made from. */
  languages: PrismModule['languages'];

  /** The names of the languages, sorted by title, without the common ones. */
  names: string[];
}
