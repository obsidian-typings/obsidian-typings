import type { AboutSettingTab } from './AboutSettingTab.d.ts';
import type { AppearanceSettingTab } from './AppearanceSettingTab.d.ts';
import type { CommunityPluginsSettingTab } from './CommunityPluginsSettingTab.d.ts';
import type { CorePluginsSettingTab } from './CorePluginsSettingTab.d.ts';
import type { EditorSettingTab } from './EditorSettingTab.d.ts';
import type { FilesAndLinksSettingTab } from './FilesAndLinksSettingTab.d.ts';
import type { HotkeysSettingTab } from './HotkeysSettingTab.d.ts';
import type { InterfaceSettingTab } from './InterfaceSettingTab.d.ts';
import type { KeychainSettingTab } from './KeychainSettingTab.d.ts';

/**
 * The type of each built-in setting tab, keyed by the tab id. The tabs of the plugins are not in it.
 *
 * @public
 * @unofficial
 */
export interface BuiltInSettingTabsMapping {
  /** The "General" tab. */
  'about': AboutSettingTab;

  /** The "Appearance" tab. */
  'appearance': AppearanceSettingTab;

  /** The "Community plugins" tab. */
  'community-plugins': CommunityPluginsSettingTab;

  /** The "Editor" tab. */
  'editor': EditorSettingTab;

  /** The "Files and links" tab. */
  'file': FilesAndLinksSettingTab;

  /** The "Hotkeys" tab. */
  'hotkeys': HotkeysSettingTab;

  /** The "Interface" tab. */
  'interface': InterfaceSettingTab;

  /** The "Keychain" tab. */
  'keychain': KeychainSettingTab;

  /** The "Core plugins" tab. */
  'plugins': CorePluginsSettingTab;
}
