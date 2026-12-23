import type {
  Setting,
  SettingTab
} from 'obsidian';

/**
 * The "General" setting tab, with the app version, the account and the licenses.
 *
 * @public
 * @unofficial
 */
export interface AboutSettingTab extends SettingTab {
  /** The setting that shows the account. Not set until the tab is shown. */
  accountSetting?: Setting;

  /** The setting that shows the Catalyst license. Not set until the tab is shown. */
  catalystSetting?: Setting;

  /** The setting that shows the commercial license. Not set until the tab is shown. */
  commercialLicenseSetting?: Setting;

  /** The setting that shows the app version. Not set until the tab is shown. */
  currentVersionSetting?: Setting;

  /** Render the account and the licenses again. */
  updateAccountSettings(): void;

  /** Render the app version again, and whether an update is ready. Only for the desktop app. */
  updateVersionSetting(): void;
}
