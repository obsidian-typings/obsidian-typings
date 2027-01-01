import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { FileDetailsView } from '../../views/FileDetailsView.d.ts';
import type { BacklinkComponent } from './BacklinkComponent.d.ts';

/**
 * {@link obsidian#View} that displays backlinks to the current file.
 *
 * @public
 * @unofficial
 */
export interface BacklinkView extends FileDetailsView {
  /**
   * The backlink component rendering linked and unlinked mentions.
   */
  backlink: BacklinkComponent;

  /**
   * Get the current view type.
   *
   * @returns The backlink view type.
   */
  getViewType(): typeof ViewType.Backlink;

  /**
   * Shows the search.
   */
  showSearch(): void;

  /**
   * Refresh the backlink results.
   */
  update(): void;
}
