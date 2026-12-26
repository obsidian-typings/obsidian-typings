export {};

declare module 'obsidian' {
  /**
   * The result of running a {@link prepareFuzzySearch} or {@link prepareSimpleSearch} callback on one text.
   * It does not say which text or file it belongs to, so keep that next to the result.
   *
   * @example
   * Find the notes with a matching name, and list them with the best match first:
   * ```ts
   * interface FileMatch extends SearchResultContainer {
   *     file: TFile;
   * }
   *
   * const search = prepareFuzzySearch('meeting');
   * const results: FileMatch[] = [];
   *
   * for (const file of this.app.vault.getMarkdownFiles()) {
   *     const match = search(file.basename);
   *     if (match) {
   *         results.push({ file, match });
   *     }
   * }
   *
   * sortSearchResults(results);
   *
   * for (const { file, match } of results) {
   *     renderResults(this.contentEl.createDiv(), file.basename, match);
   * }
   * ```
   * @since 0.9.21
   */
  interface SearchResult {
    /**
     * The matched text ranges, used to highlight the matches in the text.
     *
     * @official
     */
    matches: SearchMatches;

    /**
     * How well the text matches the query. A higher score is a better match. It can be negative,
     * so use it only to compare results of the same query.
     *
     * @official
     */
    score: number;
  }
}
