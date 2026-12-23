import type {
  PopoverSuggest,
  SearchComponent
} from 'obsidian';

import type { NativeSearch } from '../native-chrome/NativeSearch.d.ts';
import type { NativeSheetHandle } from '../native-chrome/NativeSheetHandle.d.ts';
import type { NativeSheetHeader } from '../native-chrome/NativeSheetHeader.d.ts';
import type { SheetPresenter } from '../SheetPresenter.d.ts';
import type { PropertyPropertyWidgetComponentComboBoxCloseReason } from './PropertyPropertyWidgetComponentComboBoxCloseReason.d.ts';
import type { PropertyPropertyWidgetComponentComboBoxItem } from './PropertyPropertyWidgetComponentComboBoxItem.d.ts';
import type { PropertyPropertyWidgetComponentComboBoxSuggestion } from './PropertyPropertyWidgetComponentComboBoxSuggestion.d.ts';

/**
 * Combobox component for {@link PropertyPropertyWidgetComponent}.
 *
 * @public
 * @unofficial
 */
export interface PropertyPropertyWidgetComponentComboBox extends PopoverSuggest<PropertyPropertyWidgetComponentComboBoxItem> {
  /**
   * The items of the combobox.
   */
  _items: PropertyPropertyWidgetComponentComboBoxItem[];

  /**
   * The button element of the combobox.
   */
  buttonEl: HTMLDivElement;

  /**
   * Whether the combobox is clearable.
   */
  clearable: boolean;

  /**
   * The element the combobox was created in.
   */
  containerEl: HTMLElement;

  /**
   * Whether the combobox is disabled.
   */
  disabled: boolean;

  /**
   * The icon element of the combobox.
   */
  iconEl: HTMLDivElement;

  /**
   * The label element of the combobox.
   */
  labelEl: HTMLDivElement;

  /**
   * The header of the native sheet, or `null` before the combobox first opens in one.
   */
  nativeHeader: NativeSheetHeader | null;

  /**
   * The native search field used while the combobox shows in a native sheet.
   */
  nativeSearch: NativeSearch;

  /**
   * The native sheet the combobox shows in, or `null` when it shows in none.
   */
  nativeSheet: NativeSheetHandle | null;

  /**
   * What shows the combobox, as a popover or as a sheet.
   */
  presenter: SheetPresenter;

  /**
   * The search component of the combobox.
   */
  searchComponent: SearchComponent;

  /**
   * The selected item.
   */
  selected: null | PropertyPropertyWidgetComponentComboBoxItem;

  /**
   * Keeps the selected row in view until the user scrolls the list.
   */
  selectedRowObserver: null | ResizeObserver;

  /**
   * The title of the native sheet.
   */
  title: string;

  /**
   * Attach the DOM of the combobox.
   */
  attachDom(): void;

  /**
   * Close the combobox.
   *
   * @param reason - Why it closes. Defaults to `dismiss`.
   */
  close(reason?: PropertyPropertyWidgetComponentComboBoxCloseReason): void;

  /**
   * The callback registered with {@link PropertyPropertyWidgetComponentComboBox.onClose}.
   *
   * @param reason - Why the combobox closed.
   */
  closeCb?(reason: PropertyPropertyWidgetComponentComboBoxCloseReason): void;

  /**
   * Close the combobox and focus its button.
   *
   * @param reason - Why it closes. Defaults to `dismiss`.
   */
  closeToButton(reason?: PropertyPropertyWidgetComponentComboBoxCloseReason): void;

  /**
   * Create the header of the native sheet.
   *
   * @returns The header.
   */
  createNativeHeader(): NativeSheetHeader;

  /**
   * Detach the DOM of the combobox.
   */
  detachDom(): void;

  /**
   * Focus the combobox.
   */
  focus(): void;

  /**
   * Get the items of the combobox.
   *
   * @returns The combobox items.
   */
  getItems(): PropertyPropertyWidgetComponentComboBoxItem[];

  /**
   * Get the items that match a query, best match first. At most 100 are returned, the selected one among them.
   *
   * @param query - The search query string.
   * @returns The matching items.
   */
  getSuggestions(query: string): PropertyPropertyWidgetComponentComboBoxSuggestion[];

  /**
   * Register the callback that runs when the combobox closes. It replaces the previous one.
   *
   * @param callback - The callback to register.
   * @returns The combobox.
   */
  onClose(callback: (reason: PropertyPropertyWidgetComponentComboBoxCloseReason) => void): this;

  /**
   * Close the combobox when its sheet or popover is dismissed.
   */
  onDismiss(): void;

  /**
   * Handle the input change event of the combobox.
   *
   * @param query - the query to handle.
   */
  onInputChange(query: string): void;

  /**
   * Register the callback that runs when an item is selected, or `null` when the value is cleared. It replaces the previous one.
   *
   * @param callback - The callback to register.
   * @returns The combobox.
   */
  onSelect(callback: (item: null | PropertyPropertyWidgetComponentComboBoxItem) => void): this;

  /**
   * Open the list of items at a position.
   *
   * @param rect - The rectangle to open it at.
   */
  openAt(rect: DOMRect): void;

  /**
   * Render the label of the combobox.
   *
   * @param item - The selected item.
   */
  renderLabel(item: null | PropertyPropertyWidgetComponentComboBoxItem): void;

  /**
   * The callback registered with {@link PropertyPropertyWidgetComponentComboBox.onSelect}.
   *
   * @param item - The selected item, or `null` when the value is cleared.
   */
  selectCb?(item: null | PropertyPropertyWidgetComponentComboBoxItem): void;

  /**
   * Highlight the row of the selected item and scroll it into view.
   */
  selectCheckedRow(): void;

  /**
   * Set the clearable state of the combobox.
   *
   * @param clearable - whether the combobox should be clearable.
   * @returns the combobox.
   */
  setClearable(clearable: boolean): this;

  /**
   * Mark the container element as focused or not. Several comboboxes can share one container.
   *
   * @param isFocused - Whether this combobox is focused.
   */
  setContainerFocused(isFocused: boolean): void;

  /**
   * Enable or disable the combobox.
   *
   * @param disabled - Whether the combobox should be disabled.
   * @returns The combobox.
   */
  setDisabled(disabled: boolean): this;

  /**
   * Set the items of the combobox.
   *
   * @param items - the items to set.
   * @returns the combobox.
   */
  setItems(items: PropertyPropertyWidgetComponentComboBoxItem[]): this;

  /**
   * Set the placeholder of the combobox.
   *
   * @param placeholder - the placeholder to set.
   * @returns the combobox.
   */
  setPlaceholder(placeholder: string): this;

  /**
   * Set the title of the native sheet.
   *
   * @param title - The title.
   * @returns The combobox.
   */
  setTitle(title: string): this;

  /**
   * Set the value of the combobox.
   *
   * @param item - The item to select, or `null` to clear the value.
   * @returns The combobox.
   */
  setValue(item: null | PropertyPropertyWidgetComponentComboBoxItem): this;

  /**
   * Set the value of the combobox by its id.
   *
   * @param id - the id of the value to set.
   * @returns the combobox.
   */
  setValueById(id: string): this;

  /**
   * Run a callback on the combobox, for chaining.
   *
   * @param callback - The callback to run.
   * @returns The combobox.
   */
  then(callback: (comboBox: this) => unknown): this;

  /**
   * Open the combobox, or close it if it is open.
   */
  toggle(): void;

  /**
   * Update the icon from the selected item.
   */
  updateIcon(): void;
}
