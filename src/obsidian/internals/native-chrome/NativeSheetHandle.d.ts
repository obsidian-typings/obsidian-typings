/**
 * An open native sheet, which shows its content in a window of its own.
 *
 * @public
 * @unofficial
 */
export interface NativeSheetHandle {
  /**
   * The window of the sheet.
   */
  win: Window;

  /**
   * Close the sheet and its window.
   */
  cleanup(): void;
}
