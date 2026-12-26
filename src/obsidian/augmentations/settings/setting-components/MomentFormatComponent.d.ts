import type { getMomentFormatComponentConstructor } from '../../../implementations/constructors/augmentations/settings/setting-components/getMomentFormatComponentConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A component that allows you to format dates using `Moment.js`.
   *
   * @since 0.9.7
   */
  interface MomentFormatComponent extends TextComponent {
    /**
     * The format set by {@link MomentFormatComponent.setDefaultFormat}, which the sample uses while the input is empty.
     *
     * @unofficial
     */
    defaultFormat?: string;

    /**
     * The element that shows a sample of the current date in the selected format.
     *
     * @official
     * @since 0.9.7
     */
    sampleEl: HTMLElement;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMomentFormatComponentConstructor} from `obsidian-typings/implementations`.
     *
     * @param containerEl - The container element.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor5__?(containerEl: HTMLElement): this;

    /**
     * Called when the value of the component changes.
     *
     * @official
     * @since 0.9.7
     */
    onChanged(): void;

    /**
     * Sets the default format when input is cleared. Also used for placeholder.
     *
     * @param defaultFormat - The default format.
     * @returns The component instance.
     * @example
     * ```ts
     * momentFormatComponent.setDefaultFormat('YYYY-MM-DD');
     * ```
     * @official
     * @since 0.9.7
     */
    setDefaultFormat(defaultFormat: string): this;

    /**
     * Sets the element that shows a sample of the current date in the selected format.
     *
     * @param sampleEl - The sample HTML element.
     * @returns The component instance.
     * @example
     * ```ts
     * momentFormatComponent.setSampleEl(createEl('strong'));
     * ```
     * @official
     * @since 0.9.7
     */
    setSampleEl(sampleEl: HTMLElement): this;

    /**
     * Sets the format string and updates the sample.
     *
     * @param value - The `Moment.js` format string.
     * @returns The component instance.
     * @example
     * ```ts
     * momentFormatComponent.setValue('2025-01-01');
     * ```
     * @official
     * @since 0.9.7
     */
    setValue(value: string): this;

    /**
     * Updates the sample element with the current date in the selected format.
     *
     * @official
     * @since 0.9.7
     */
    updateSample(): void;
  }
}
