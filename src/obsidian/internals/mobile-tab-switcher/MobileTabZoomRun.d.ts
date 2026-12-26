import type { MobileTabNativeZoomRun } from './MobileTabNativeZoomRun.d.ts';
import type { MobileTabWebZoomRun } from './MobileTabWebZoomRun.d.ts';

/**
 * A running zoom of the tab switcher.
 *
 * @public
 * @unofficial
 */
export type MobileTabZoomRun = MobileTabNativeZoomRun | MobileTabWebZoomRun;
