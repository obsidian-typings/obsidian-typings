import type { getFuzzySuggestModalConstructor } from '../implementations/constructors/augmentations/getFuzzySuggestModalConstructor.d.ts';
import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Suggest modal for fuzzy search.
   *
   * @typeParam T - The type of the item that was searched for.
   * @since 0.9.20
   */
  interface FuzzySuggestModal<T> extends SuggestModal<FuzzyMatch<T>> {
    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<FuzzySuggestModal\>}.
     *
     * @param app - The app instance.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App): this;

    /**
     * Get the items to be used in the fuzzy search.
     *
     * @returns the items to be used in the fuzzy search.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override getItems(): string[] {
     *         return ['foo', 'bar', 'baz'];
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getItems} instead.
     * @since 0.9.20
     */
    getItems__?(): T[];

    /**
     * Get the text of an item, which is used for the fuzzy search and displayed in the suggestion.
     *
     * @param item - The item to get the text for.
     * @returns The text to be displayed in the suggestion.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override getItemText(item: string): string {
     *         return `--- ${item} ---`;
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getItemText} instead.
     * @since 0.9.20
     */
    getItemText__?(item: T): string;

    /**
     * Get the suggestions by fuzzy matching the query against the text of each item from {@link FuzzySuggestModal.getItems}.
     *
     * @param query - The query to search for.
     * @returns The matching items, sorted by score.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override getSuggestions(query: string): FuzzyMatch<string>[] {
     *         return [{ item: 'foo' + query, match: { score: 1, matches: [[0, 3]] } }];
     *     }
     * }
     * ```
     * @official
     * @since 0.9.20
     */
    getSuggestions(query: string): FuzzyMatch<T>[];

    /**
     * Called when an item is chosen.
     *
     * @param item - The item that was chosen.
     * @param evt - The event that triggered the choice.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override onChooseItem(item: string, evt: MouseEvent | KeyboardEvent): void {
     *         console.log(item);
     *     }
     * }
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link onChooseSuggestion} instead.
     * @since 0.9.20
     */
    onChooseItem__?(item: T, evt: KeyboardEvent | MouseEvent): void;

    /**
     * Called when a suggestion is chosen.
     *
     * @param item - The chosen match.
     * @param evt - The event that triggered the choice.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override onChooseSuggestion(item: FuzzyMatch<string>, evt: MouseEvent | KeyboardEvent): void {
     *         console.log(item);
     *     }
     * }
     * ```
     * @official
     * @since 0.9.20
     */
    onChooseSuggestion(item: FuzzyMatch<T>, evt: KeyboardEvent | MouseEvent): void;

    /**
     * Render the suggestion.
     *
     * @param item - The item to render.
     * @param el - The element to render the suggestion to.
     * @example
     * ```ts
     * class MyFuzzySuggestModal extends FuzzySuggestModal<string> {
     *     public override renderSuggestion(item: FuzzyMatch<string>, el: HTMLElement): void {
     *         el.createEl('strong', { text: item.item });
     *     }
     * }
     * ```
     * @official
     * @since 0.9.20
     */
    renderSuggestion(item: FuzzyMatch<T>, el: HTMLElement): void;

    /**
     * Sorts the fuzzy-match suggestions, highest score first.
     *
     * @param suggestions - The suggestions to sort in place.
     * @unofficial
     */
    sortSuggestions(suggestions: FuzzyMatch<T>[]): void;
  }
}
