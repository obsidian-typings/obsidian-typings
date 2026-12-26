import type { WorkspaceLeaf } from 'obsidian';

import type { ControlButton } from '../controls/ControlButton.d.ts';
import type { NativeButton } from './NativeButton.d.ts';
import type { NativeButtonOption } from './NativeButtonOption.d.ts';

/**
 * The buttons of the bottom bar of a sidebar.
 *
 * @public
 * @unofficial
 */
export interface NativeSidebarBarButtons {
  /** The button at the end of the bar. */
  end: NativeButton | null;

  /** The current leaf of the sidebar. */
  leaf: undefined | WorkspaceLeaf;

  /** The button that opens the menu of the view. */
  more: ControlButton | null;

  /** The id of {@link NativeSidebarBarButtons.more}. */
  moreId: string;

  /** The views of the sidebar. */
  options: NativeButtonOption[];

  /** The button that switches between the views. */
  views: ControlButton | null;

  /** The id of {@link NativeSidebarBarButtons.views}. */
  viewsId: string;
}
