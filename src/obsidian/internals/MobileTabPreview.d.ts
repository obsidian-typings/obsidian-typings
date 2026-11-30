import type {
  App,
  Component,
  WorkspaceLeaf
} from 'obsidian';

import type { MobileTabSwitcher } from './MobileTabSwitcher.d.ts';

/**
 * Preview card of one tab in the mobile tab switcher.
 *
 * @public
 * @unofficial
 */
export interface MobileTabPreview extends Component {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Container element of the preview card.
   */
  containerEl: HTMLDivElement;

  /**
   * The leaf the preview shows.
   */
  leaf: WorkspaceLeaf;

  /**
   * Placeholder element, showing the leaf's icon when there is no preview image.
   */
  placeholderEl: HTMLDivElement;

  /**
   * Image element showing the cached preview image.
   */
  previewImgEl: HTMLImageElement;

  /**
   * The tab switcher that owns the preview.
   */
  switcher: MobileTabSwitcher;

  /**
   * Element showing the leaf's display text.
   */
  titleEl: HTMLDivElement;

  /**
   * Activate the leaf and hide the tab switcher.
   */
  onClick(): void;

  /**
   * Update the title and clear the active state.
   */
  render(): void;

  /**
   * Show the placeholder or the preview image.
   *
   * @param isPlaceholderShown - Whether to show the placeholder instead of the image.
   */
  togglePlaceholder(isPlaceholderShown: boolean): void;
}
