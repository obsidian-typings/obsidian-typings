import type {
  ItemView,
  TAbstractFile,
  TFile,
  WorkspaceLeaf
} from 'obsidian';

import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { NavigationSearch } from '../../components/NavigationSearch.d.ts';
import type { ObsidianSearchQuery } from '../../search-query/ObsidianSearchQuery.d.ts';
import type { Tree } from '../../tree/Tree.d.ts';
import type { TreeItem } from '../../tree/TreeItem.d.ts';
import type { HeaderDom } from '../backlink/HeaderDom.d.ts';
import type { SyncFileTreeItem } from './SyncFileTreeItem.d.ts';
import type { SyncGroupTreeItem } from './SyncGroupTreeItem.d.ts';
import type { SyncPluginInstance } from './SyncPluginInstance.d.ts';
import type { SyncRecentFiles } from './SyncRecentFiles.d.ts';
import type { SyncServerFile } from './SyncServerFile.d.ts';
import type { SyncViewGroups } from './SyncViewGroups.d.ts';

/**
 * {@link obsidian#ItemView} that displays the Obsidian Sync status and settings.
 *
 * @public
 * @unofficial
 */
export interface SyncView extends ItemView {
  /** The row of the active file, `null` when it has none. */
  activeDom: null | SyncFileTreeItem;

  /** The file rows built so far, keyed by vault path. */
  fileItems: Record<string, SyncFileTreeItem>;

  /** The server file record of each row, keyed by the element of the row. */
  files: WeakMap<HTMLElement, SyncServerFile>;

  /** The groups of recent changes. */
  groups: SyncViewGroups;

  /** The navigation header, shown only when the remote vault has several users. */
  headerDom: HeaderDom;

  /** Whether the changes of the current user are hidden. */
  hideMyChanges: boolean;

  /** Whether the remote vault has several users. */
  isSharedVault: boolean;

  /** The loading indicator, hidden after the first update. */
  loadingEl: HTMLDivElement;

  /** When the list was last rebuilt. */
  previousRefreshDate?: moment.Moment;

  /** The search of the header. */
  search: NavigationSearch;

  /** The current search query, `null` when the search is empty. */
  searchQuery: null | ObsidianSearchQuery;

  /** The Sync plugin instance. */
  sync: SyncPluginInstance;

  /** The tree of recent changes, grouped by day. */
  tree: Tree<TreeItem>;

  /** The message shown when no remote vault is connected. */
  uninitializedEl: HTMLDivElement;

  /** The names of the users of the remote vault, keyed by user id. */
  userMap: Record<string, string>;

  /** Whether {@link SyncView.userMap} is loaded. */
  userMapLoaded: boolean;

  /**
   * Add the row of a file to a group, creating the row when there is none.
   *
   * @param file - The server file record.
   * @param group - The group.
   */
  addItemToGroup(file: SyncServerFile, group: SyncGroupTreeItem): void;

  /**
   * Constructor.
   *
   * @param leaf - The workspace leaf.
   * @param syncPluginInstance - The sync plugin instance.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor3__?(leaf: WorkspaceLeaf, syncPluginInstance: SyncPluginInstance): this;

  /**
   * Delete the files of the selected rows, asking for confirmation as the settings require.
   *
   * @returns A promise that resolves when every selected file is handled.
   */
  deleteSelection(): Promise<void>;

  /**
   * Group the server file records by the day of their modification, without folders, deleted files and hidden changes.
   *
   * @returns The groups.
   */
  getRecentSyncFiles(): SyncRecentFiles;

  /**
   * Get the current view type.
   *
   * @returns The sync view type.
   */
  getViewType(): typeof ViewType.Sync;

  /**
   * Rebuild the list when the day has changed since the last time.
   *
   * @returns A promise that resolves when the list is up to date.
   */
  handleRefreshInterval(): Promise<void>;

  /**
   * Load {@link SyncView.userMap} once, when Sync is connected.
   *
   * @returns A promise that resolves when the names are loaded.
   */
  loadUsernameMap(): Promise<void>;

  /**
   * Remove the row of a deleted file.
   *
   * @param file - The deleted file.
   */
  onDelete(file: TAbstractFile): void;

  /**
   * Delete the files of the selected rows.
   *
   * @param $event - The event that asked for it.
   */
  onDeleteSelectedItems($event: Event): void;

  /**
   * Mark the row of the opened file as active.
   *
   * @param file - The opened file.
   */
  onFileOpen(file: null | TFile): void;

  /**
   * Remove the row of the old path of a renamed file.
   *
   * @param file - The renamed file.
   * @param oldPath - The path before the rename.
   */
  onRename(file: TAbstractFile, oldPath: string): void;

  /**
   * Filter the rows by path.
   *
   * @param query - The search query.
   */
  onSearchChanged(query: string): void;

  /**
   * Drop the row of a file.
   *
   * @param path - The vault path.
   */
  removeFile(path: string): void;

  /**
   * Hide or show the changes of the current user, without rebuilding the list.
   *
   * @param shouldHide - Whether to hide them.
   */
  setHideMyChanges(shouldHide: boolean): void;

  /** Show the search of the header. */
  showSearch(): void;

  /**
   * Rebuild the list of recent changes from the server file records.
   *
   * @returns A promise that resolves when the list is rebuilt.
   */
  updateRecentChanges(): Promise<void>;
}
