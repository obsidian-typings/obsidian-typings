import type {
  DataAdapter,
  Debouncer,
  WorkspaceLeaf
} from 'obsidian';

import type { WorkspaceLeafHistoryState } from '../workspace-leaf-history/WorkspaceLeafHistoryState.d.ts';
import type { PageHistorySnapshot } from './PageHistorySnapshot.d.ts';
import type { PageTabSnapshot } from './PageTabSnapshot.d.ts';

/**
 * The snapshots of the tabs and of the history of the leaves, used on mobile.
 *
 * @public
 * @unofficial
 */
export interface PageSnapshots {
  /** Whether the tabs are covered, so that no snapshot is taken. */
  covered: boolean;

  /** The store the tab snapshots are saved in, or `null` before they are loaded. */
  files: unknown;

  /** The history snapshots of each leaf, by history state. */
  historySnapshots: WeakMap<WorkspaceLeaf, Map<WorkspaceLeafHistoryState, PageHistorySnapshot>>;

  /** The snapshots taken before a history swipe, kept until the history moves. */
  pending: WeakMap<WorkspaceLeaf, null | PageHistorySnapshot>;

  /** Save the unsaved tab snapshots, debounced. */
  requestSave: Debouncer<[], void>;

  /** The snapshot of each tab. */
  tabSnapshots: Map<WorkspaceLeaf, PageTabSnapshot>;

  /** The tabs whose snapshot is not saved yet. */
  unsaved: Set<WorkspaceLeaf>;

  /**
   * Drop the snapshot taken before a history swipe.
   *
   * @param leaf - The leaf.
   */
  dropHistoryAhead(leaf: WorkspaceLeaf): void;

  /**
   * Drop the snapshot of a tab, and its saved copy.
   *
   * @param leaf - The tab.
   */
  dropTabSnapshot(leaf: WorkspaceLeaf): void;

  /**
   * Get the snapshot of a history state of a leaf.
   *
   * @param leaf - The leaf.
   * @param state - The history state.
   * @returns The snapshot, or `null`.
   */
  getHistorySnapshot(leaf: WorkspaceLeaf, state: null | undefined | WorkspaceLeafHistoryState): null | PageHistorySnapshot;

  /**
   * Get the snapshot of a tab, if it still shows the same view and file.
   *
   * @param leaf - The tab.
   * @returns The snapshot, or `null`.
   */
  getTabSnapshot(leaf: WorkspaceLeaf): null | PageTabSnapshot;

  /**
   * Load the saved tab snapshots of the given tabs.
   *
   * @param appId - The id of the app.
   * @param leaves - The tabs.
   * @returns A promise that resolves once the snapshots are loaded.
   */
  loadSaved(appId: string, leaves: WorkspaceLeaf[]): Promise<void>;

  /**
   * Mark the snapshot of a tab as unsaved, and request a save.
   *
   * @param leaf - The tab.
   */
  markUnsaved(leaf: WorkspaceLeaf): void;

  /** Drop the snapshots of the tabs that are closed. */
  pruneClosed(): void;

  /**
   * Drop the history snapshots of a leaf that are too far back or ahead in its history.
   *
   * @param leaf - The leaf.
   */
  pruneHistory(leaf: WorkspaceLeaf): void;

  /**
   * Update the tab snapshots after a file is renamed.
   *
   * @param adapter - The adapter of the vault.
   * @param oldPath - The old path of the file.
   * @param newPath - The new path of the file.
   */
  renameFile(adapter: DataAdapter, oldPath: string, newPath: string): void;

  /**
   * Save the unsaved tab snapshots.
   *
   * @returns A promise that resolves once they are saved.
   */
  save(): Promise<void>;

  /**
   * Set whether the tabs are covered.
   *
   * @param covered - Whether they are.
   */
  setCovered(covered: boolean): void;

  /**
   * Keep the snapshot of a leaf for the history state it leaves.
   *
   * @param leaf - The leaf.
   * @param state - The history state the leaf leaves.
   */
  snapshotHistory(leaf: WorkspaceLeaf, state: WorkspaceLeafHistoryState): void;

  /**
   * Take a snapshot of a leaf before a history swipe.
   *
   * @param leaf - The leaf.
   * @returns The snapshot, or `null`.
   */
  snapshotHistoryAhead(leaf: WorkspaceLeaf): null | PageHistorySnapshot;

  /**
   * Take the snapshot of a tab.
   *
   * @param leaf - The tab.
   * @param withPictures - Whether to take pictures of the embeds.
   * @param beforePicture - Awaited before a picture is taken.
   * @returns A promise that resolves once the pictures are taken, or `null` if no snapshot was taken.
   */
  snapshotTab(leaf: WorkspaceLeaf, withPictures: boolean, beforePicture?: () => Promise<void>): null | Promise<void>;

  /**
   * Take a history snapshot of a leaf.
   *
   * @param leaf - The leaf.
   * @returns The snapshot, or `null` if the view is not shown.
   */
  take(leaf: WorkspaceLeaf): null | PageHistorySnapshot;
}
