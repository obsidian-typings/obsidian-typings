import type {
  App,
  HoverParent
} from 'obsidian';

import type { HoverLinkEvent } from '../../HoverLinkEvent.d.ts';
import type { HoverLinkEventState } from '../../HoverLinkEventState.d.ts';
import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { PagePreviewPlugin } from './PagePreviewPlugin.d.ts';

/**
 * Plugin instance for page preview, showing hover previews of linked notes.
 *
 * @public
 * @unofficial
 */
export interface PagePreviewPluginInstance extends InternalPluginInstance<PagePreviewPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * Whether each hover link source, by its id, needs the modifier key to show a preview.
   */
  options: Record<string, boolean>;

  /**
   * Handles the `hover-link` event of the workspace: shows the preview of the link when its source does not need the modifier key or the key is pressed, and otherwise waits for it.
   *
   * @param evt - The event.
   */
  onHoverLink(evt: HoverLinkEvent): void;

  /**
   * Shows the preview of a link, unless it is already shown for the same element.
   *
   * @param hoverParent - The parent the popover belongs to.
   * @param targetEl - The element the link is on.
   * @param linktext - The text of the link.
   * @param sourcePath - The path the link is resolved from.
   * @param state - The state passed to the view the preview opens.
   */
  onLinkHover(hoverParent: HoverParent, targetEl: HTMLElement | null, linktext: string, sourcePath: string, state?: HoverLinkEventState): Promise<void>;
}
