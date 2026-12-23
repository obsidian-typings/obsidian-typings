import type {
  SettingDefinitionItem,
  SettingDefinitionPage,
  SettingTab
} from 'obsidian';

import type { InterfaceSettingTabButton } from './InterfaceSettingTabButton.d.ts';

/**
 * The "Interface" setting tab.
 *
 * @public
 * @unofficial
 */
export interface InterfaceSettingTab extends SettingTab {
  /**
   * Build the lists that order the buttons of a mobile bar.
   *
   * @param configKey - The vault setting that stores the order.
   * @param getItem - Gets the name and the icon of a button that is not a command, or `null` for a command.
   * @returns The setting definitions.
   */
  buildButtonOrderItems(configKey: 'mobileNavbarCommands' | 'mobileToolbarButtons', getItem: (id: string) => InterfaceSettingTabButton | null): SettingDefinitionItem[];

  /**
   * Build the page that chooses the commands of the mobile toolbar.
   *
   * @returns The page.
   */
  buildEditorCommandsPageDef(): SettingDefinitionPage;

  /**
   * Build the page that orders the buttons of the native navigation bar.
   *
   * @returns The page.
   */
  buildNavbarPageDef(): SettingDefinitionPage;

  /**
   * Build the page that orders the ribbon.
   *
   * @returns The page.
   */
  buildRibbonPage(): SettingDefinitionPage;

  /**
   * Build the page that orders the buttons of the native editor toolbar.
   *
   * @returns The page.
   */
  buildToolbarPageDef(): SettingDefinitionPage;
}
