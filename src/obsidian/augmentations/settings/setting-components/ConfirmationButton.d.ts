import type { getConfirmationButtonConstructor } from '../../../implementations/constructors/augmentations/settings/setting-components/getConfirmationButtonConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A button inside a {@link ConfirmationModal}'s button row. Clicking the button
   * closes the modal after the click handler resolves; return a truthy value from
   * the handler to keep the modal open (for example, to surface a validation error).
   *
   * @since 1.13.0
   */
  interface ConfirmationButton extends ButtonComponent {
    /**
     * Whether the button gets the focus when the dialog opens.
     *
     * @unofficial
     */
    isInitialFocus: boolean;

    /**
     * The click handler that is running.
     *
     * @unofficial
     */
    pending: null | Promise<void>;

    /**
     * Creates a new instance of {@link ConfirmationButton}.
     *
     * To get the constructor instance, use {@link getConfirmationButtonConstructor} from `obsidian-typings/implementations`.
     *
     * @param containerEl - The container element the button is appended to.
     * @param handleClose - Callback invoked after a click to close the host modal.
     * @returns The new instance.
     * @unofficial
     * @since 1.13.0
     * @deprecated - Added only for typing purposes.
     */
    constructor3__?(containerEl: HTMLElement, handleClose: () => void): this;

    /**
     * Sets the click event callback for the confirmation button. The modal
     * is auto-closed after the click unless the handler returns a truthy
     * value (or a promise that resolves to one).
     *
     * @param handler - The callback to invoke when the button is clicked.
     * @returns The confirmation button.
     * @official
     * @since 1.13.0
     */
    onClick(handler: (evt: MouseEvent) => Promise<unknown> | unknown): this;

    /**
     * Click the button and wait for its handler.
     *
     * @returns A promise that resolves when the handler has finished.
     * @unofficial
     */
    press(): Promise<void>;

    /**
     * Style the button as the dismissal action.
     *
     * @returns The confirmation button.
     * @official
     * @since 1.13.0
     */
    setCancel(): this;

    /**
     * Makes the button submit the given form and prevents its click from closing the modal.
     *
     * @param formEl - The form to submit, identified by its id.
     * @returns The confirmation button.
     * @unofficial
     */
    setForm(formEl: HTMLFormElement): this;

    /**
     * Mark this button as the focus target when the modal opens. If multiple
     * buttons in the same modal have this set, the last-marked one wins.
     *
     * @returns The confirmation button.
     * @official
     * @since 1.13.0
     */
    setInitialFocus(): this;

    /**
     * Place the button separately from the main button group (for example, for a
     * tertiary action that shouldn't sit next to the primary/cancel pair).
     *
     * @returns The confirmation button.
     * @official
     * @since 1.13.0
     */
    setSecondary(): this;
  }

  namespace ConfirmationButton {
    /**
     * Creates a confirmation button.
     *
     * @param containerEl - The element to put the button in.
     * @param handleClose - Called after a click to close the host modal.
     * @returns The button.
     *
     * @unofficial
     */
    function create(containerEl: HTMLElement, handleClose: () => void): ConfirmationButton;
  }
}
