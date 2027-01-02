/**
 * Imported attachment.
 *
 * @public
 * @unofficial
 */
export interface ImportedAttachment {
  /**
   * Reads the content of the attachment. `null` for a folder.
   *
   * @returns A promise that resolves to the content, or to `null` when the file cannot be read. Each call reads the file again.
   */
  data: (() => Promise<ArrayBuffer | null>) | null;

  /**
   * An attachment file extension. Empty for a folder.
   */
  extension: string;

  /**
   * An attachment file path. Absent for an image read from the clipboard, and empty when the dropped file has no path.
   */
  filepath?: string;

  /**
   * Whether the attachment is a folder dropped from the file system (desktop only).
   */
  isDirectory?: boolean;

  /**
   * An attachment file name.
   */
  name: string;

  /**
   * A subpath to add to the link to the attachment, such as `#invert` for a drawing.
   */
  subpath?: string;
}
