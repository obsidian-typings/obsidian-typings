import type { NativeFrame } from './NativeFrame.d.ts';

/**
 * Where a native bar beside an open sidebar is.
 *
 * @public
 * @unofficial
 */
export interface NativeSplitNoteBarPlacement {
  /** The rectangle outside which the bar is not drawn. */
  clip?: NativeFrame;

  /** The id of the bar. */
  id: string;

  /**
   * Get the position and the size.
   *
   * @returns The position and the size.
   */
  getFrame(): NativeFrame;
}
