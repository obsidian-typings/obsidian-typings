import type { NativeToolbarMetricsButton } from './NativeToolbarMetricsButton.d.ts';

/**
 * Where the native bottom bar is.
 *
 * @public
 * @unofficial
 */
export interface NativeToolbarMetrics {
  /** The distance from the bottom edge. */
  bottom: number;

  /** The buttons of the main group. */
  buttons: NativeToolbarMetricsButton[];

  /** The width of the main group. */
  groupWidth: number;

  /** The height. */
  height: number;

  /** The distance from the left edge. */
  left: number;

  /** The distance from the right edge. */
  right: number;
}
