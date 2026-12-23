import type { AppSetting } from '../AppSetting.d.ts';

/**
 * Options for {@link AppSetting.navigateToPage}.
 *
 * @public
 * @unofficial
 */
export interface SettingTabNavigationOptions {
  /** Whether to slide to the page. Defaults to `true`. */
  animate?: boolean;

  /** Whether to stay on the open page when the tab is already active. Defaults to `false`. */
  keepTab?: boolean;
}
