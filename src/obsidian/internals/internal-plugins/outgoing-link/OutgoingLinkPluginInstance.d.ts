import type {
  App,
  Menu,
  TAbstractFile,
  WorkspaceLeaf
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { OutgoingLinkPlugin } from './OutgoingLinkPlugin.d.ts';

/**
 * Plugin instance for outgoing links, displaying links from the current file.
 *
 * @public
 * @unofficial
 */
export interface OutgoingLinkPluginInstance extends InternalPluginInstance<OutgoingLinkPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * Reference to the outgoing link plugin registration.
   */
  plugin: OutgoingLinkPlugin;

  /**
   * Opens the outgoing links view in the right sidebar if it is not there, without revealing it.
   */
  initLeaf(): void;

  /**
   * Add the item that opens the outgoing links of a note to the `file-menu` event. Without a leaf, nothing is added.
   *
   * @param menu - The context menu to extend.
   * @param file - The target file or folder.
   * @param source - The source of the context menu event.
   * @param leaf - Optional workspace leaf context.
   */
  onFileMenu(menu: Menu, file: TAbstractFile, source: string, leaf?: WorkspaceLeaf): void;

  /**
   * Opens the outgoing links of the active file in a split, for the command of the same name.
   *
   * @param checking - Whether only to check that the command can run.
   * @returns `true` when there is an active file and splits are supported, otherwise `false` or `undefined`.
   */
  openForCurrentFile(checking: boolean): boolean | undefined;
}
