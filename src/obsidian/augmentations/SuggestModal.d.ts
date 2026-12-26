import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { NativeResults } from '../internals/native-chrome/NativeResults.d.ts';
import type { NativeSearch } from '../internals/native-chrome/NativeSearch.d.ts';
import type { SuggestModalChooser } from '../internals/SuggestModalChooser.d.ts';
import type { SuggestModalHeader } from '../internals/SuggestModalHeader.d.ts';
import type { SuggestModalHeaderBackButton } from '../internals/SuggestModalHeaderBackButton.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A modal that lets the user choose from a list of suggestions.
   *
   * @typeParam T - The type of the suggestion items.
   * @since 0.9.20
   */
  interface SuggestModal<T> extends Modal, ISuggestOwner<T> {
    /**
     * The suggestion chooser that manages selection and rendering.
     *
     * @unofficial
     */
    chooser: SuggestModalChooser<T, this>;

    /**
     * Button element to clear the input field.
     *
     * @unofficial
     */
    clearButtonEl: HTMLDivElement;

    /**
     * Call-to-action element displayed in the modal.
     *
     * @unofficial
     */
    ctaEl: HTMLDivElement;

    /**
     * The text to display when there are no suggestions.
     *
     * @official
     * @since 0.9.20
     */
    emptyStateText: string;

    /**
     * The label of the header, read by the native results, or `null` without a header.
     *
     * @unofficial
     */
    headerText: null | string;

    /**
     * The element that holds the input, its call to action and its clear button.
     *
     * @unofficial
     */
    inputContainerEl: HTMLDivElement;

    /**
     * The input element.
     *
     * @official
     * @since 0.9.20
     */
    inputEl: HTMLInputElement;

    /**
     * Element displaying keyboard shortcut instructions.
     *
     * @unofficial
     */
    instructionsEl: HTMLDivElement;

    /**
     * Whether the suggest modal is currently open.
     *
     * @unofficial
     */
    isOpen: boolean;

    /**
     * The maximum number of suggestions to show.
     *
     * @official
     * @since 0.9.20
     */
    limit: number;

    /**
     * The results, as the native interface shows them.
     *
     * @unofficial
     */
    nativeResults: NativeResults | null;

    /**
     * The search field, as the native interface shows it.
     *
     * @unofficial
     */
    nativeSearch: NativeSearch;

    /**
     * The result container element.
     *
     * @official
     * @since 0.9.20
     */
    resultContainerEl: HTMLElement;

    /**
     * The renderer of the rows the modal shares with the native results, or `null` if the modal renders its own.
     *
     * @unofficial
     */
    sharedRenderer: ((value: T, el: HTMLElement) => void) | null;

    /**
     * Add a header above the input.
     *
     * @param header - The header.
     * @param backButton - The back button shown in place of the icon.
     * @unofficial
     */
    addHeader(header: SuggestModalHeader, backButton?: SuggestModalHeaderBackButton): void;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<SuggestModal\>}.
     *
     * @param app - The app instance.
     * @returns The suggest modal instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App): this;

    /**
     * Check whether the modal renders its rows with the renderer it shares with the native results.
     *
     * @returns Whether it does.
     * @unofficial
     */
    drawsSharedRows(): boolean;

    /**
     * Get the suggestions.
     *
     * @param query - The query to get the suggestions for.
     * @returns The suggestions.
     * @example
     * ```ts
     * class MySuggestModal extends SuggestModal<string> {
     *     public override getSuggestions(query: string): string[] {
     *         return ['foo', 'bar'];
     *     }
     * }
     * ```
     * @example
     * ```ts
     * class MySuggestModal extends SuggestModal<string> {
     *     public override async getSuggestions(query: string): Promise<string[]> {
     *         return Promise.resolve(['foo', 'bar']);
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getSuggestions} instead.
     * @since 1.5.7
     */
    getSuggestions__?(query: string): Promise<T[]> | T[];

    /**
     * Called when the user chooses a suggestion.
     *
     * @param item - The chosen suggestion.
     * @param evt - The event that triggered the choice.
     * @example
     * ```ts
     * class MySuggestModal extends SuggestModal<string> {
     *     public override onChooseSuggestion(item: string, evt: MouseEvent | KeyboardEvent): void {
     *         console.log(item);
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link onChooseSuggestion} instead.
     * @since 1.5.7
     */
    onChooseSuggestion__?(item: T, evt: KeyboardEvent | MouseEvent): void;

    /**
     * Handle input change in the suggest modal.
     *
     * @unofficial
     */
    onInput(): void;

    /**
     * Called when there are no suggestions to show. By default, this shows the {@link SuggestModal.emptyStateText}.
     *
     * @official
     * @since 0.9.20
     */
    onNoSuggestion(): void;

    /**
     * Called after every selection change, including the programmatic one that follows
     * {@link SuggestModalChooser.setSuggestions}.
     *
     * @param value - The newly selected value.
     * @param evt - The event that moved the selection, or `null` / omitted when it moved programmatically.
     * @unofficial
     */
    onSelectedChange?(value: T, evt?: KeyboardEvent | MouseEvent | null): void;

    /**
     * Render a suggestion.
     *
     * @param value - The value of the suggestion.
     * @param el - The element to render the suggestion to.
     * @example
     * ```ts
     * class MySuggestModal extends SuggestModal<string> {
     *     public override renderSuggestion(value: string, el: HTMLElement): void {
     *         el.createEl('strong', { text: value });
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link renderSuggestion} instead.
     * @since 1.5.7
     */
    renderSuggestion__?(value: T, el: HTMLElement): void;

    /**
     * Select the active suggestion.
     *
     * @param evt - The event that triggered the selection.
     * @official
     * @since 1.7.2
     */
    selectActiveSuggestion(evt: KeyboardEvent | MouseEvent): void;

    /**
     * Select a suggestion.
     *
     * @param value - The value of the suggestion.
     * @param evt - The event that triggered the selection.
     * @official
     * @since 0.9.20
     */
    selectSuggestion(value: T, evt: KeyboardEvent | MouseEvent): void;

    /**
     * Set the instructions.
     *
     * @param instructions - The instructions.
     * @official
     * @since 0.9.20
     */
    setInstructions(instructions: Instruction[]): void;

    /**
     * Set the placeholder text.
     *
     * @param placeholder - The placeholder text.
     * @official
     * @since 0.9.20
     */
    setPlaceholder(placeholder: string): void;

    /**
     * Refresh the displayed suggestions based on the current query.
     *
     * @unofficial
     */
    updateSuggestions(): void;
  }

  namespace SuggestModal {
    /**
     * The suggest modal playing its close animation, so the next one to open does not animate its opening.
     *
     * @unofficial
     */
    let closing: null | SuggestModal<unknown>;
  }
}
