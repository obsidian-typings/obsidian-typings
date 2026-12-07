import type { CapacitorAppPrintToPdfOptions } from './CapacitorAppPrintToPdfOptions.d.ts';

/**
 * Obsidian's native `App` Capacitor plugin.
 *
 * Registered only on a native mobile platform, where it is reachable as `Capacitor.Plugins.App`.
 * Only the members verified against Obsidian's own calls are modelled.
 *
 * @public
 * @unofficial
 */
export interface CapacitorAppPlugin {
  /**
   * Prints an HTML document to PDF through the system print dialog.
   *
   * Obsidian calls it from the `Export to PDF` modal on mobile. On Android the HTML is loaded into a new
   * `WebView` and handed to the system `PrintManager`. The promise resolves when the print dialog closes,
   * whether the PDF was saved or the dialog was cancelled. It rejects when another PDF export is already
   * in progress, when printing is unavailable, or when the document is not ready within 30 seconds.
   *
   * @param options - The document and page options.
   * @returns A promise that resolves when the print dialog closes.
   */
  printToPdf(options: CapacitorAppPrintToPdfOptions): Promise<void>;
}
