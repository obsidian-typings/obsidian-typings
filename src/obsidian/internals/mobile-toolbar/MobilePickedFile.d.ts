/**
 * A file picked on the native side.
 *
 * @public
 * @unofficial
 */
export interface MobilePickedFile {
  /** Whether to invert the picture in the dark mode, as for a drawing. */
  invert?: boolean;

  /** The file name. */
  name: string;

  /** The native URL of the file. */
  url: string;
}
