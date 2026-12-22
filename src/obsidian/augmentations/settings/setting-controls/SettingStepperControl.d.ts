export {};

declare module 'obsidian' {
  /**
   * A stepper control bound to a numeric value.
   *
   * Obsidian supports it at runtime, but the `obsidian` package does not declare it.
   */
  interface SettingStepperControl<K extends string = string> extends SettingControlBase<number, K> {
    /**
     * Maximum permitted value.
     *
     * @unofficial
     */
    max: number;

    /**
     * Minimum permitted value.
     *
     * @unofficial
     */
    min: number;

    /**
     * Step between adjacent values.
     *
     * @unofficial
     */
    step: number;

    /**
     * Discriminant identifying this control as a stepper.
     *
     * @unofficial
     */
    type: 'stepper';

    /**
     * Formats the value shown next to the buttons.
     *
     * @param value - The value to format.
     * @returns The text to show.
     * @unofficial
     */
    displayFormat?(value: number): string;
  }
}
