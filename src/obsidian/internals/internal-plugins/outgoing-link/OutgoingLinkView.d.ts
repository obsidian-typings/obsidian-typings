import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { FileDetailsView } from '../../views/FileDetailsView.d.ts';
import type { OutgoingLinkComponent } from './OutgoingLinkComponent.d.ts';

/**
 * {@link obsidian#View} that displays outgoing links from the current file.
 *
 * @public
 * @unofficial
 */
export interface OutgoingLinkView extends FileDetailsView {
  /**
   * The outgoing link component rendering outgoing links and unlinked mentions.
   */
  outgoingLink: OutgoingLinkComponent;

  /**
   * Get the current view type.
   *
   * @returns The outgoing link view type.
   */
  getViewType(): typeof ViewType.OutgoingLink;

  /**
   * Refresh the outgoing links list.
   */
  update(): void;
}
