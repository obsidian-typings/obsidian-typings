/**
 * Combo box item for {@link PropertyPropertyWidgetComponentComboBox}.
 *
 * @public
 * @unofficial
 */
export interface PropertyPropertyWidgetComponentComboBoxItem {
  /**
   * The label of the item. Defaults to its value.
   */
  display?: string;

  /**
   * The icon of the item.
   */
  icon?: string;

  /**
   * The value of the item.
   */
  value: string;
}
