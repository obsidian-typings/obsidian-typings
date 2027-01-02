import type { IconName } from 'obsidian';

import type { MobileCustomKeyboard } from './MobileCustomKeyboard.d.ts';
import type { MobileToolbarContextualKind } from './MobileToolbarContextualKind.d.ts';
import type { MobileToolbarMenu } from './MobileToolbarMenu.d.ts';
import type { MobileToolbarMenuItem } from './MobileToolbarMenuItem.d.ts';

/**
 * A contextual button of the mobile toolbar that opens a menu: the language of a code block, or the type of a callout.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarContextualMenu {
  /** The icon. */
  icon: IconName;

  /** Where the cursor has to be for the button to be shown. */
  kind: MobileToolbarContextualKind;

  /**
   * Get the placeholder of the search field of the list. Without it the list has none.
   *
   * @returns The placeholder.
   */
  filterPlaceholder?(): string;

  /**
   * Get the items of the menu.
   *
   * @param keyboard - The keyboard of the toolbar.
   * @returns The items.
   */
  getItems(keyboard: MobileCustomKeyboard): MobileToolbarMenu | MobileToolbarMenuItem[];

  /**
   * Get the title of the button.
   *
   * @returns The title.
   */
  name(): string;

  /**
   * Load what the menu needs. Called while the button is shown.
   *
   * @param keyboard - The keyboard of the toolbar.
   */
  preload?(keyboard: MobileCustomKeyboard): void;
}
