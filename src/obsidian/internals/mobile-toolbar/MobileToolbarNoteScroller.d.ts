/**
 * The element that scrolls the note under the mobile toolbar.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarNoteScroller {
  /** Whether the inline title or the properties have the focus, not the editor. */
  inHeader: boolean;

  /** The element. */
  scroller: HTMLElement;
}
