import type {
  App,
  Menu
} from 'obsidian';

import type { FileSuggestModal } from '../../FileSuggestModal/FileSuggestModal.d.ts';
import type { FileSuggestModalSuggestion } from '../../FileSuggestModal/FileSuggestModalSuggestion.d.ts';
import type { MenuSearch } from '../../menu-search/MenuSearch.d.ts';
import type { NativePromptAction } from '../../native-chrome/NativePromptAction.d.ts';
import type { QuickSwitcherState } from './QuickSwitcherState.d.ts';
import type { SwitcherPluginInstance } from './SwitcherPluginInstance.d.ts';
import type { SwitcherPluginOptions } from './SwitcherPluginOptions.d.ts';

/**
 * The quick switcher modal.
 *
 * Its suggestions come from {@link FileSuggestModal.getSuggestions}; it offers unresolved link text unless
 * {@link SwitcherPluginOptions.showExistingOnly} is set, non-file bookmarks, and creating a new file.
 *
 * @public
 * @unofficial
 */
export interface QuickSwitcherModal extends FileSuggestModal {
  /** Searches the file menu of the selected suggestion, or `null` when the modal does not offer that. */
  menuSearch: MenuSearch<FileSuggestModalSuggestion | null> | null;

  /**
   * Makes a row draggable as a link to its file. On mobile, only when the modal draws its own rows.
   *
   * @param item - The suggestion.
   * @param el - The element of the row.
   */
  attachRowEvents(item: FileSuggestModalSuggestion | null, el: HTMLElement): void;

  /**
   * Constructor.
   *
   * @param app - The app.
   * @param options - The quick switcher plugin options.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App, options: SwitcherPluginOptions): this;

  /**
   * Gets the path that links are resolved from: the active file, or an empty string when it has none or is not a note.
   *
   * @returns The path.
   */
  getSourcePath(): string;

  /**
   * Gets the menu of a suggestion: the file menu of a file or an alias, the link menu of an unresolved link. Choosing an item closes the modal.
   *
   * @param item - The suggestion.
   * @returns The menu, or `undefined` when the suggestion has none or it is empty.
   */
  getSuggestionMenu(item: FileSuggestModalSuggestion | null | undefined): Menu | undefined;

  /**
   * Get the instance of the quick switcher plugin.
   *
   * @returns The instance, or `null` when the plugin is disabled.
   */
  getSwitcher(): null | SwitcherPluginInstance;

  /**
   * Opens the chosen suggestion: a file or alias suggestion opens its file, an unresolved suggestion opens its link
   * text, a bookmark suggestion opens the bookmark, and `null` opens (creating if needed) the file named after the
   * query.
   *
   * A mod-key event opens it in a new leaf.
   *
   * @param item - The chosen suggestion, or `null` to create a new file.
   * @param evt - The event that chose it.
   */
  onChooseSuggestion(item: FileSuggestModalSuggestion | null, evt: KeyboardEvent | MouseEvent): void;

  /**
   * Runs an action of the native results: `searchFileMenu` searches the file menu of the suggestion.
   *
   * @param action - The action.
   * @param item - The suggestion of the row it is on, or `null`.
   * @returns Whether the action was handled.
   */
  onNativePromptAction(action: NativePromptAction, item: FileSuggestModalSuggestion | null): boolean;

  /**
   * Restore the query, the scroll position and the selected item.
   *
   * @param state - The state.
   */
  restore(state: QuickSwitcherState): void;
}
