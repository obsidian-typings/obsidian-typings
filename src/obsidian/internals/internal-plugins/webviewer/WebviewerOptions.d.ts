/**
 * Options of the web viewer core plugin that are saved in the vault configuration.
 *
 * @public
 * @unofficial
 */
export interface WebviewerOptions {
  /** Whether ads are blocked. */
  enableAdblocking: boolean;

  /** Folder the pages are saved to as Markdown. */
  markdownPath?: string;

  /** Whether external links open in the web viewer. */
  openExternalURLs: boolean;
}
