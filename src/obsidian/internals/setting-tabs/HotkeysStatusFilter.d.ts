import type { HotkeysSettingTab } from './HotkeysSettingTab.d.ts';

/**
 * A filter of the commands in the {@link HotkeysSettingTab}.
 *
 * @public
 * @unofficial
 */
export type HotkeysStatusFilter =
  | 'show-all'
  | 'show-assigned'
  | 'show-conflicts'
  | 'show-unassigned'
  | 'show-user-assigned';
