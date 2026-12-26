import type {
  EditorState,
  Extension
} from '@codemirror/state';
import type {
  EditorView,
  ViewUpdate
} from '@codemirror/view';
import type {
  App,
  Component,
  Editor,
  MarkdownFileInfo,
  PaneType,
  Point,
  TFile
} from 'obsidian';

import type { ClickableToken } from './ClickableToken.d.ts';
import type { ClipboardManager } from './ClipboardManager.d.ts';
import type { EditorSuggests } from './EditorSuggests.d.ts';
import type { FoldInfo } from './FoldInfo.d.ts';
import type { MarkdownScrollableEditView } from './MarkdownScrollableEditView.d.ts';
import type { TableCell } from './TableCell.d.ts';
import type { TableCellEditor } from './TableCellEditor.d.ts';
import type { TableEditor } from './TableEditor.d.ts';

/**
 * Base interface for markdown editor views, providing CodeMirror integration and editing capabilities.
 *
 * @public
 * @unofficial
 */
export interface MarkdownBaseView extends Component {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * The callbacks {@link MarkdownBaseView.cleanup} runs, added with {@link MarkdownBaseView.onCleanup}.
   */
  cleanupFns: (() => void)[];

  /**
   * Manager that handles pasting text, html and images into the editor.
   */
  clipboardManager: ClipboardManager;

  /**
   * Codemirror editor instance.
   */
  cm: EditorView;

  /**
   * Whether CodeMirror is initialized.
   */
  cmInit: boolean;

  /**
   * Container element of the editor view.
   */
  containerEl: HTMLElement;

  /** The selection the context menu was opened for, or `null`. */
  contextMenuSelection: EditorState['selection'] | null;

  /**
   * Popup element for internal link.
   */
  cursorPopupEl: HTMLElement | null;

  /**
   * Obsidian editor instance.
   *
   * @remark Handles formatting, table creation, highlight adding, etc.
   */
  editor?: Editor;

  /**
   * Element in which the CodeMirror editor resides.
   */
  editorEl: HTMLElement;

  /**
   * Editor suggester for autocompleting files, links, aliases, etc.
   */
  editorSuggest: EditorSuggests;

  /**
   * The CodeMirror plugins that handle the rendering of, and interaction with Obsidian's Markdown.
   */
  livePreviewPlugin: Extension[];

  /**
   * Local (always active) extensions for the editor.
   */
  localExtensions: Extension[];

  /**
   * Controller of the editor view.
   */
  owner: MarkdownFileInfo;

  /**
   * Height of the scroller at the last {@link MarkdownBaseView.onResize}, in pixels. `0` before the first one.
   */
  scrollerHeight: number;

  /**
   * Whether live preview rendering is disabled.
   */
  sourceMode: boolean;

  /**
   * Reference to editor attached to table cell, if any.
   */
  tableCell: null | TableCellEditor;

  /**
   * Currently active CM instance (table cell CM or main CM).
   *
   * @returns The active CodeMirror editor view.
   */
  get activeCM(): EditorView;

  /**
   * Apply fold history to editor.
   *
   * @param info - Fold information to apply.
   */
  applyFoldInfo(info: FoldInfo): void;

  /**
   * Constructs local (always active) extensions for the editor.
   *
   * @returns Array of CodeMirror extensions.
   * @remark Creates extensions for handling dom events, editor info state fields, update listener, suggestions.
   */
  buildLocalExtensions(): Extension[];

  /**
   * Run and forget the {@link MarkdownBaseView.cleanupFns}, and drop the live preview plugin.
   */
  cleanup(): void;

  /**
   * Cleanup live preview, remove and then re-add all editor extensions.
   */
  clear(): void;

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<MarkdownBaseView\>}.
   *
   * @param app - The app.
   * @param containerEl - The element the editor is created in.
   * @param owner - The controller of the editor view.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App, containerEl: HTMLElement, owner: MarkdownFileInfo): this;

  /**
   * Clean up live preview, remove all extensions, destroy editor.
   */
  destroy(): void;

  /**
   * Removes specified tablecell.
   *
   * @param cell - Table cell editor to destroy.
   */
  destroyTableCell(cell?: TableCellEditor): void;

  /**
   * Edit a specified table cell, creating a table cell editor.
   *
   * @param cell - Table editor owning the cell.
   * @param newCell - Table cell to edit.
   * @returns The created table cell editor.
   */
  editTableCell(cell: TableEditor, newCell: TableCell): TableCellEditor;

  /**
   * Returns attached file of the owner instance.
   *
   * @returns The attached file, or `null`.
   */
  get file(): null | TFile;

  /**
   * Get the current editor document as a string.
   *
   * @returns The editor document content.
   */
  get(): string;

  /**
   * Get the address a clickable token links to.
   *
   * @param token - The clickable token.
   * @returns The address of an external link, or `null` for any other token and for a reference link that cannot be resolved.
   */
  getClickableTokenHref(token: ClickableToken): null | string;

  /**
   * Constructs extensions for the editor based on user settings.
   *
   * @returns Array of dynamic CodeMirror extensions.
   * @remark Creates extension for tab size, RTL rendering, spellchecking, pairing markdown syntax, live preview and vim.
   */
  getDynamicExtensions(): Extension[];

  /**
   * Get the current folds of the editor.
   *
   * @returns Current fold information, or `null`.
   */
  getFoldInfo(): FoldInfo | null;

  /**
   * Builds all local extensions and assigns to `this.localExtensions`.
   *
   * @returns The local extensions.
   * @remark Will build extensions if they were not already built.
   */
  getLocalExtensions(): unknown;

  /**
   * Returns the largest width an image can be resized to, which is the width of the content.
   *
   * @returns The width in pixels.
   */
  get imageResizeMaxWidth(): number;

  /**
   * Add a callback that runs at the next {@link MarkdownBaseView.cleanup}.
   *
   * @param callback - The callback to add.
   */
  onCleanup(callback: () => void): void;

  /**
   * Update the editor options when a setting they depend on changes.
   *
   * @param configKey - The key of the changed setting.
   */
  onConfigChanged(configKey: string): void;

  /**
   * Creates menu on right mouse click.
   *
   * @param $event - The pointer event.
   * @param x - Whether the context menu was triggered by keyboard.
   * @returns A promise that resolves when the context menu is handled.
   */
  onContextMenu($event: PointerEvent, x: boolean): Promise<void>;

  /**
   * Execute click functionality on token on mouse click.
   *
   * @param $event - The mouse event.
   * @param element - The clicked element.
   */
  onEditorClick($event: MouseEvent, element?: HTMLElement): void;

  /**
   * Execute drag functionality on drag start.
   *
   * @param $event - The drag event.
   * @remark Interfaces with dragManager.
   */
  onEditorDragStart($event: DragEvent): void;

  /**
   * Execute hover functionality on mouse over event.
   *
   * @param $event - The mouse event.
   * @param target - The hovered element.
   */
  onEditorLinkMouseover($event: MouseEvent, target: HTMLElement): void;

  /**
   * Execute context menu functionality on right mouse click.
   *
   * @param $event - The mouse event.
   * @deprecated Use {@link MarkdownBaseView.onContextMenu} instead.
   */
  onMenu($event: MouseEvent): void;

  /**
   * Reposition suggest and scroll position on resize.
   */
  onResize(): void;

  /**
   * Execute functionality on CM editor state update.
   *
   * @param update - The CodeMirror view update.
   * @param changed - Whether the document content changed.
   */
  onUpdate(update: ViewUpdate, changed: boolean): void;

  /**
   * Returns path of the attached file.
   *
   * @returns The file path.
   */
  get path(): string;

  /**
   * Reinitialize the editor inside new container.
   */
  reinit(): void;

  /**
   * Move the editor into the new container.
   *
   * @param newContainer - New container element for the editor.
   */
  reparent(newContainer: HTMLElement): void;

  /**
   * Bodge to reset the syntax highlighting.
   *
   * @remark Uses single-character replacement transaction.
   */
  resetSyntaxHighlighting(): void;

  /**
   * Save history of file and data (for caching, for faster reopening of same file in editor).
   */
  saveHistory(): void;

  /**
   * Returns the element that scrolls the editor. For a table cell, it is that of the editor holding the table.
   *
   * @returns The scroll container.
   */
  get scrollEl(): HTMLElement;

  /**
   * Select the line at a point and focus the editor. Runs on a triple tap on iOS.
   *
   * @param coords - The point, in screen coordinates.
   * @returns Whether there is a line to select.
   */
  selectParagraphAt(coords: Point): boolean;

  /**
   * Set the state of the editor.
   *
   * @param data - Document content to set.
   * @param clear - Whether to clear existing state.
   */
  set(data: string, clear: boolean): void;

  /**
   * Enables/disables frontmatter folding.
   */
  toggleFoldFrontmatter(): void;

  /**
   * Toggle source mode for editor and dispatch effect.
   */
  toggleSource(): void;

  /**
   * Execute functionality of token (open external link, open internal link in leaf, ...).
   *
   * A `blockid` or `footref` token does nothing.
   *
   * @param token - The clickable token.
   * @param newLeaf - Whether to open a link in a new leaf, or the kind of leaf to open it in.
   */
  triggerClickableToken(token: ClickableToken, newLeaf: boolean | PaneType): void;

  /**
   * Insert text that starts with a list marker into a list item that is still empty, without doubling the marker.
   *
   * @param view - The CodeMirror editor view.
   * @param text - The text to insert.
   * @returns Whether the text was inserted. Always `false` unless a subclass overrides it, as {@link MarkdownScrollableEditView} does.
   */
  tryCollapseListMarker(view: EditorView, text: string): boolean;

  /**
   * Turn the selected text into a link when the pasted text is an address.
   *
   * @param view - The CodeMirror editor view.
   * @param text - The pasted text: one address for all selections, or one line with an address for each.
   * @returns Whether the text was pasted as a link.
   */
  tryPasteUrl(view: EditorView, text: string): boolean;

  /**
   * Callback for onUpdate functionality added as an extension.
   *
   * @returns A callback function that handles view updates.
   */
  updateEvent(): (update: ViewUpdate) => void;

  /**
   * In mobile, creates a popover link on clickable token, if exists.
   */
  updateLinkPopup(): void;

  /**
   * Reconfigure/re-add all the dynamic extensions.
   */
  updateOptions(): void;
}
