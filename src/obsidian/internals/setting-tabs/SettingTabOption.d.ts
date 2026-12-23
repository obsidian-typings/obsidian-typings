/**
 * A choice of a setting with a list of choices.
 *
 * @typeParam Value - The type of the value.
 * @public
 * @unofficial
 */
export interface SettingTabOption<Value extends string> {
  /** The text of the choice. */
  description: string;

  /** The value that is stored. */
  value: Value;
}
