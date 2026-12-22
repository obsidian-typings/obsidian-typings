import type { getSliderComponentConstructor } from '../../../implementations/constructors/augmentations/settings/setting-components/getSliderComponentConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A slider component.
   *
   * @since 0.9.7
   */
  interface SliderComponent extends ValueComponent<number> {
    /**
     * The function set by {@link SliderComponent.setDisplayFormat}, or `null`.
     *
     * @unofficial
     */
    displayFormat: ((value: number) => string) | null;

    /**
     * Whether the change callback runs while the slider moves, rather than when it is released.
     *
     * @unofficial
     */
    instant: boolean;

    /**
     * The HTML element that represents the slider.
     *
     * @official
     */
    sliderEl: HTMLInputElement;

    /**
     * The element showing the value.
     *
     * @unofficial
     */
    valueEl: HTMLSpanElement;

    /**
     * The function that's called after changing the value of the component.
     *
     * @remark Using `SliderComponent.onChange(callback)` assigns the callback to this method.
     * @unofficial
     */
    changeCallback?(value: number): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getSliderComponentConstructor} from `obsidian-typings/implementations`.
     *
     * @param containerEl - The container element.
     * @returns The slider component instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor3__?(containerEl: HTMLElement): this;

    /**
     * Get the value of the slider.
     *
     * @returns The value of the slider.
     * @official
     * @since 0.9.7
     */
    getValue(): number;

    /**
     * Get the pretty value of the slider.
     *
     * @returns The pretty value of the slider.
     * @official
     * @since 0.9.7
     */
    getValuePretty(): string;

    /**
     * Set the callback to be called when the slider value changes.
     *
     * @param callback - The callback to be called when the slider value changes.
     * @returns The slider.
     * @example
     * ```ts
     * slider.onChange((value) => {
     *     console.log(value);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    onChange(callback: (value: number) => unknown): this;

    /**
     * Disable the slider.
     *
     * @param disabled - Whether to disable the slider.
     * @returns The slider.
     * @example
     * ```ts
     * slider.setDisabled(true);
     * ```
     * @official
     * @since 1.2.3
     */
    setDisabled(disabled: boolean): this;

    /**
     * Set a custom formatter for the value shown inline next to the slider.
     *
     * @param format - The formatter for the value shown inline next to the slider. Return an empty string to hide the inline value entirely.
     * @returns The slider.
     * @official
     * @since 1.13.0
     */
    setDisplayFormat(format: (value: number) => string): this;

    /**
     * Set the dynamic tooltip of the slider.
     *
     * @returns The slider.
     * @official
     * @since 0.9.7
     * @deprecated The value is now always shown inline next to the slider.
     */
    setDynamicTooltip(): this;

    /**
     * Set whether or not the value should get updated while the slider is dragging.
     *
     * @param instant - Whether or not the value should get updated while the slider is dragging.
     * @returns The slider.
     * @example
     * ```ts
     * slider.setInstant(true);
     * ```
     * @official
     * @since 1.6.6
     */
    setInstant(instant: boolean): this;

    /**
     * Set the limits of the slider.
     *
     * @param min - The minimum value.
     * @param max - The maximum value.
     * @param step - The step value.
     * @returns The slider.
     * @example
     * ```ts
     * slider.setLimits(0, 100, 1);
     * ```
     * @official
     * @since 0.9.7
     */
    setLimits(min: number, max: number, step: 'any' | number): this;

    /**
     * Set the value of the slider.
     *
     * @param value - The value to set.
     * @returns The slider.
     * @example
     * ```ts
     * slider.setValue(50);
     * ```
     * @official
     * @since 0.9.7
     */
    setValue(value: number): this;

    /**
     * Shows the slider's value tooltip.
     *
     * @unofficial
     */
    showTooltip(): void;

    /**
     * Updates the displayed value text of the slider.
     *
     * @unofficial
     */
    updateDisplay(): void;
  }
}
