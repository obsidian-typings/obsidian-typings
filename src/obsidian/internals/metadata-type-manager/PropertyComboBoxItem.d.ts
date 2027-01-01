/**
 * Combo box item for {@link PropertyComboBox}.
 *
 * @public
 * @unofficial
 */
export interface PropertyComboBoxItem {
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
