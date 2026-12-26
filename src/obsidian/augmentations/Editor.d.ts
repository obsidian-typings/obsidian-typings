import type {
  SelectionRange,
  TransactionSpec
} from '@codemirror/state';
import type { EditorView } from '@codemirror/view';

import type { Coords } from '../../@codemirror__view/internals/Coords.d.ts';
import type { getEditorConstructor } from '../implementations/constructors/augmentations/getEditorConstructor.d.ts';
import type { ClickableToken } from '../internals/ClickableToken.d.ts';
import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { CoordsLeftTop } from '../internals/CoordsLeftTop.d.ts';
import type { EditorFormattingInfo } from '../internals/editor-formatting/EditorFormattingInfo.d.ts';
import type { EditorFormattingType } from '../internals/editor-formatting/EditorFormattingType.d.ts';
import type { EditorPendingFormat } from '../internals/editor-formatting/EditorPendingFormat.d.ts';
import type { EditorPendingFormatting } from '../internals/editor-formatting/EditorPendingFormatting.d.ts';
import type { ToggleMarkdownFormattingOptions } from '../internals/editor-formatting/ToggleMarkdownFormattingOptions.d.ts';
import type { EditorCallout } from '../internals/EditorCallout.d.ts';
import type { EditorCodeFence } from '../internals/EditorCodeFence.d.ts';
import type { Fold } from '../internals/Fold.d.ts';
import type { MarkdownScrollableEditView } from '../internals/MarkdownScrollableEditView.d.ts';
import type { SearchCursor } from '../internals/SearchCursor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A common interface that bridges the gap between CodeMirror 5 and CodeMirror 6.
   *
   * @since 0.11.11
   */
  interface Editor {
    /**
     * CodeMirror editor instance.
     *
     * @unofficial
     */
    cm: EditorView;

    /**
     * HTML instance the CM editor is attached to.
     *
     * @unofficial
     */
    containerEl: HTMLElement;

    /**
     * Linked {@link obsidian#Editor} manager instance.
     *
     * @unofficial
     */
    editorComponent: MarkdownScrollableEditView | undefined;

    /**
     * Currently active CM instance.
     *
     * @returns The active CodeMirror editor view, or `null` when the editor is not instantiated.
     * @remark Can be `null` when {@link obsidian#Editor} is not instantiated.
     * @unofficial
     */
    get activeCM(): EditorView | null;

    /**
     * Make ranges of text highlighted within the editor given specified class (style).
     *
     * @param ranges - The ranges to highlight.
     * @param style - The highlight style class.
     * @param removePrevious - Whether to remove previous highlights.
     * @param range - The editor selection range.
     * @unofficial
     */
    addHighlights(
      ranges: EditorRange[],
      style: 'is-flashing' | 'obsidian-search-match-highlight',
      removePrevious: boolean,
      range?: EditorSelection
    ): void;

    /**
     * Blur the editor.
     *
     * @example
     * ```ts
     * editor.blur();
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link blur} instead.
     * @since 0.11.11
     */
    blur__?(): void;

    /**
     * Check whether the list or quote can be indented.
     *
     * @param isIndenting - Whether to check for a deeper indent rather than a shallower one.
     * @returns Whether it can.
     * @unofficial
     */
    canIndentList(isIndenting: boolean): boolean;

    /**
     * Check whether a footnote can be inserted.
     *
     * @returns Whether it can.
     * @unofficial
     */
    canInsertFootnote(): boolean;

    /**
     * Check whether the line can be moved.
     *
     * @param isDown - Whether to check for moving down rather than up.
     * @returns Whether it can.
     * @unofficial
     */
    canMoveLine(isDown: boolean): boolean;

    /**
     * Check whether there is something to redo.
     *
     * @returns Whether there is.
     * @unofficial
     */
    canRedo(): boolean;

    /**
     * Check whether there is something to undo.
     *
     * @returns Whether there is.
     * @unofficial
     */
    canUndo(): boolean;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<Editor\>}.
     *
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(): this;

    /**
     * Convert editor position to screen position.
     *
     * @param pos {@link obsidian#Editor} position.
     * @param relativeToEditor - Relative to the editor or the application window.
     * @returns The screen coordinates.
     * @unofficial
     */
    coordsAtPos(pos: EditorPosition, relativeToEditor: boolean): Coords;

    /**
     * Dispatch a transaction, and turn a format on or off at the empty cursors.
     *
     * @param spec - The transaction.
     * @param format - The format.
     * @param isAdded - Whether to turn the format on.
     * @param positions - The offsets of the cursors. The format is left alone when empty.
     * @unofficial
     */
    dispatchWithPendingToggle(spec: TransactionSpec, format: EditorPendingFormat, isAdded: boolean, positions: number[]): void;

    /**
     * Check whether every selected line satisfies a predicate.
     *
     * @param predicate - The check applied to each selected line's text.
     * @param skipEmpty - Whether to skip blank lines when the selection spans more than one line.
     * @returns `true` when at least one line was checked and all of them passed, `false` otherwise.
     * @unofficial
     */
    everyLine(predicate: (lineText: string) => boolean, skipEmpty?: boolean): boolean;

    /**
     * Execute a command.
     *
     * @param command - The command to execute.
     * @example
     * ```ts
     * editor.exec('goUp');
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link exec} instead.
     * @since 0.12.2
     */
    exec__?(command: EditorCommandName): void;

    /**
     * Expand text.
     *
     * @unofficial
     */
    expandText(): void;

    /**
     * Find the callout a line is in.
     *
     * @param line - The line.
     * @returns The callout, or `null`.
     * @unofficial
     */
    findCallout(line: number): EditorCallout | null;

    /**
     * Find the callout that starts a quote at a given depth around a line.
     *
     * @param line - The line.
     * @param depth - The quote depth.
     * @returns The callout, or `null` if the quote at that depth is not a callout.
     * @unofficial
     */
    findCalloutAt(line: number, depth: number): EditorCallout | null;

    /**
     * Find the last line of the quote at a given depth around a line.
     *
     * @param line - The line.
     * @param depth - The quote depth.
     * @returns The last line of the quote.
     * @unofficial
     */
    findQuoteEnd(line: number, depth: number): number;

    /**
     * Find the first line of the quote at a given depth around a line.
     *
     * @param line - The line.
     * @param depth - The quote depth.
     * @returns The first line of the quote.
     * @unofficial
     */
    findQuoteStart(line: number, depth: number): number;

    /**
     * Focus the editor.
     *
     * @example
     * ```ts
     * editor.focus();
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link focus} instead.
     * @since 0.11.11
     */
    focus__?(): void;

    /**
     * Unfolds all folded lines one level up.
     *
     * @remark If level 1 and 2 headings are folded, level 2 headings will be unfolded.
     * @unofficial
     */
    foldLess(): void;

    /**
     * Folds all the blocks that are of the lowest unfolded level.
     *
     * @remark If there is a document with level 1 and 2 headings, level 2 headings will be folded.
     * @unofficial
     */
    foldMore(): void;

    /**
     * Get all ranges that can be folded away in the editor.
     *
     * @returns The foldable ranges.
     * @unofficial
     */
    getAllFoldableLines(): Fold[];

    /**
     * Get the callout at the cursor.
     *
     * @returns The callout, or `null`.
     * @unofficial
     */
    getCallout(): EditorCallout | null;

    /**
     * Get the type of the callout at the cursor.
     *
     * @returns The type, or `null`.
     * @unofficial
     */
    getCalloutType(): null | string;

    /**
     * Get a clickable link - if it exists - at specified position.
     *
     * @param pos - The position to check.
     * @returns The clickable token, `null` when the position holds none, or `undefined` when the line is empty.
     * @unofficial
     */
    getClickableTokenAt(pos: EditorPosition): ClickableToken | null | undefined;

    /**
     * Get the language of the code block at the cursor.
     *
     * @returns The language, or `null` outside a code block.
     * @unofficial
     */
    getCodeBlockLanguage(): null | string;

    /**
     * Get the opening fence of the code block at the cursor.
     *
     * @returns The fence, or `null` outside a code block. Always `null` in an editor that is not a Markdown editor.
     * @unofficial
     */
    getCodeFence(): EditorCodeFence | null;

    /**
     * Get the cursor position.
     *
     * @param $string - Which end of the main selection to get. Defaults to `'head'`.
     * @returns The cursor position.
     * @example
     * ```ts
     * console.log(editor.getCursor('from'));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getCursor} instead.
     * @since 0.11.11
     */
    getCursor__?($string?: 'anchor' | 'from' | 'head' | 'to'): EditorPosition;

    /**
     * Get the editor instance.
     *
     * @returns The editor instance.
     * @deprecated Use the editor directly. Kept for compatibility with CodeMirror 5.
     * @official
     * @since 0.11.11
     */
    getDoc(): this;

    /**
     * Get all blocks that were folded by their starting character position.
     *
     * @returns A set of fold starting offsets.
     * @unofficial
     */
    getFoldOffsets(): Set<number>;

    /**
     * Get the formatting of the given ranges, with the formats turned on at an empty cursor.
     *
     * @param ranges - The ranges. When empty, the main selection is used for the heading level and the highlight color, and no format is on.
     * @returns The formatting.
     * @unofficial
     */
    getFormattingInfo(ranges: readonly SelectionRange[]): EditorFormattingInfo;

    /**
     * Get which inline formats cover all the given ranges.
     *
     * @param ranges - The ranges.
     * @returns Whether each format covers them.
     * @unofficial
     */
    getInlineFormatting(ranges: readonly SelectionRange[]): Record<EditorFormattingType, boolean>;

    /**
     * Get the text at line index (0-based).
     *
     * @param line - The line index.
     * @returns The text at the line.
     * @example
     * ```ts
     * console.log(editor.getLine(42));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getLine} instead.
     * @since 0.11.11
     */
    getLine__?(line: number): string;

    /**
     * Get the formats turned on at an empty cursor.
     *
     * @param position - The offset of the cursor.
     * @returns The formats.
     * @unofficial
     */
    getPendingFormats(position: number): EditorPendingFormat[];

    /**
     * Get the state of the formats turned on at an empty cursor.
     *
     * @param position - The offset of the cursor.
     * @returns The state, or `null` if there are none.
     * @unofficial
     */
    getPendingFormatting(position: number): EditorPendingFormatting | null;

    /**
     * Get the highlight turned on at an empty cursor.
     *
     * @param position - The offset of the cursor.
     * @returns The highlight, or `undefined` if there is none.
     * @unofficial
     */
    getPendingHighlight(position: number): EditorPendingFormat | undefined;

    /**
     * Get the text between two positions.
     *
     * @param from - The start position.
     * @param to - The end position.
     * @returns The range between the two positions.
     * @example
     * ```ts
     * console.log(editor.getRange(from, to));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getRange} instead.
     * @since 0.11.11
     */
    getRange__?(from: EditorPosition, to: EditorPosition): string;

    /**
     * Get the scroll info (horizontal and vertical scroll positions).
     *
     * @returns The scroll info.
     * @official
     * @since 0.11.11
     */
    getScrollInfo__?(): CoordsLeftTop;

    /**
     * Get the selected text.
     *
     * @returns The selection.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getSelection} instead.
     * @since 0.11.11
     */
    getSelection__?(): string;

    /**
     * Get the heading level shared by every selected line.
     *
     * @returns The heading level (1-6), or `0` when a selected line is not a heading or the levels differ.
     * @unofficial
     */
    getSelectionHeadingLevel(): number;

    /**
     * Get the content of the editor.
     *
     * @returns The content of the editor.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getValue} instead.
     * @since 0.11.11
     */
    getValue__?(): string;

    /**
     * Check if the editor is focused.
     *
     * @returns Whether the editor is focused.
     * @official
     * @since 0.11.11
     */
    hasFocus__?(): boolean;

    /**
     * Checks whether the editor has a highlight of specified class.
     *
     * @param style - The highlight style class to check for.
     * @returns Whether the editor has the specified highlight.
     * @remark If no style is specified, checks whether the editor has unknown highlights.
     * @unofficial
     */
    hasHighlight(style?: string): boolean;

    /**
     * Indents a list by one level.
     *
     * @unofficial
     */
    indentList(): void;

    /**
     * Wraps current line around specified characters.
     *
     * @param start - The starting wrapper string.
     * @param end - The ending wrapper string.
     * @remark Was added in a recent Obsidian update (1.4.0 update cycle).
     * @unofficial
     */
    insertBlock(start: string, end: string): void;

    /**
     * Insert a template callout at the current cursor position.
     *
     * @unofficial
     */
    insertCallout(): void;

    /**
     * Check whether the insert callout command would remove the callout instead of inserting one: every selected line is in a callout, but the whole callout is not selected.
     *
     * @returns Whether it would.
     * @unofficial
     */
    insertCalloutRemoves(): boolean;

    /**
     * Insert a template code block at the current cursor position.
     *
     * @unofficial
     */
    insertCodeblock(): void;

    /**
     * Insert a markdown link at the current cursor position.
     *
     * @unofficial
     */
    insertLink(): void;

    /**
     * Insert a math block (`$$ … $$`) at the current cursor position.
     *
     * @unofficial
     */
    insertMathBlock(): void;

    /**
     * Insert specified text at the current cursor position.
     *
     * @param text - The text to insert.
     * @remark Might be broken, inserts at the end of the document.
     * @unofficial
     */
    insertText(text: string): void;

    /**
     * Whether the editor is embedded in a table cell.
     *
     * @returns Whether the editor is embedded in a table cell.
     * @unofficial
     */
    get inTableCell(): boolean;

    /**
     * Check whether a line is styled as a callout header. Always `true` in an editor that is not a Markdown editor.
     *
     * @param line - The line.
     * @returns Whether it is.
     * @unofficial
     */
    isCalloutHeader(line: number): boolean;

    /**
     * Check whether an input method composes text at a cursor with formats turned on.
     *
     * @param position - The offset of the cursor.
     * @returns Whether it does.
     * @unofficial
     */
    isComposingUnderPendingFormats(position: number): boolean;

    /**
     * Check whether every selected line is in a blockquote, blank lines included.
     *
     * @returns Whether the whole selection is a blockquote.
     * @unofficial
     */
    isSelectionBlockquote(): boolean;

    /**
     * Check whether every selected non-blank line is a bullet list item that is not a task.
     *
     * @returns Whether the whole selection is a bullet list.
     * @unofficial
     */
    isSelectionBulletList(): boolean;

    /**
     * Check whether all selected lines are in a callout.
     *
     * @returns Whether they are.
     * @unofficial
     */
    isSelectionCallout(): boolean;

    /**
     * Check whether every selected non-blank line is a checked task.
     *
     * @returns Whether the whole selection is checked tasks.
     * @unofficial
     */
    isSelectionCheckedTask(): boolean;

    /**
     * Check whether the cursor is in a code block.
     *
     * @returns Whether it is.
     * @unofficial
     */
    isSelectionCodeBlock(): boolean;

    /**
     * Check whether the cursor is in a math block. Always `false` in an editor that is not a Markdown editor.
     *
     * @returns Whether it is.
     * @unofficial
     */
    isSelectionMathBlock(): boolean;

    /**
     * Check whether every selected non-blank line is a numbered list item.
     *
     * @returns Whether the whole selection is a numbered list.
     * @unofficial
     */
    isSelectionNumberList(): boolean;

    /**
     * Check whether the selection covers a whole callout, from its first line to its last.
     *
     * @returns Whether it does.
     * @unofficial
     */
    isWholeCalloutSelected(): boolean;

    /**
     * Iterate the line numbers covered by the given selections, each line once.
     *
     * @param selections - The selections whose lines to iterate.
     * @param skipEmpty - Whether to skip blank lines when the selections span more than one line.
     * @returns A generator of 0-indexed line numbers.
     * @unofficial
     */
    iterateSelectedLines(selections: EditorSelection[], skipEmpty: boolean): Generator<number, void, undefined>;

    /**
     * Get the index of the last line (0-indexed).
     *
     * @returns The index of the last line.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link lastLine} instead.
     * @since 0.11.11
     */
    lastLine__?(): number;

    /**
     * Gets the amount of lines in the document.
     *
     * @returns The amount of lines in the document.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link lineCount} instead.
     * @since 0.11.11
     */
    lineCount__?(): number;

    /**
     * Get the list of selections if multiple cursors are active.
     *
     * @returns The list of selections.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link listSelections} instead.
     * @since 0.11.11
     */
    listSelections__?(): EditorSelection[];

    /**
     * Change the depth of the selected quotes.
     *
     * @param isDeeper - Whether to make them deeper.
     * @unofficial
     */
    nestQuote(isDeeper: boolean): void;

    /**
     * Inserts a new line and continues a markdown bullet point list at the same level.
     *
     * @unofficial
     */
    newlineAndIndentContinueMarkdownList(): void;

    /**
     * Inserts a new line at the same indent level.
     *
     * @unofficial
     */
    newlineAndIndentOnly(): void;

    /**
     * Inserts a single newline, replacing the current selection.
     *
     * @unofficial
     */
    newlineOnly(): void;

    /**
     * Convert an offset to a position.
     *
     * @param offset - The offset to convert.
     * @returns The position.
     * @example
     * ```ts
     * console.log(editor.offsetToPos(123));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link offsetToPos} instead.
     * @since 0.11.11
     */
    offsetToPos__?(offset: number): EditorPosition;

    /**
     * Get the closest character position to the specified coordinates.
     *
     * @param x - The `x` coordinate.
     * @param y - The `y` coordinate.
     * @returns The closest character position to the specified coordinates.
     * @unofficial
     */
    posAtCoords(x: number, y: number): EditorPosition;

    /**
     * Get the character position at a mouse event.
     *
     * @param evt - The mouse event.
     * @returns The character position at the mouse event.
     * @unofficial
     */
    posAtMouse(evt: MouseEvent): EditorPosition;

    /**
     * Convert a position to an offset.
     *
     * @param pos - The position to convert.
     * @returns The offset.
     * @example
     * ```ts
     * console.log(editor.posToOffset({ line: 12, ch: 3 }));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link posToOffset} instead.
     * @since 0.11.11
     */
    posToOffset__?(pos: EditorPosition): number;

    /**
     * Process every line covered by the current selections.
     * `read` is called for each line first, then `write` is called for each line to produce its change.
     *
     * @typeParam T - The type of the value to process.
     * @param read - Computes a value for a line.
     * @param write - Computes the change for a line, given its value. Return nothing to leave the line unchanged.
     * @param ignoreEmpty - Whether to skip empty lines when multiple lines are selected.
     * @example
     * ```ts
     * editor.processLines(
     *     (line, lineText) => lineText.startsWith('- '),
     *     (line, lineText, isListItem) => isListItem ? undefined : { from: { line, ch: 0 }, text: '- ' },
     * );
     * ```
     * @official
     * @since 0.13.26
     */
    processLines<T>(
      read: (line: number, lineText: string) => null | T,
      write: (line: number, lineText: string, value: null | T) => EditorChange | void,
      ignoreEmpty?: boolean
    ): void;

    /**
     * Push the changes that turn a callout back into plain text.
     *
     * @param line - The line of the callout header.
     * @param changes - The changes to push to.
     * @returns The last line of the callout.
     * @unofficial
     */
    pushCalloutRemoval(line: number, changes: EditorChange[]): number;

    /**
     * Get the quote depth at the cursor.
     *
     * @returns The depth, or 0 in a list or a code block.
     * @unofficial
     */
    quoteIndentDepth(): number;

    /**
     * Redo the last action.
     *
     * @example
     * ```ts
     * editor.redo();
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link redo} instead.
     * @since 0.11.11
     */
    redo__?(): void;

    /**
     * Force the editor to refresh and remeasure its content.
     *
     * @example
     * ```ts
     * editor.refresh();
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link refresh} instead.
     * @since 0.11.11
     */
    refresh__?(): void;

    /**
     * Removes all highlights of specified class.
     *
     * @param style - The highlight style class to remove.
     * @unofficial
     */
    removeHighlights(style: string): void;

    /**
     * Replace the text between two positions.
     *
     * @param replacement - The replacement text.
     * @param from - The start position.
     * @param to - The end position. If omitted, the text is inserted at `from`.
     * @param origin - The user event that triggered the replacement.
     * @example
     * ```ts
     * editor.replaceRange('foo', from, to);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link replaceRange} instead.
     * @since 0.11.11
     */
    replaceRange__?(replacement: string, from: EditorPosition, to?: EditorPosition, origin?: string): void;

    /**
     * Replace the current selection with the given text.
     *
     * @param replacement - The replacement text.
     * @param origin - The user event that triggered the replacement.
     * @official
     * @since 0.11.11
     * @deprecated - Added only for typing purposes. Use {@link replaceSelection} instead.
     */
    replaceSelection__?(replacement: string, origin?: string): void;

    /**
     * Scroll a range into view.
     *
     * @param range - The range to scroll into view.
     * @param center - Whether to center the range.
     * @example
     * ```ts
     * editor.scrollIntoView({ from: { line: 12, ch: 3 }, to: { line: 23, ch: 4 } }, true);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link scrollIntoView} instead.
     * @since 0.13.0
     */
    scrollIntoView__?(range: EditorRange, center?: boolean): void;

    /**
     * Scroll to a specific position.
     *
     * @param x - The horizontal scroll position.
     * @param y - The vertical scroll position.
     * @example
     * ```ts
     * editor.scrollTo(12, 34);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link scrollTo} instead.
     * @since 0.11.11
     */
    scrollTo__?(x?: null | number, y?: null | number): void;

    /**
     * Adds a search cursor to the editor.
     *
     * @param searchString - The string to search for.
     * @returns The search cursor.
     * @unofficial
     */
    searchCursor(searchString: string): SearchCursor;

    /**
     * Set the type of the callout at the cursor.
     *
     * @param type - The type.
     * @unofficial
     */
    setCalloutType(type: string): void;

    /**
     * Set the language of the code block at the cursor.
     *
     * @param language - The language.
     * @unofficial
     */
    setCodeBlockLanguage(language: string): void;

    /**
     * Set the cursor position.
     *
     * @param pos - The position to set the cursor to, or a line number (0-based).
     * @param ch - The character index (0-based), if `pos` is a line number.
     * @example
     * ```ts
     * editor.setCursor({ line: 12, ch: 3 });
     * editor.setCursor(12, 3);
     * ```
     * @official
     * @since 0.11.11
     */
    setCursor(pos: EditorPosition | number, ch?: number): void;

    /**
     * Sets the markdown heading level of the line(s) under the cursor.
     *
     * @param level - The heading level (1 to 6), or 0 to remove the heading.
     * @unofficial
     */
    setHeading(level: number): void;

    /**
     * Set the text at line index (0-based).
     *
     * @param n - The line index.
     * @param text - The text to set.
     * @example
     * ```ts
     * editor.setLine(42, 'foo');
     * ```
     * @official
     * @since 0.11.11
     */
    setLine(n: number, text: string): void;

    /**
     * Set the selection.
     *
     * @param anchor - The position where the selection starts.
     * @param head - The position of the cursor. If omitted, the selection is a caret at `anchor`.
     * @example
     * ```ts
     * editor.setSelection({ line: 12, ch: 3 }, { line: 23, ch: 4 });
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link setSelection} instead.
     * @since 0.11.11
     */
    setSelection__?(anchor: EditorPosition, head?: EditorPosition): void;

    /**
     * Set the selections.
     *
     * @param ranges - The ranges to set the selections to.
     * @param main - The index of the main selection.
     * @example
     * ```ts
     * editor.setSelections([
     *     { anchor: { line: 12, ch: 3 }, head: { line: 23, ch: 4 } },
     *     { anchor: { line: 34, ch: 5 }, head: { line: 45, ch: 6 } }
     * ], 1);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link setSelections} instead.
     * @since 0.12.11
     */
    setSelections__?(ranges: EditorSelectionOrCaret[], main?: number): void;

    /**
     * Set the content of the editor.
     *
     * @param content - The content to set.
     * @example
     * ```ts
     * editor.setValue('foo');
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link setValue} instead.
     * @since 0.11.11
     */
    setValue__?(content: string): void;

    /**
     * Check if there is a selection.
     *
     * @returns Whether there is a selection.
     * @official
     * @since 0.11.11
     */
    somethingSelected(): boolean;

    /**
     * Toggles blockquote syntax on paragraph under cursor.
     *
     * @unofficial
     */
    toggleBlockquote(): void;

    /**
     * Toggle bullet point list syntax on paragraph under cursor.
     *
     * @unofficial
     */
    toggleBulletList(): void;

    /**
     * Toggle checkbox syntax on paragraph under cursor.
     *
     * @unofficial
     */
    toggleCheckList(): void;

    /**
     * Applies specified markdown syntax to selected text or word under cursor.
     *
     * @param syntax - The markdown syntax to apply.
     * @param options - The options.
     * @unofficial
     */
    toggleMarkdownFormatting(syntax: EditorFormattingType, options?: ToggleMarkdownFormattingOptions): void;

    /**
     * Toggle numbered list syntax on paragraph under cursor.
     *
     * @unofficial
     */
    toggleNumberList(): void;

    /**
     * Apply a transaction to the editor.
     *
     * @param tx - The editor transaction to apply.
     * @param origin - The user event that triggered the transaction.
     * @official
     * @since 0.13.0
     * @deprecated - Added only for typing purposes. Use {@link transaction} instead.
     */
    transaction__?(tx: EditorTransaction, origin?: string): void;

    /**
     * Convert word under cursor into a wikilink.
     *
     * @param embed - Whether to embed the link or not.
     * @unofficial
     */
    triggerWikilink(embed: boolean): void;

    /**
     * Undo the last action.
     *
     * @example
     * ```ts
     * editor.undo();
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link undo} instead.
     * @since 0.11.11
     */
    undo__?(): void;

    /**
     * Unindents a list by one level.
     *
     * @unofficial
     */
    unindentList(): void;

    /**
     * Get the word at a specific position.
     *
     * @param pos - The position to get the word at.
     * @returns A range object containing the word or `null` if there is no word at the position.
     * @example
     * ```ts
     * console.log(editor.wordAt({ line: 12, ch: 3 }));
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link wordAt} instead.
     * @since 0.11.11
     */
    wordAt__?(pos: EditorPosition): EditorRange | null;
  }
}
