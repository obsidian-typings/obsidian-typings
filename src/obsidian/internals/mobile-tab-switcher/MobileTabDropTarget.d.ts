/**
 * The place where a dragged card of the tab switcher is dropped.
 *
 * @public
 * @unofficial
 */
export interface MobileTabDropTarget {
  /** The index in the list. */
  index: number;

  /** The element of the list. */
  listEl: HTMLElement;
}
