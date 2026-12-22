import type {
  App,
  Menu,
  PaneType
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { WebviewerDBStore } from './WebviewerDBStore.d.ts';
import type { WebviewerLocalOptions } from './WebviewerLocalOptions.d.ts';
import type { WebviewerOpenUrlEventDetail } from './WebviewerOpenUrlEventDetail.d.ts';
import type { WebviewerOptions } from './WebviewerOptions.d.ts';
import type { WebviewerPlugin } from './WebviewerPlugin.d.ts';

/**
 * Plugin instance for the web viewer, providing an embedded web browser within Obsidian.
 *
 * @public
 * @unofficial
 */
export interface WebviewerPluginInstance extends InternalPluginInstance<WebviewerPlugin> {
  /** Reference to the app. */
  app: App;

  /**
   * Stored history items and cached fav icons.
   */
  db: WebviewerDBStore;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: false;

  /** Options that stay on the device. */
  localOptions: WebviewerLocalOptions;

  /** Options that are saved in the vault configuration. */
  options: WebviewerOptions;

  /** Reference to the web viewer plugin registration. */
  plugin: WebviewerPlugin;

  /**
   * Check whether the home page can be opened. On mobile that takes a home page with a valid URL.
   *
   * @returns Whether the home page can be opened.
   */
  canOpenHomepage(): boolean;

  /**
   * Build a search engine URL for the given search query.
   *
   * @param searchQuery - The search query to build a URL for.
   * @returns The search engine URL.
   */
  getSearchEngineUrl(searchQuery: string): string;

  /**
   * Handle a custom open URL event from the webview.
   *
   * @param $event - The custom event containing the URL details.
   */
  handleOpenUrl($event: CustomEvent<WebviewerOpenUrlEventDetail>): void;

  /**
   * Add the menu item that opens a link in the web viewer.
   *
   * @param menu - The menu.
   * @param url - The URL of the link.
   */
  onUrlMenu(menu: Menu, url: string): void;

  /**
   * Open a URL in the web viewer.
   *
   * @param url - The URL to open.
   * @param newLeaf - The pane type or whether to open in a new leaf.
   * @param active - Whether to make the new leaf active.
   */
  openUrl(url: string, newLeaf?: boolean | PaneType, active?: boolean): void;

  /** Save {@link WebviewerPluginInstance.localOptions}. */
  saveLocalOptions(): void;

  /**
   * Save {@link WebviewerPluginInstance.options}.
   *
   * @returns A promise that resolves when they are saved.
   */
  saveOptions(): Promise<void>;

  /**
   * Update the current browsing session state.
   */
  updateSession(): void;
}
