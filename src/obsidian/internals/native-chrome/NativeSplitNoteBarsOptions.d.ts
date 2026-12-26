import type { NativeSplitNoteBarPlacement } from './NativeSplitNoteBarPlacement.d.ts';

/**
 * Options for splitting the native navigation bar.
 *
 * @public
 * @unofficial
 */
export interface NativeSplitNoteBarsOptions {
  /** Whether to keep the second bar. Defaults to `true`. */
  showEnd?: boolean;

  /**
   * Place the first bar.
   *
   * @param width - The width of the first bar.
   * @returns Where it is.
   */
  start?(width: number): NativeSplitNoteBarPlacement;
}
