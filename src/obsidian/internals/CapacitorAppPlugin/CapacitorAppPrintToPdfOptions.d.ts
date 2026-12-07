/**
 * Options for {@link CapacitorAppPlugin.printToPdf}.
 *
 * @public
 * @unofficial
 */
export interface CapacitorAppPrintToPdfOptions {
  /** Base URL the HTML is loaded against, so its relative resources resolve. Obsidian passes `document.baseURI`. */
  baseUrl?: string;
  /** The complete HTML document to print. Obsidian passes the rendered note, prefixed with `<!doctype html>`. */
  html: string;
  /** Whether the page is in landscape orientation. */
  landscape?: boolean;
  /**
   * Page margins: `0` for default margins, any other value for none.
   *
   * On Android the default margins are 394 mils on every side.
   */
  marginsType?: number;
  /**
   * Page size.
   *
   * On Android it is one of `A3`, `A4`, `A5`, `Legal`, `Letter` or `Tabloid`, and any other value prints as `Letter`.
   * Obsidian passes `Letter` when the export modal has none.
   */
  pageSize?: string;
  /** Title of the print job, and the default name of the saved PDF. Obsidian passes the note's base name. */
  title?: string;
}
