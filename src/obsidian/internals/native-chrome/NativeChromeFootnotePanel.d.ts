import type { Rect } from '@codemirror/view';
import type {
  Editor,
  MarkdownFileInfo
} from 'obsidian';

import type { ExtractConstructor } from '../constructors/ExtractConstructor.d.ts';
import type { NativeChrome } from './NativeChrome.d.ts';
import type { NativeFootnoteEditor } from './NativeFootnoteEditor.d.ts';
import type { NativeFootnotePage } from './NativeFootnotePage.d.ts';
import type { NativeFootnotePanelEvent } from './NativeFootnotePanelEvent.d.ts';
import type { NativeFootnoteTarget } from './NativeFootnoteTarget.d.ts';
import type { NativeFootnoteUndo } from './NativeFootnoteUndo.d.ts';

/**
 * The native panel for editing a footnote. It is the owner of its editor, which it passes itself to.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeFootnotePanel extends MarkdownFileInfo {
  /** The top of the panel in client coordinates, or `null` until the native side says so. */
  cardTop: null | number;

  /** The native interface. */
  chrome: NativeChrome;

  /** The footnote that is open. */
  current: NativeFootnoteTarget | null;

  /** The editor, or `null` until it is created. */
  editMode: NativeFootnoteEditor | null;

  /** The class {@link NativeChromeFootnotePanel.editMode} is created from. */
  FootnoteEditorClass: ExtractConstructor<NativeFootnoteEditor>;

  /** Whether the panel has the focus. */
  readonly isFocused: boolean;

  /** The window of the panel, or `null` until it is created. */
  page: NativeFootnotePage | null;

  /** The scroll position the editor owner reports. It is always `0`. */
  scroll: number;

  /** The height of the window of the panel. */
  shownHeight: number;

  /** The text of the footnote in the note, as the panel last read or wrote it. */
  shownText: string;

  /** Undoes the insertion of the footnote, when the panel was opened for a new one. */
  undoFallback?: NativeFootnoteUndo | undefined;

  /**
   * Give the focus back to the note, and run an action on it.
   *
   * @param action - The action.
   */
  actOnNote(action: (view: MarkdownFileInfo) => void): void;

  /** Give the focus back to the note. */
  finish(): void;

  /** Focus the editor of the panel. */
  focus(): void;

  /**
   * Get the editor of the panel, and create it when there is none.
   *
   * @returns The editor, or `null` when the window cannot be opened.
   */
  getFootnoteEditor(): NativeFootnoteEditor | null;

  /**
   * Get the mode of the editor.
   *
   * @returns The mode.
   */
  getMode(): 'source';

  /**
   * Get where to show suggestions for the panel.
   *
   * @param editor - The editor.
   * @param rect - The rectangle in the editor.
   * @returns The rectangle, or `null` when the editor is not in the panel.
   */
  getSuggestionRect(editor: Editor, rect: Rect): null | Rect;

  /**
   * Give the focus back to an editor.
   *
   * @param editor - The editor of the note.
   */
  handBack(editor: Editor): void;

  /** Close the panel. */
  hide(): void;

  /**
   * Check whether a document is the one of the panel.
   *
   * @param doc - The document.
   * @returns Whether it is.
   */
  isCardPage(doc: Document): boolean;

  /**
   * Whether something that belongs to the panel, such as the command list, has the keyboard.
   *
   * @returns Whether it has.
   */
  get keyboardIsLent(): boolean;

  /** Called when the panel has lost the focus. */
  lostFocus(): void;

  /**
   * Handle an event of the native side.
   *
   * @param type - The type of the event, `top` or `delete`.
   * @param $event - The event.
   */
  onEvent(type: string, $event: NativeFootnotePanelEvent): void;

  /**
   * Open the panel for a footnote that was just inserted.
   *
   * @param editor - The editor of the note.
   * @param id - The id of the footnote.
   * @param getUndo - Gets what undoes the insertion.
   * @returns Whether it was opened.
   */
  open(editor: Editor, id: string, getUndo: (panel: this) => NativeFootnoteUndo): boolean;

  /**
   * Open the window of the panel.
   *
   * @returns The window, or `null` when it cannot be opened.
   */
  openPage(): NativeFootnotePage | null;

  /**
   * Get the path of the note.
   *
   * @returns The path, or an empty string.
   */
  get path(): string;

  /** Scroll the note so that the panel does not cover the cursor. */
  scrollCaretAboveCard(): void;

  /**
   * Set whether the panel has the focus.
   *
   * @param isFocused - Whether the panel has the focus.
   */
  setFocused(isFocused: boolean): void;

  /**
   * Show a footnote.
   *
   * @param editor - The editor of the note.
   * @param view - The owner of the editor.
   * @param id - The id of the footnote.
   * @param shouldFocus - Whether to focus the panel.
   * @param undo - Undoes the insertion of a new footnote.
   * @returns Whether it is shown.
   */
  show(editor: Editor, view: MarkdownFileInfo, id: string, shouldFocus: boolean, undo?: NativeFootnoteUndo): boolean;

  /**
   * Show the search of the note.
   *
   * @param replace - Whether to show the replace input.
   */
  showSearch(replace: boolean): void;

  /** Called by the editor when it scrolls. It does nothing. */
  syncScroll(): void;

  /**
   * Give the keyboard back to the panel.
   *
   * @returns Whether it took the keyboard.
   */
  takeKeyboardBack(): boolean;

  /** Toggle the mode of the note. */
  toggleMode(): void;

  /** Update the panel. */
  update(): void;

  /**
   * Write the text of the footnote to the note.
   *
   * @param text - The text.
   */
  write(text: string): void;
}
