import type { getBasesQueryResultConstructor } from '../../implementations/constructors/augmentations/bases/getBasesQueryResultConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The {@link obsidian#BasesQueryResult} contains all of the available information from executing the
   * bases query, applying filters, and evaluating formulas. The `data` or `groupedData`
   * should be displayed by your view.
   *
   * @since 1.10.0
   */
  interface BasesQueryResult {
    /**
     * All available properties from the dataset.
     *
     * @unofficial
     */
    allProperties: BasesPropertyId[];

    /**
     * Reference to the app instance.
     *
     * @unofficial
     */
    app: App;

    /**
     * The configuration of the view the result is for.
     *
     * @unofficial
     */
    config: BasesViewConfig;

    /**
     * An ungrouped version of the data, with user-configured sort and limit applied.
     * Where appropriate, views should support groupBy by using `groupedData` instead of this value.
     *
     * @official
     * @since 1.10.0
     */
    data: BasesEntry[];

    /**
     * The groups the `groupedData` getter computed. Unset until it is first read.
     *
     * @unofficial
     */
    groupedDataCache?: BasesEntryGroup[];

    /**
     * Always empty. Nothing in the app fills or reads it.
     *
     * @unofficial
     */
    highlights: unknown[];

    /**
     * The visible properties the `properties` getter computed. Unset until it is first read.
     *
     * @unofficial
     */
    propertiesCache?: BasesPropertyId[];

    /**
     * The computed summary values, by entries, property and summary key.
     *
     * @unofficial
     */
    summaryCache: WeakMap<BasesEntry[], Record<BasesPropertyId, Record<string, Value>>>;

    /**
     * Truncates the given entries in place to the configured limit.
     *
     * @param entries - The entries to limit.
     * @unofficial
     */
    applyLimit(entries: BasesEntry[]): void;

    /**
     * Sorts the given entries in place according to the configured sort.
     *
     * @param entries - The entries to sort.
     * @unofficial
     */
    applySort(entries: BasesEntry[]): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getBasesQueryResultConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app instance.
     * @param config - The view config.
     * @param allProperties - All properties.
     * @param data - The entry data.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App, config: BasesViewConfig, allProperties: BasesPropertyId[], data: BasesEntry[]): this;

    /**
     * Applies a summary function to a single property over a set of entries.
     *
     * @param queryController - The query controller to use.
     * @param entries - The entries to summarize.
     * @param prop - The property to summarize.
     * @param summaryKey - The key identifying the summary function.
     * @returns The computed summary value.
     * @official
     * @since 1.10.0
     */
    getSummaryValue(
      queryController: QueryController,
      entries: BasesEntry[],
      prop: BasesPropertyId,
      summaryKey: string
    ): Value;

    /**
     * The data to be rendered, grouped according to the groupBy config.
     * If there is no groupBy configured, returns a single group with an empty key.
     *
     * @returns The grouped entry data.
     * @official
     * @since 1.10.0
     * @deprecated - Added only for typing purposes. Use {@link groupedData} instead.
     */
    groupedData__?(): BasesEntryGroup[];

    /**
     * Visible properties defined by the user.
     *
     * @returns The visible property identifiers.
     * @official
     * @since 1.10.0
     * @deprecated - Added only for typing purposes. Use {@link properties} instead.
     */
    properties__?(): BasesPropertyId[];
  }
}
