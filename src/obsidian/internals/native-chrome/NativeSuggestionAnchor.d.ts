import type { NativeSuggestionAnchorScroller } from './NativeSuggestionAnchorScroller.d.ts';

/**
 * Where the native suggestion list is shown.
 *
 * @public
 * @unofficial
 */
export interface NativeSuggestionAnchor {
  /** The bottom of the text being completed. */
  bottom: number;

  /** The rectangle of the editor scroller. */
  scroller: NativeSuggestionAnchorScroller;

  /** How far the editor is scrolled. */
  scrollTop: number;

  /** The top of the text being completed. */
  top: number;
}
