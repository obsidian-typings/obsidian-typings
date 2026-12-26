import type { NativeColor } from '../native-chrome/NativeColor.d.ts';

/**
 * The colors that go with a sidebar in a web view of its own.
 *
 * @public
 * @unofficial
 */
export interface MobileSidebarColors {
  /** The background color of the sidebar. */
  background: NativeColor | null;

  /** The color that dims the note. */
  dim: NativeColor | null;
}
