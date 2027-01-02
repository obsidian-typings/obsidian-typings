import type { InternalPlugin } from './internal-plugins/InternalPlugin.d.ts';

/**
 * Interface for rendering file information on mobile.
 *
 * @public
 * @unofficial
 */
export interface MobileFileInfo {
  /**
   * The plugin that registered the file info. The file info is shown while the plugin is enabled.
   */
  plugin: InternalPlugin<unknown>;

  /**
   * Callback to render file info into the given element.
   *
   * @param el - The element to render file info into.
   */
  renderCallback(el: HTMLElement): void;
}
