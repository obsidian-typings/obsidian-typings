import type { getConfirmationModalConstructor } from '../implementations/constructors/augmentations/getConfirmationModalConstructor.d.ts';
import type { NativeAlertHandle } from '../internals/native-chrome/NativeAlertHandle.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A modal that asks the user to confirm an action. Use {@link ConfirmationModal.addButton}
   * to add each option to the button row, and {@link ConfirmationModal.addCancelButton} for
   * the dismissal button. Buttons auto-close the modal on click unless the handler returns truthy.
   *
   * @since 1.13.0
   */
  interface ConfirmationModal extends Modal {
    /**
     * Whether the modal may be shown as a native alert.
     *
     * @unofficial
     */
    allowsNativeAlert: boolean;

    /**
     * Container for the modal's button row.
     *
     * @official
     * @since 1.13.0
     */
    buttonContainerEl: HTMLElement;

    /**
     * The buttons in the modal's button row.
     *
     * @unofficial
     */
    buttons: ConfirmationButton[];

    /**
     * Whether {@link ConfirmationModal.addDoneButton} was called.
     *
     * @unofficial
     */
    hasDoneButton: boolean;

    /**
     * The copy button in the header, which a phone shows instead of the one in the button row.
     *
     * @unofficial
     */
    headerCopyEl: HTMLElement | null;

    /**
     * Whether the modal is shown as a native alert.
     *
     * @unofficial
     */
    isNativeAlert: boolean;

    /**
     * The native alert.
     *
     * @unofficial
     */
    nativeAlert: NativeAlertHandle | null;

    /**
     * The error the native alert shows.
     *
     * @unofficial
     */
    nativeError: null | string;

    /**
     * The inputs the native alert shows as its fields.
     *
     * @unofficial
     */
    nativeInputEls: HTMLInputElement[];

    /**
     * Add a button to the modal's button row.
     *
     * @param cb - The callback that configures the button.
     * @returns The confirmation modal.
     * @official
     * @since 1.13.0
     */
    addButton(cb: (btn: ConfirmationButton) => unknown): this;

    /**
     * Add a cancel button to the modal's button row.
     *
     * @param text - Optional label for the cancel button.
     * @returns The confirmation modal.
     * @official
     * @since 1.13.0
     */
    addCancelButton(text?: string): this;

    /**
     * Add a checkbox below the message.
     *
     * @param label - The checkbox label.
     * @param cb - The callback invoked when the checkbox value changes.
     * @returns The confirmation modal.
     * @official
     * @since 1.13.0
     */
    addCheckbox(label: string, cb: (value: boolean) => Promise<unknown> | unknown): this;

    /**
     * Add a CSS class to the modal element.
     *
     * @param cls - The CSS class to add.
     * @returns The confirmation modal.
     * @official
     * @since 1.13.0
     */
    addClass(cls: string): this;

    /**
     * Add a copy button.
     *
     * @param callback - Copies the content.
     * @returns The confirmation modal.
     * @unofficial
     */
    addCopyButton(callback: ($event?: MouseEvent) => unknown): this;

    /**
     * Add a "Done" button, which closes the modal. On a phone the header button closes it instead.
     *
     * @returns The confirmation modal.
     * @unofficial
     */
    addDoneButton(): this;

    /**
     * Creates a new instance of {@link ConfirmationModal}.
     *
     * To get the constructor instance, use {@link getConfirmationModalConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The Obsidian app instance.
     * @returns The new instance.
     * @official
     * @since 1.13.0
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App): this;

    /**
     * Check whether a native alert can show the content.
     *
     * @returns Whether it can.
     * @unofficial
     */
    fitsNativeAlert(): boolean;

    /**
     * Run the action picked in the native alert.
     *
     * @param button - The button, or `undefined` when the alert was dismissed.
     * @param inputEls - The inputs the alert showed as its fields.
     * @param values - The values of the fields, in the order of `inputEls`.
     * @returns A promise that resolves when the action has finished.
     * @unofficial
     */
    pickNativeAction(button: ConfirmationButton | undefined, inputEls: HTMLInputElement[], values: string[]): Promise<void>;

    /**
     * Show an error for the first shown input, in the native alert or under the input.
     *
     * @param error - The error.
     * @param classes - The classes of the error. Defaults to `['mod-error']`.
     * @unofficial
     */
    showInputError(error: string, classes?: string[]): void;

    /**
     * Show the native alert.
     *
     * @param progressText - A progress text. The alert then has no fields, and only its cancel button is enabled.
     * @unofficial
     */
    showNativeAlert(progressText?: string): void;

    /**
     * Show a progress text in the native alert, if it is used and not shown yet.
     *
     * @param text - The text.
     * @unofficial
     */
    showNativeProgress(text: string): void;
  }
}
