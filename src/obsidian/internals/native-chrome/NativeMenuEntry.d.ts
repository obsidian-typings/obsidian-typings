import type { Menu } from 'obsidian';

/**
 * A menu that the native mobile interface shows.
 *
 * @public
 * @unofficial
 */
export interface NativeMenuEntry {
  /** The document the menu was opened from. */
  doc: Document;

  /** The menu. */
  menu: Menu;
}
