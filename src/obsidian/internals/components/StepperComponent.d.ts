import type { ValueComponent } from 'obsidian';

/**
 * A number with a button on each side that decreases or increases it by a step.
 *
 * Obsidian exports the class as `StepperComponent` at runtime, but the `obsidian` package does not declare it.
 *
 * @public
 * @unofficial
 */
export interface StepperComponent extends ValueComponent<number> {
  /** The function called after the value changes, set by {@link StepperComponent.onChange}. */
  changeCallback: ((value: number) => unknown) | null;

  /** The button that decreases the value. */
  decrementEl: HTMLButtonElement;

  /** The function set by {@link StepperComponent.setDisplayFormat}, or `null`. */
  displayFormat: ((value: number) => string) | null;

  /** The button that increases the value. */
  incrementEl: HTMLButtonElement;

  /** The maximum value. */
  max: number;

  /** The minimum value. */
  min: number;

  /** The step between values. */
  step: number;

  /** The element that holds both buttons. */
  stepperEl: HTMLDivElement;

  /** The value. */
  value: number;

  /** The element that shows the value. */
  valueEl: HTMLSpanElement;

  /**
   * Get the value.
   *
   * @returns The value.
   */
  getValue(): number;

  /**
   * Get the value as it is shown.
   *
   * @returns The text.
   */
  getValuePretty(): string;

  /**
   * Set the function called after the value changes.
   *
   * @param callback - The function.
   * @returns The stepper.
   */
  onChange(callback: (value: number) => unknown): this;

  /**
   * Disable or enable both buttons.
   *
   * @param disabled - Whether to disable them.
   * @returns The stepper.
   */
  setDisabled(disabled: boolean): this;

  /**
   * Set how the value is shown.
   *
   * @param format - The formatter.
   * @returns The stepper.
   */
  setDisplayFormat(format: (value: number) => string): this;

  /**
   * Label the stepper with an element, for assistive technology.
   *
   * @param labelEl - The element. Gets an id when it has none.
   * @returns The stepper.
   */
  setLabelEl(labelEl: HTMLElement): this;

  /**
   * Set the limits, and move the value into them.
   *
   * @param min - The minimum value. Defaults to `0` when not finite.
   * @param max - The maximum value. Defaults to `100` when not finite.
   * @param step - The step. Defaults to `1` when not a positive number.
   * @returns The stepper.
   */
  setLimits(min: number, max: number, step: number): this;

  /**
   * Set the value, moved to the nearest step within the limits.
   *
   * @param value - The value.
   * @returns The stepper.
   */
  setValue(value: number): this;

  /**
   * Move a number to the nearest step within the limits.
   *
   * @param value - The number.
   * @returns The nearest valid value.
   */
  snap(value: number): number;

  /** Show the value, and mark the buttons that have nowhere to go. */
  updateDisplay(): void;
}
