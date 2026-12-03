/**
 * The input of a date property: an editable field on desktop, a native input on mobile.
 *
 * @public
 * @unofficial
 */
export interface DatePropertyInput {
  /** The element of the input. */
  containerEl: HTMLElement;

  /** Focus the input. */
  focus(): void;

  /**
   * Get the date.
   *
   * @returns The date.
   */
  getDate(): moment.Moment;

  /**
   * Get the value.
   *
   * @returns The value, empty when there is none.
   */
  getValue(): string;

  /**
   * Check whether the value is a valid date.
   *
   * @returns Whether it is.
   */
  isValid(): boolean;

  /**
   * Set the callback for losing the focus.
   *
   * @param callback - The callback.
   * @returns The input.
   */
  onBlur(callback: () => unknown): this;

  /**
   * Set the callback for changes.
   *
   * @param callback - The callback.
   * @returns The input.
   */
  onChange(callback: () => unknown): this;

  /**
   * Set the value.
   *
   * @param value - The value.
   * @returns The input.
   */
  setValue(value: string): this;
}
