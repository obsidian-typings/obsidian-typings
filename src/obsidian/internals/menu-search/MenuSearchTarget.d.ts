import type { Menu } from 'obsidian';

import type { SuggestModalHeader } from '../SuggestModalHeader.d.ts';
import type { MenuSearchBack } from './MenuSearchBack.d.ts';

/**
 * The menu a menu search looks in.
 *
 * @public
 * @unofficial
 */
export interface MenuSearchTarget {
  /** How to go back to the prompt, or `null` for no way back. */
  back: MenuSearchBack | null;

  /** The header of the modal. */
  header: SuggestModalHeader;

  /** The menu. */
  menu: Menu | undefined;
}
