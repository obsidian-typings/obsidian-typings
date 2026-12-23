import type { SettingTab } from 'obsidian';

import type { NativeSearch } from '../native-chrome/NativeSearch.d.ts';

/**
 * The "Keychain" setting tab, which lists the stored secrets.
 *
 * @public
 * @unofficial
 */
export interface KeychainSettingTab extends SettingTab {
  /** The button that adds a secret. */
  addButtonEl: HTMLDivElement;

  /** The search field, as the native interface shows it. */
  nativeSearch: NativeSearch;
}
