import type { IconName } from 'obsidian';

import type { InterfaceSettingTab } from './InterfaceSettingTab.d.ts';

/**
 * A button of a mobile bar, as the {@link InterfaceSettingTab} lists it.
 *
 * @public
 * @unofficial
 */
export interface InterfaceSettingTabButton {
  /** The icon. */
  icon: IconName;

  /** The name. */
  name: string;
}
