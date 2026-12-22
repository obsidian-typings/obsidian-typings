/**
 * Options of the web viewer core plugin that stay on the device, in the local storage of the vault.
 *
 * @public
 * @unofficial
 */
export interface WebviewerLocalOptions {
  /** URL of the custom search engine, with `%s` in place of the query. */
  customSearchEngine?: string;

  /** URL of the home page. */
  homepage?: string;

  /** Id of the search engine, or `custom` for {@link WebviewerLocalOptions.customSearchEngine}. */
  searchEngine?: string;
}
