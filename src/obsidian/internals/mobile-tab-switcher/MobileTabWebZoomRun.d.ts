import type { WorkspaceLeaf } from 'obsidian';

import type { Motion } from '../motion/Motion.d.ts';

/**
 * A zoom of the tab switcher that is animated in the page.
 *
 * @public
 * @unofficial
 */
export interface MobileTabWebZoomRun {
  /** Tells this kind apart from {@link MobileTabNativeZoomRun}. */
  kind: 'web';

  /** The tab whose page is animated. */
  leaf: WorkspaceLeaf;

  /** The motion, from `0` for the page to `1` for the card. */
  motion: Motion;
}
