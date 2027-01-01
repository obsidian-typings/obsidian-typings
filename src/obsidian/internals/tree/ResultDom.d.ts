import type {
  App,
  Debouncer,
  TFile
} from 'obsidian';

import type { SearchRelevance } from '../search-query/SearchRelevance.d.ts';
import type { InfinityScroll } from './InfinityScroll.d.ts';
import type { ResultDomItem } from './ResultDomItem.d.ts';
import type { ResultDomMatches } from './ResultDomMatches.d.ts';
import type { TreeNodeLayout } from './TreeNodeLayout.d.ts';
import type { TreeNodeVChildren } from './TreeNodeVChildren.d.ts';

/**
 * Container for search result DOM elements, managing the display of file search results.
 *
 * @public
 * @unofficial
 */
export interface ResultDom {
  /**
   * Reference to the {@link obsidian#App} instance.
   */
  app: App;

  /**
   * Debounced callback triggered when results change.
   */
  changed: Debouncer<[], unknown>;

  /**
   * Debounced {@link ResultDom.onChange} that {@link ResultDom.changed} calls while a search is in progress,
   * so a running search re-sorts its results at most every 100 ms.
   */
  changedDuringSearch: Debouncer<[], unknown>;

  /**
   * Container element for child result items.
   */
  childrenEl: HTMLDivElement;

  /**
   * Whether all result items are collapsed.
   */
  collapseAll: boolean;

  /**
   * Root element of the result DOM.
   */
  el: HTMLDivElement;

  /**
   * Element displayed when there are no search results.
   */
  emptyStateEl: HTMLDivElement;

  /**
   * Whether extra surrounding context is shown around matches.
   */
  extraContext: boolean;

  /**
   * Currently focused result item, or `null` if none.
   */
  focusedItem: null;

  /**
   * Virtual scrolling component for rendering visible results.
   */
  infinityScroll: InfinityScroll;

  /**
   * Layout information used by virtual scrolling.
   */
  info: TreeNodeLayout;

  /**
   * Spacer element used to maintain correct scroll height.
   */
  pusherEl: HTMLDivElement;

  /**
   * The current search's relevance scorer, or `null` when there is no search.
   * It orders the results only under the `byRelevance` sort order.
   */
  relevance: null | SearchRelevance;

  /**
   * Lookup map from file to its corresponding result DOM item.
   */
  resultDomLookup: Map<TFile, ResultDomItem>;

  /**
   * Whether the empty state placeholder is currently displayed.
   */
  showingEmptyState: boolean;

  /**
   * Current sort order for search results.
   */
  sortOrder: string;

  /**
   * Virtual children manager for result items.
   */
  vChildren: TreeNodeVChildren<ResultDomItem, ResultDom>;

  /**
   * Whether a search operation is currently in progress.
   */
  working: boolean;

  /**
   * Add a search result for a file to the result DOM.
   *
   * @param file - The file to add a result for.
   * @param result - The search result data.
   * @param content - The text content of the file.
   * @param shouldShowTitle - Whether to show the file title.
   * @returns The created result DOM item.
   */
  addResult(file: TFile, result: ResultDomMatches, content: string, shouldShowTitle?: boolean): ResultDomItem;

  /**
   * Change which result item has focus.
   *
   * @returns The result of changing the focused item.
   */
  changeFocusedItem(arg1: unknown): unknown;

  /**
   * Clear all search results from the DOM.
   *
   * @returns The result of clearing.
   */
  emptyResults(): unknown;

  /**
   * Get the list of files with search results.
   *
   * @returns The list of files with results.
   */
  getFiles(): unknown;

  /**
   * Get the total number of matches across all results.
   *
   * @returns The total match count.
   */
  getMatchCount(): number;

  /**
   * Get the order in which the search queue should visit files under the `byRelevance` sort order:
   * files whose name matches a query term first, then the most recently modified.
   *
   * @returns The comparator, or `null` when the results are not sorted by relevance.
   */
  getQueueSortFunction(): ((a: TFile, b: TFile) => number) | null;

  /**
   * Get the relevance scorer that orders the results.
   *
   * @returns The scorer in {@link ResultDom.relevance} under the `byRelevance` sort order, `null` otherwise.
   */
  getRelevance(): null | SearchRelevance;

  /**
   * Get the result DOM item for a specific file.
   *
   * @returns The result DOM item.
   */
  getResult(arg1: unknown): unknown;

  /**
   * Callback invoked when the result set changes.
   *
   * @returns The result of the change handler.
   */
  onChange(): unknown;

  /**
   * Handle resize events and recalculate layout.
   *
   * @returns The result of the resize handler.
   */
  onResize(): unknown;

  /**
   * Remove a search result from the DOM.
   *
   * @returns The result of the removal.
   */
  removeResult(arg1: unknown): unknown;

  /**
   * Set whether all result items should be collapsed.
   *
   * @returns The result of setting collapse state.
   */
  setCollapseAll(arg1: unknown): unknown;

  /**
   * Set whether extra context is shown around matches.
   *
   * @returns The result of setting extra context.
   */
  setExtraContext(arg1: unknown): unknown;

  /**
   * Set the focused result item.
   *
   * @returns The result of setting the focused item.
   */
  setFocusedItem(arg1: unknown): unknown;

  /**
   * Show a loading indicator while search is in progress.
   *
   * @returns The result of starting the loader.
   */
  startLoader(): unknown;

  /**
   * Hide the loading indicator when search completes.
   *
   * @returns The result of stopping the loader.
   */
  stopLoader(): unknown;

  /**
   * Toggle the collapsed state of a result item.
   *
   * @returns The result of toggling the collapse state.
   */
  toggle(arg1: unknown, arg2: unknown): Promise<unknown>;
}
