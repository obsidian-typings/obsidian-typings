/**
 * The options of a Publish site. The default applies when an option is absent.
 *
 * @public
 * @unofficial
 */
export interface PublishSiteOptions {
  /**
   * The theme of the site.
   *
   * @default `'light'`
   */
  defaultTheme?: 'dark' | 'light' | 'system';

  /**
   * The Google Analytics tracking code.
   *
   * @default `''`
   */
  googleAnalytics?: string;

  /**
   * Whether the page titles are hidden.
   *
   * @default `false`
   */
  hideTitle?: boolean;

  /**
   * The home page file.
   *
   * @default `''`
   */
  indexFile?: string;

  /**
   * The logo file.
   *
   * @default `''`
   */
  logo?: string;

  /**
   * The items hidden from the navigation.
   *
   * @default `[]`
   */
  navigationHiddenItems?: string[];

  /**
   * The order of the navigation items.
   *
   * @default `[]`
   */
  navigationOrdering?: string[];

  /**
   * Whether search engines are asked not to index the site.
   *
   * @default `false`
   */
  noindex?: boolean;

  /**
   * Whether the line length is limited.
   *
   * @default `true`
   */
  readableLineLength?: boolean;

  /**
   * Whether the backlinks are shown.
   *
   * @default `false`
   */
  showBacklinks?: boolean;

  /**
   * Whether the graph is shown.
   *
   * @default `true`
   */
  showGraph?: boolean;

  /**
   * Whether hovering an internal link shows a preview.
   *
   * @default `false`
   */
  showHoverPreview?: boolean;

  /**
   * Whether the navigation is shown.
   *
   * @default `true`
   */
  showNavigation?: boolean;

  /**
   * Whether the table of contents is shown.
   *
   * @default `false`
   */
  showOutline?: boolean;

  /**
   * Whether the search is shown.
   *
   * @default `false`
   */
  showSearch?: boolean;

  /**
   * Whether visitors can switch the theme.
   *
   * @default `false`
   */
  showThemeToggle?: boolean;

  /**
   * The name of the site.
   *
   * @default `''`
   */
  siteName?: string;

  /**
   * Whether the pages open side by side.
   *
   * @default `false`
   */
  slidingWindowMode?: boolean;

  /**
   * Whether single line breaks are ignored, as Markdown specifies.
   *
   * @default `false`
   */
  strictLineBreaks?: boolean;
}
