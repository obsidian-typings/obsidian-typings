import type {
  Debouncer,
  FileView,
  TFile
} from 'obsidian';

/**
 * Base of the side panels that show details of one file, such as its backlinks, outline or properties.
 *
 * @public
 * @unofficial
 */
export interface FileDetailsView extends FileView {
  /**
   * Debounced (10 ms) request to refresh the view's content. Called when the view's file is unloaded.
   */
  requestUpdate: Debouncer<[], void>;

  /**
   * Called when a file is opened. Loads the file and requests a content update.
   *
   * @param file - The opened file.
   */
  onFileOpen(file: TFile): void;
}
