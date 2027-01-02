import type { InterfaceSettingTab } from './InterfaceSettingTab.d.ts';

/**
 * The stored order of the buttons of a mobile bar, as the {@link InterfaceSettingTab} edits it.
 *
 * @public
 * @unofficial
 */
export interface InterfaceSettingTabButtonList {
  /** The ids of the default buttons. */
  defaults: string[];

  /** The ids of the buttons that are not offered, because they are on the bar already. */
  exclude?: Set<string>;

  /**
   * Get the order.
   *
   * @returns The ids of the buttons.
   */
  get(): string[];

  /**
   * Store the order.
   *
   * @param ids - The ids of the buttons, or `undefined` for the default ones.
   */
  set(ids: string[] | undefined): void;
}
