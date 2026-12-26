import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativePullDownRailPlacement } from './NativePullDownRailPlacement.d.ts';

/**
 * Where the iOS app shows the indicator of the pull-down gesture.
 *
 * @public
 * @unofficial
 */
export interface NativePullDownPlacement {
  /** The placement below the vertical bar, when there is one. */
  belowRail?: NativePullDownRailPlacement;

  /** The position and the size, when there is no vertical bar. */
  frame?: NativeFrame;
}
