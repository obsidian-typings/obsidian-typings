/**
 * A piece of file information in the header of the right mobile drawer.
 *
 * @public
 * @unofficial
 */
export interface MobileFileInfoRenderer {
  /** The element the information is drawn in. */
  el: HTMLDivElement;

  /**
   * Draw the information.
   *
   * @param el - The element to draw in.
   */
  renderer(el: HTMLElement): void;
}
