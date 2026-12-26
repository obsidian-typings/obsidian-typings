import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { Runnable } from '../internals/Runnable.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Attach to an `<input>` element or a `<div contentEditable>` to add type-ahead
   * support.
   *
   * @typeParam T - The type of the suggestion items.
   * @since 1.4.10
   */
  interface AbstractInputSuggest<T> extends PopoverSuggest<T> {
    /**
     * The last bounding rectangle used for positioning the suggestion popover.
     *
     * @unofficial
     */
    lastRect: DOMRect;

    /**
     * Limit to the number of elements rendered at once. Set to 0 to disable.
     *
     * @default `100`
     * @official
     * @since 1.4.10
     */
    limit: number;

    /**
     * The last suggestion request, or `null` before the first one. The next input cancels it.
     *
     * @unofficial
     */
    runnable: null | Runnable;

    /**
     * The text input element this suggest is attached to.
     *
     * @unofficial
     */
    textInputEl: HTMLDivElement | HTMLInputElement;

    /**
     * Automatically reposition the suggestion popover based on the input element.
     *
     * @unofficial
     */
    autoReposition(): void;

    /**
     * Accepts an `<input>` text box or a contenteditable div.
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<AbstractInputSuggest\>}.
     *
     * @param app - The app instance.
     * @param textInputEl - The text input element.
     * @returns The abstract input suggest instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App, textInputEl: HTMLDivElement | HTMLInputElement): this;

    /**
     * Gets the suggestions for the input element.
     *
     * @param query - The query to get suggestions for.
     * @returns The suggestions for the input element.
     * @example
     * ```ts
     * class MyInputSuggest extends AbstractInputSuggest<string> {
     *     protected override getSuggestions(query: string): string[] {
     *         return ['foo', 'bar'];
     *     }
     * }
     * ```
     * @example
     * ```ts
     * class MyInputSuggest extends AbstractInputSuggest<string> {
     *     protected override async getSuggestions(query: string): Promise<string[]> {
     *         return await Promise.resolve(['foo', 'bar']);
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getSuggestions} instead.
     * @since 1.5.7
     */
    getSuggestions__?(query: string): Promise<T[]> | T[];

    /**
     * Gets the value from the input element.
     *
     * @returns The value from the input element.
     * @official
     * @since 1.4.10
     */
    getValue(): string;

    /**
     * Handle changes to the input element's value.
     *
     * @unofficial
     */
    onInputChange(): void;

    /**
     * Handle the input element receiving focus.
     *
     * @unofficial
     */
    onInputFocus(): void;

    /**
     * Registers a callback to handle when a suggestion is selected by the user.
     *
     * @param callback - The callback to handle when a suggestion is selected by the user.
     * @returns The input suggest instance.
     * @example
     * ```ts
     * inputSuggest.onSelect((value, evt) => {
     *     console.log(value, evt);
     * });
     * ```
     * @official
     * @since 1.4.10
     */
    onSelect(callback: (value: T, evt: KeyboardEvent | MouseEvent) => unknown): this;

    /**
     * Callback for selecting a suggestion.
     *
     * @param value - The value of the suggestion.
     * @param evt - The event that occurred.
     * @returns The result of the callback.
     * @unofficial
     */
    selectCb?(value: T, evt: KeyboardEvent | MouseEvent): unknown;

    /**
     * Select a suggestion.
     *
     * @param value - The value of the suggestion.
     * @param evt - The event that occurred.
     * @example
     * ```ts
     * inputSuggest.selectSuggestion('foo', new MouseEvent('click'));
     * ```
     * @official
     * @since 1.6.6
     */
    selectSuggestion(value: T, evt: KeyboardEvent | MouseEvent): void;

    /**
     * Sets the value into the input element.
     *
     * @param value - The value to set.
     * @example
     * ```ts
     * inputSuggest.setValue('foo');
     * ```
     * @official
     * @since 1.4.10
     */
    setValue(value: string): void;

    /**
     * Display the given values as suggestions, truncated to `limit`, or close the popover if there are none.
     *
     * @param suggestions - The suggestion values to display.
     * @unofficial
     */
    showSuggestions(suggestions: T[]): void;
  }
}
