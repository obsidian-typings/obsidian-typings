import type {
  Editor,
  MarkdownFileInfo,
  TFile
} from 'obsidian';

/**
 * The footnote that is open in the native footnote panel.
 *
 * @public
 * @unofficial
 */
export interface NativeFootnoteTarget {
  /** The editor of the note. */
  editor: Editor;

  /** The note. */
  file: null | TFile;

  /** The id of the footnote. */
  id: string;

  /** The owner of the editor. */
  view: MarkdownFileInfo;
}
