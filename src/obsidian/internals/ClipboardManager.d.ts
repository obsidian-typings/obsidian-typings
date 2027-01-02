import type {
  App,
  MarkdownView,
  TFile
} from 'obsidian';

import type { ImportedAttachment } from './ImportedAttachment.d.ts';

/**
 * Manager for clipboard operations in the markdown editor, handling paste, drag, and drop.
 *
 * @public
 * @unofficial
 */
export interface ClipboardManager {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Reference to the Editor View.
   */
  info: MarkdownView;

  /**
   * Get the embed for a pasted image.
   *
   * @param file - The image file.
   * @param imageEl - The pasted image.
   * @param sourceFile - The note.
   * @returns The embed.
   */
  getImageEmbed(file: TFile, imageEl: HTMLElement, sourceFile: null | TFile): string;

  /**
   * Get the note of the editor, or the active file.
   *
   * @returns The note, or `null`.
   */
  getSourceFile(): null | TFile;

  /**
   * Process incoming data (image, text, url, html).
   *
   * @param data - The data transfer object.
   * @returns `null` or a promise for async HTML processing.
   * @remark When processing HTML, function will be async.
   */
  handleDataTransfer(data: DataTransfer): null | Promise<void>;

  /**
   * Handle an incoming drag-over event.
   *
   * @param $event - The drag event.
   */
  handleDragOver($event: DragEvent): void;

  /**
   * Handle an incoming drag-drop event.
   *
   * @param $event - The drag event.
   * @returns Whether the drop was handled.
   */
  handleDrop($event: DragEvent): boolean;

  /**
   * Process a drop event into the editor.
   *
   * @param $event - The drag event.
   * @returns The inserted text, or `null`.
   */
  handleDropIntoEditor($event: DragEvent): null | string;

  /**
   * Handle an incoming paste event.
   *
   * @param $event - The clipboard event.
   * @returns Whether the paste was handled.
   */
  handlePaste($event: ClipboardEvent): boolean;

  /**
   * Insert files from drop-event into the editor.
   *
   * @param importedAttachments - Attachments to insert.
   * @param sourceFile - The note the files belong to. Defaults to the note of the editor.
   * @returns A promise that resolves when all files are inserted.
   */
  insertFiles(importedAttachments: ImportedAttachment[], sourceFile?: null | TFile): Promise<void>;

  /**
   * Let the user pick files to insert.
   *
   * @param shouldUseCamera - Whether to take a picture with the camera instead. Only a mobile device does.
   */
  insertFromFilePicker(shouldUseCamera: boolean): void;

  /**
   * Insert the file on the native clipboard.
   *
   * @returns A promise that resolves when it is inserted.
   */
  insertNativeClipboardFile(): Promise<void>;
}
