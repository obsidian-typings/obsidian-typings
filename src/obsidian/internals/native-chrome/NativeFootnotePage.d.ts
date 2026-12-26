/**
 * The window the native footnote panel shows its editor in.
 *
 * @public
 * @unofficial
 */
export interface NativeFootnotePage {
  /** The element that holds the editor. */
  containerEl: HTMLElement;

  /** The element that scrolls. */
  scrollEl: HTMLElement;

  /** The window. */
  win: Window;
}
