import type {
  FileView,
  QueryController,
  TextFileView,
  TFile,
  WorkspaceLeaf
} from 'obsidian';

import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { BasesPluginInstance } from './BasesPluginInstance.d.ts';
import type { BasesQuery } from './BasesQuery.d.ts';

/**
 * View for the `Bases` plugin.
 *
 * @public
 * @unofficial
 */
export interface BasesView extends TextFileView {
  /**
   * The controller for the view.
   */
  controller: QueryController;

  /**
   * The last data of the view.
   */
  lastData: string;

  /**
   * Bases plugin.
   */
  plugin: BasesPluginInstance;

  /**
   * The query for the view, or `null` when the file content does not parse.
   */
  query: BasesQuery | null;

  /**
   * Constructor.
   *
   * @param leaf - The workspace leaf.
   * @param basesPluginInstance - The bases plugin instance.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor4__?(leaf: WorkspaceLeaf, basesPluginInstance: BasesPluginInstance): this;

  /**
   * Get view type.
   *
   * @returns The bases view type.
   */
  getViewType(): typeof ViewType.Bases;

  /**
   * Called when the layout of the view changes.
   */
  onLayoutChange(): void;

  /**
   * Called when the view changes.
   */
  onViewChanged(): void;

  /**
   * Receives the sync state.
   *
   * @param fileView - The file view to receive the sync state from.
   */
  receiveSyncState(fileView: FileView): void;

  /**
   * Saves the query.
   *
   * @param query - The query to save.
   */
  saveQuery(query: BasesQuery): void;

  /**
   * Open the search menu.
   *
   * @param replace - Whether to replace. It is not used.
   */
  showSearch(replace?: boolean): void;

  /**
   * Updates the current file.
   *
   * @param file - The file to update.
   */
  updateCurrentFile(file: null | TFile): void;
}
