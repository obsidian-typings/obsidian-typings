import type { PaneType } from 'obsidian';

/**
 * Webviewer open URL event detail.
 *
 * @public
 * @unofficial
 */
export interface WebviewerOpenUrlEventDetail {
  /**
   * Whether to make the leaf active.
   */
  active?: boolean;

  /**
   * Where to open the URL. Set only by the main process, for a link that opens a new window.
   */
  leaf?: PaneType;

  /**
   * The URL.
   */
  url: string;
}
