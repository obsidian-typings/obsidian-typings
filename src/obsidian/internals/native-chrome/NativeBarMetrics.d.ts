import type { NativeHeaderMetrics } from './NativeHeaderMetrics.d.ts';
import type { NativeToolbarMetrics } from './NativeToolbarMetrics.d.ts';

/**
 * Where the native side put its bars.
 *
 * @public
 * @unofficial
 */
export interface NativeBarMetrics {
  /** The header. */
  header: NativeHeaderMetrics;

  /** The bottom bar. */
  toolbar: NativeToolbarMetrics;
}
