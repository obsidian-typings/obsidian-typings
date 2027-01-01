import type {
  Command,
  Hotkey,
  Scope,
  SearchComponent,
  SettingGroup,
  SettingTab
} from 'obsidian';

import type { UniqueArrayMultimap } from '../collections/UniqueArrayMultimap.d.ts';
import type { NativeSearch } from '../native-chrome/NativeSearch.d.ts';
import type { HotkeysStatusFilter } from './HotkeysStatusFilter.d.ts';

/**
 * Setting tab for viewing and editing keyboard hotkeys.
 *
 * @public
 * @unofficial
 */
export interface HotkeysSettingTab extends SettingTab {
  /** The hotkey the list is filtered by, or `null` for none. */
  activeHotkeyFilter: Hotkey | null;

  /** The status the list is filtered by. */
  activeStatusFilter: HotkeysStatusFilter;

  /** The element of the active status filter. Not set until the tab is shown. */
  activeStatusFilterEl?: HTMLDivElement;

  /** The command that waits for a new hotkey, or `null` for none. */
  commandBeingCustomized: Command | null;

  /**
   * Display names of the commands whose hotkey is also assigned to another command, rebuilt by {@link HotkeysSettingTab.recomputeConflicts}.
   */
  conflicts: Set<string>;

  /** The button that opens the menu of the status filters. Not set until the tab is shown. */
  filterButtonEl?: HTMLDivElement;

  /** The elements of the status filters. Not set until the tab is shown. */
  filterEls?: Record<HotkeysStatusFilter, HTMLDivElement>;

  /** The element shown while the filter waits for a hotkey. Not set until the tab is shown. */
  filterHotkeyActiveEl?: HTMLSpanElement;

  /** The scope that takes the hotkey to filter by. */
  filterHotkeyScope: Scope;

  /** The button that filters the list by a hotkey. Not set until the tab is shown. */
  hotkeyFilterButtonEl?: HTMLDivElement;

  /** The button in the search field that filters the list by a hotkey. Not set until the tab is shown. */
  hotkeyFilterDecoratorEl?: HTMLElement;

  /** The group that lists the commands. Not set until the tab is shown. */
  hotkeyGroup?: SettingGroup;

  /**
   * Display names of the commands bound to each hotkey, keyed by the printed hotkey (e.g. `Ctrl + P`), rebuilt by {@link HotkeysSettingTab.recomputeConflicts}.
   */
  hotkeyToCommands: UniqueArrayMultimap<string>;

  /** The search field, as the native interface shows it. */
  nativeSearch: NativeSearch;

  /**
   * Search component for filtering hotkeys by name.
   */
  searchComponent: SearchComponent;

  /** The scope that takes the new hotkey of a command. */
  setHotkeyScope: Scope;

  /** Stop waiting for the new hotkey of a command. */
  finishCustomizingHotkey(): void;

  /** Stop waiting for the hotkey to filter by. */
  finishFilteringByHotkey(): void;

  /** Find the conflicts again and render the list. */
  onHotkeysChanged(): void;

  /**
   * Rebuild {@link HotkeysSettingTab.hotkeyToCommands} and {@link HotkeysSettingTab.conflicts} from the current hotkeys, and update the conflicts filter.
   */
  recomputeConflicts(): void;

  /** Render the button in the search field that filters the list by a hotkey. */
  renderHotkeyFilterDecorator(): void;

  /** Render the list of the commands that match the search and the filters. */
  renderHotkeyList(): void;

  /**
   * Filter the list by a hotkey.
   *
   * @param hotkey - The hotkey, or `null` to show every command.
   */
  setActiveHotkeyFilter(hotkey: Hotkey | null): void;

  /**
   * Filter the list by a status.
   *
   * @param filter - The status.
   */
  setActiveStatusFilter(filter: HotkeysStatusFilter): void;

  /**
   * Search the list, and focus the search field.
   *
   * @param query - The text to search for.
   */
  setQuery(query: string): void;

  /** Show the search field in the native interface. */
  showNativeSearch(): void;

  /**
   * Open the menu of the status filters.
   *
   * @param evt - The mouse event.
   */
  showStatusFilterMenu(evt: MouseEvent): void;

  /** Start waiting for the hotkey to filter by. */
  startFilteringByHotkey(): void;

  /** Mark the active status filter. */
  updateActiveFilterClass(): void;

  /** Mark the button that filters the list by a hotkey while such a filter is active. */
  updateHotkeyFilterButton(): void;
}
