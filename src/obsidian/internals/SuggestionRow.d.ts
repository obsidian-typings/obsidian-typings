import type {
  Hotkey,
  SearchMatches
} from 'obsidian';

import type { NativeSwipeAction } from './native-chrome/NativeSwipeAction.d.ts';

/**
 * What a suggestion row shows. A suggest modal that describes its rows this way draws them with one renderer in the page and in the native results of the mobile app.
 *
 * @public
 * @unofficial
 */
export interface SuggestionRow {
  /** The text of the action on the right, such as `Enter to create`. */
  actionLabel?: string;

  /** Whether to flag the row as the active one. */
  active?: boolean;

  /** The icon on the right. */
  icon?: string;

  /** The flair on the right. */
  label?: string;

  /** The actions shown when the row is swiped in the native results. */
  leftSwipe?: NativeSwipeAction[];

  /** The parts of the title that match the query. */
  matches?: null | SearchMatches;

  /** The key the menu of the row is found by, such as `file:` and the path of the file. */
  menuKey?: string;

  /** Whether the row is ranked down. */
  muted?: boolean;

  /** The note under the title. */
  note?: string;

  /** The parts of the note that match the query. */
  noteMatches?: null | SearchMatches;

  /** Whether to show a pin icon. */
  pinned?: boolean;

  /** Whether the title is a placeholder, shown faint. */
  placeholder?: boolean;

  /** Whether the title opens with a prefix ending in `: `, shown apart. */
  prefixed?: boolean;

  /** Whether to keep the space of the icon when there is none. */
  reserveIcon?: boolean;

  /** Whether the row opens a section. */
  sectionStart?: boolean;

  /** The hotkeys shown on the right. */
  shortcuts?: Hotkey[];

  /** The title. */
  title: string;

  /** The tooltip of the icon. */
  tooltip?: string;

  /** Whether to show the row as a warning. */
  warning?: boolean;

  /** The website of the row, whose favicon is the icon and which is the note when there is none. */
  website?: string;
}
