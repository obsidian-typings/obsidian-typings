import type { App } from 'obsidian';

import type { InterfaceSettingTabButton } from '../setting-tabs/InterfaceSettingTabButton.d.ts';
import type { InterfaceSettingTabButtonList } from '../setting-tabs/InterfaceSettingTabButtonList.d.ts';
import type { MobileToolbarContextualKind } from './MobileToolbarContextualKind.d.ts';
import type { MobileToolbarContextualMenu } from './MobileToolbarContextualMenu.d.ts';

/**
 * The contextual buttons of the mobile toolbar, as the `mobileToolbarContextualOptions` setting stores them. The id of a button is the id of a command, or `code-language` or `callout-type`.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarContextualOptions {
  /** Reference to the app. */
  app: App;

  /**
   * Get the name and the icon of a button.
   *
   * @param id - The id of the button.
   * @returns The name and the icon, or `null` for a command that is shown with its own icon.
   */
  describe(id: string): InterfaceSettingTabButton | null;

  /**
   * Get the buttons for a place.
   *
   * @param kind - Where the cursor is.
   * @returns The ids of the buttons, in order. They are the default ones until the user changes them.
   */
  get(kind: MobileToolbarContextualKind): string[];

  /**
   * Get the menu that a button opens.
   *
   * @param id - The id of the button.
   * @returns The menu, or `undefined` for a button that runs a command.
   */
  getMenuOption(id: string): MobileToolbarContextualMenu | undefined;

  /**
   * Get the buttons for a place as the list that the settings edit.
   *
   * @param kind - Where the cursor is.
   * @returns The list.
   */
  list(kind: MobileToolbarContextualKind): InterfaceSettingTabButtonList;

  /**
   * Store the buttons for a place.
   *
   * @param kind - Where the cursor is.
   * @param ids - The ids of the buttons, in order, or `undefined` for the default ones.
   */
  set(kind: MobileToolbarContextualKind, ids: string[] | undefined): void;
}
