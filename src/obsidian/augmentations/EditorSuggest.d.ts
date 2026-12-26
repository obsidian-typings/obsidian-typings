import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { NativeSuggestionAnchor } from '../internals/native-chrome/NativeSuggestionAnchor.d.ts';
import type { NativeSuggestionOwner } from '../internals/native-chrome/NativeSuggestionOwner.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Provides autocomplete suggestions in the editor.
   *
   * @typeParam T - The type of the suggestion items.
   * @since 0.12.17
   */
  interface EditorSuggest<T> extends PopoverSuggest<T> {
    /**
     * Current suggestion context, containing the result of `onTrigger`.
     * This will be `null` any time the {@link EditorSuggest} is not supposed to run.
     *
     * @official
     * @since 0.12.17
     */
    context: EditorSuggestContext | null;

    /**
     * The element holding the keyboard-shortcut instructions.
     *
     * @unofficial
     */
    instructionsEl: HTMLElement;

    /**
     * Override this to use a different limit for suggestion items.
     *
     * @official
     * @since 0.12.17
     */
    limit: number;

    /**
     * Owns the native suggestion list while it is shown.
     *
     * @unofficial
     */
    nativeOwner: NativeSuggestionOwner | null;

    /**
     * The suggestions the native list shows.
     *
     * @unofficial
     */
    nativeValues: null | T[];

    /**
     * Close the native list of the suggestions, if they are shown in it.
     *
     * @unofficial
     */
    closeNativeList(): void;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<EditorSuggest\>}.
     *
     * @param app - The app instance.
     * @returns The editor suggest instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App): this;

    /**
     * Get where the native list is shown.
     *
     * @returns The place, or `null`.
     * @unofficial
     */
    getAnchor(): NativeSuggestionAnchor | null;

    /**
     * Describe a suggestion for the native list. Without it the list is not shown natively.
     *
     * @param value - The suggestion.
     * @param onIconDrawn - Called when the icon has been drawn.
     * @returns The description.
     * @unofficial
     */
    getNativeRow?(value: T, onIconDrawn: () => void): unknown;

    /**
     * Get the number of rows in one page of the native list.
     *
     * @returns The number, or `null` without a native list.
     * @unofficial
     */
    getPageSize(): null | number;

    /**
     * Generate suggestion items based on this context. Can be async, but preferably sync.
     * When generating async suggestions, you should pass the context along.
     *
     * @param context - The context of the suggestion.
     * @returns The suggestion items.
     * @example
     * ```ts
     * class MyEditorSuggest extends EditorSuggest<string> {
     *     public override getSuggestions(context: EditorSuggestContext): string[] {
     *         return ['Item 1', 'Item 2', 'Item 3'];
     *     }
     * }
     * ```
     * @example
     * ```ts
     * class MyEditorSuggest extends EditorSuggest<string> {
     *     public override getSuggestions(context: EditorSuggestContext): Promise<string[]> {
     *         return Promise.resolve(['Item 1', 'Item 2', 'Item 3']);
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getSuggestions} instead.
     * @since 0.12.17
     */
    getSuggestions__?(context: EditorSuggestContext): Promise<T[]> | T[];

    /**
     * Get the rectangle of the text being completed.
     *
     * @returns The rectangle, or `null`.
     * @unofficial
     */
    getTargetRect(): DOMRect | null;

    /**
     * Based on the editor line and cursor position, determine if this {@link obsidian#EditorSuggest} should be triggered at this moment.
     * Typically, you would run a regular expression on the current line text before the cursor.
     * Return `null` to indicate that this editor suggest is not supposed to be triggered.
     *
     * Please be mindful of performance when implementing this function, as it will be triggered very often (on each keypress).
     * Keep it simple, and return `null` as early as possible if you determine that it is not the right time.
     *
     * @param cursor - The cursor position.
     * @param editor - The editor instance.
     * @param file - The file being edited.
     * @returns The trigger info or `null` if the suggestion is not supposed to be triggered.
     * @example
     * ```ts
     * class MyEditorSuggest extends EditorSuggest<string> {
     *     public override onTrigger(cursor: EditorPosition, editor: Editor, file: TFile | null): EditorSuggestTriggerInfo | null {
     *         const match = editor.getLine(cursor.line).slice(0, cursor.ch).match(/@(\w*)$/);
     *         if (!match) {
     *             return null;
     *         }
     *         return {
     *             start: { line: cursor.line, ch: cursor.ch - match[0].length },
     *             end: cursor,
     *             query: match[1] ?? '',
     *         };
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link onTrigger} instead.
     * @since 1.1.13
     */
    onTrigger__?(cursor: EditorPosition, editor: Editor, file: null | TFile): EditorSuggestTriggerInfo | null;

    /**
     * Set the instructions for the suggestion.
     *
     * @param instructions - The instructions for the suggestion.
     * @example
     * ```ts
     * suggest.setInstructions([{ command: '↑↓', purpose: 'Navigate' }]);
     * ```
     * @official
     * @since 0.13.0
     */
    setInstructions(instructions: Instruction[]): void;

    /**
     * Show the native suggestion list.
     *
     * @returns Whether it is shown.
     * @unofficial
     */
    showNativeList(): boolean;

    /**
     * Show the suggestions in the popover, closing the native list first.
     *
     * @unofficial
     */
    showPopover(): void;

    /**
     * Display the given values as suggestions, truncated to `limit`, or close the popover if there are none.
     *
     * @param results - The suggestion values to display.
     * @unofficial
     */
    showSuggestions(results: T[]): void;

    /**
     * Evaluates the trigger at the cursor and updates the suggestion context.
     *
     * @param editor - The editor.
     * @param file - The file being edited, or `null` for an editor with no file.
     * @param force - Whether to (re)open the suggestion popover even if it is not currently open.
     * @returns Whether a trigger matched.
     * @unofficial
     */
    trigger(editor: Editor, file: null | TFile, force: boolean): boolean;

    /**
     * Repositions the suggestion popover at the current trigger location.
     *
     * @unofficial
     */
    updatePosition(): void;
  }
}
