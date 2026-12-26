import type { MobileToolbarMenuItem } from './MobileToolbarMenuItem.d.ts';

/**
 * The menu items that set the language of a code block.
 *
 * @public
 * @unofficial
 */
export interface MobileCodeLanguageMenuItems {
  /** The items of the common languages, and of the current one. */
  items: MobileToolbarMenuItem[];

  /** The items of the other languages. */
  more: MobileToolbarMenuItem[];
}
