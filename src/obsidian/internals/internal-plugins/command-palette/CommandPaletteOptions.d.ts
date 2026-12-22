/**
 * Configuration options for the command palette plugin.
 *
 * @public
 * @unofficial
 */
export interface CommandPaletteOptions {
  /**
   * List of pinned command IDs that appear at the top of the palette. Absent when there are none.
   */
  pinned?: string[];
}
