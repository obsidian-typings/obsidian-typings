import type { getSecretComponentConstructor } from '../../../implementations/constructors/augmentations/settings/setting-components/getSecretComponentConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Component for a secret input.
   *
   * @since 1.11.1
   */
  interface SecretComponent extends BaseComponent {
    /**
     * Reference to the app instance.
     *
     * @unofficial
     */
    app: App;

    /**
     * The button that links or changes the secret.
     *
     * @unofficial
     */
    buttonEl: HTMLButtonElement;

    /**
     * The id of the linked secret. Empty before the first {@link SecretComponent.setValue}, and `null` once the secret is unlinked.
     *
     * @unofficial
     */
    settingKey: null | string;

    /**
     * The element showing the linked secret.
     *
     * @unofficial
     */
    valueEl: HTMLDivElement;

    /**
     * The warning shown when secrets cannot be encrypted.
     *
     * @unofficial
     */
    warningEl: HTMLDivElement;

    /**
     * The callback set by {@link SecretComponent.onChange}.
     *
     * @param value - The id of the linked secret, or `null`.
     * @returns The result of the callback. It is not used.
     * @unofficial
     */
    changeCallback?(value: null | string): unknown;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getSecretComponentConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - the application instance.
     * @param containerEl - the container element.
     * @returns the secret component instance.
     * @official
     * @since 1.11.1
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App, containerEl: HTMLElement): this;

    /**
     * Sets the callback function to be called when the value of the secret component changes.
     *
     * @param cb - the callback function.
     * @returns the secret component instance.
     * @public
     * @since 1.11.4
     * @official
     */
    onChange(cb: (value: null | string) => unknown): this;

    /**
     * Sets the value of the secret component.
     *
     * @param value - the value to set.
     * @returns the secret component instance.
     * @public
     * @since 1.11.4
     * @official
     */
    setValue(value: string): this;
  }
}
