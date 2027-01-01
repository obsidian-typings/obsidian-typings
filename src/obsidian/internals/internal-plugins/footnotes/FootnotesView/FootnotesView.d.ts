import type {
  FootnoteCache,
  HoverPopover,
  Pos,
  TFile
} from 'obsidian';

import type { ViewType } from '../../../../implementations/constants/ViewType.d.ts';
import type { FileDetailsView } from '../../../views/FileDetailsView.d.ts';
import type { FootnoteListItem } from './FootnoteListItem.d.ts';

/**
 * {@link obsidian#View} that lists the footnotes of the current file, in the order the file uses them.
 *
 * @public
 * @unofficial
 */
export interface FootnotesView extends FileDetailsView {
  /**
   * Rendered entries, keyed by the id of the footnote.
   */
  cache: Map<string, FootnoteListItem>;

  /**
   * Message displayed when the file has no footnotes.
   */
  emptyEl: HTMLDivElement;

  /**
   * Hover popover the view owns, or `null` if none is active.
   */
  hoverPopover: HoverPopover | null;

  /**
   * Element that holds the entries.
   */
  listEl: HTMLDivElement;

  /**
   * Element that holds the list and the message for a file without footnotes.
   */
  listWrapperEl: HTMLDivElement;

  /**
   * Remove the entries of the footnotes the file no longer has.
   *
   * @param footnotes - The footnotes of the file.
   */
  cleanCache(footnotes: FootnoteCache[]): void;

  /**
   * Remove all entries.
   */
  clearCache(): void;

  /**
   * Get the current view type.
   *
   * @returns The footnotes view type.
   */
  getViewType(): typeof ViewType.Footnotes;

  /**
   * Handle the metadata cache having resolved the links of a file, and refresh the list when it is the file of the view.
   *
   * @param file - The resolved file.
   */
  onCacheUpdate(file: TFile): void;

  /**
   * Get the entry of a footnote. An entry whose content did not change is used again.
   *
   * @param footnote - The footnote.
   * @param index - The zero-based position of the footnote in the list.
   * @param positionsById - The positions in the file where each footnote is used, keyed by the id of the footnote.
   * @returns The entry.
   */
  renderFootnote(footnote: FootnoteCache, index: number, positionsById?: Record<string, Pos[]>): Promise<FootnoteListItem>;

  /**
   * Refresh the list. Does nothing while a footnote is being edited, unless the file has no footnotes.
   *
   * @returns A promise that resolves when the list is refreshed.
   */
  update(): Promise<void>;
}
