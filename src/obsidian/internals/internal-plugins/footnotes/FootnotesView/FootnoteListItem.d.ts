import type {
  App,
  Component,
  Pos,
  TFile
} from 'obsidian';

import type { EmbedMarkdownComponent } from '../../../embed-registry/EmbedMarkdownComponent.d.ts';
import type { EmbeddedEditorView } from '../../../EmbeddedEditorView.d.ts';

/**
 * An entry of the {@link FootnotesView}: one footnote, rendered as an embed that a click opens for editing.
 *
 * @public
 * @unofficial
 */
export interface FootnoteListItem extends Component {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Element of the entry in the list.
   */
  containerEl: HTMLDivElement;

  /**
   * Element the content of the footnote is rendered into.
   */
  contentEl: HTMLDivElement;

  /**
   * Embed that shows the content of the footnote, and edits it. Set when the entry is loaded.
   */
  embed?: EmbeddedEditorView & EmbedMarkdownComponent;

  /**
   * File the footnote is in.
   */
  file: TFile;

  /**
   * Id of the footnote.
   */
  footnoteId: string;

  /**
   * Positions in the file where the footnote is used.
   */
  footRefPositions: Pos[];

  /**
   * Element that shows the number of the footnote.
   */
  idEl: HTMLDivElement;

  /**
   * Constructor.
   *
   * @param app - The app.
   * @param file - The file the footnote is in.
   * @param footnoteId - The id of the footnote.
   * @param index - The zero-based position of the footnote in the list.
   * @param footRefPositions - The positions in the file where the footnote is used.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App, file: TFile, footnoteId: string, index: number, footRefPositions?: Pos[]): this;

  /**
   * Resize the preview of the footnote.
   */
  onResize(): void;

  /**
   * Render the footnote as an embed.
   *
   * @returns A promise that resolves when the embed is loaded.
   */
  renderEmbed(): Promise<void>;

  /**
   * Update the number of the footnote and the positions where it is used. The content stays as it is.
   *
   * @param index - The zero-based position of the footnote in the list.
   * @param footRefPositions - The positions in the file where the footnote is used.
   */
  update(index: number, footRefPositions?: Pos[]): void;
}
