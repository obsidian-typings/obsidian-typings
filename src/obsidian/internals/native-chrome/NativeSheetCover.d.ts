import type { NativeColor } from './NativeColor.d.ts';
import type { NativeOverlay } from './NativeOverlay.d.ts';

/**
 * How overlays cover an open sheet.
 *
 * @public
 * @unofficial
 */
export interface NativeSheetCover {
  /** Whether an overlay covers the sheet. */
  covered: boolean;

  /** The color of the backdrop over the sheet. */
  dim?: NativeColor;

  /** Whether the buttons of the sheet can be pressed. */
  interactive: boolean;

  /** The overlays. */
  overlays: NativeOverlay[];
}
