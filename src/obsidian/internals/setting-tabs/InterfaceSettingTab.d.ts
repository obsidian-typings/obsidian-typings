import type {
  SettingDefinitionPage,
  SettingTab
} from 'obsidian';

/**
 * The "Interface" setting tab.
 *
 * @public
 * @unofficial
 */
export interface InterfaceSettingTab extends SettingTab {
  /**
   * Build the page that orders the ribbon.
   *
   * @returns The page.
   */
  buildRibbonPage(): SettingDefinitionPage;

  /**
   * Build the page that chooses the commands of the mobile toolbar.
   *
   * @returns The page.
   */
  buildToolbarPageDef(): SettingDefinitionPage;
}
