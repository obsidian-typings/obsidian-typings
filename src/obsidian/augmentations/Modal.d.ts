import type { getModalConstructor } from '../implementations/constructors/augmentations/getModalConstructor.d.ts';
import type { WindowSelection } from '../internals/WindowSelection.d.ts';

export {};

declare module 'obsidian' {
  /**
   * {@link obsidian#Modal} dialog component.
   */
  interface Modal extends HistoryHandler {
    /**
     * The Obsidian app instance.
     *
     * @official
     */
    app: App;

    /**
     * Background applied to application to dim it
     *
     * @unofficial
     */
    bgEl: HTMLElement;

    /**
     * Opacity percentage of the background
     *
     * @unofficial
     */
    bgOpacity: string;

    /**
     * The outermost element of the modal. Contains the modal (`.modal`) and the modal background element (`.modal-bg`).
     *
     * @official
     */
    containerEl: HTMLElement;

    /**
     * The HTML element that represents the content of the modal.
     *
     * @official
     */
    contentEl: HTMLElement;

    /**
     * Whether the background is being dimmed
     *
     * @unofficial
     */
    dimBackground: boolean;

    /**
     * Whether the modal focuses its first input when opened.
     *
     * @unofficial
     */
    hasInitialInputFocus: boolean;

    /**
     * Header element of the modal dialog.
     *
     * @unofficial
     */
    headerEl: HTMLDivElement;

    /**
     * Whether the current opening animates, set from {@link Modal.canAnimate} on each {@link Modal.open}; it also gates swipe-to-dismiss on the header.
     *
     * @unofficial
     */
    isAnimated: boolean;

    /**
     * Whether the modal is currently open.
     *
     * @unofficial
     */
    isOpen: boolean;

    /**
     * The outermost element of the popup itself.
     *
     * @official
     */
    modalEl: HTMLElement;

    /**
     * The keymap scope that is active while the modal is open.
     *
     * @official
     */
    scope: Scope;

    /**
     * Selection logic handler
     *
     * @unofficial
     */
    selection: null | WindowSelection;

    /**
     * Whether opening the modal should animate.
     *
     * @unofficial
     */
    shouldAnimateOpen: boolean;

    /**
     * Whether to save the text selection when the modal is opened, and restore it when the modal is closed.
     *
     * @official
     * @since 0.9.16
     */
    shouldRestoreSelection: boolean;

    /**
     * The HTML element that represents the title of the modal.
     *
     * @official
     */
    titleEl: HTMLElement;

    /**
     * Reference to the global Window object.
     *
     * @unofficial
     */
    win: null | Window;

    /**
     * Add a hidden copy button to the header.
     *
     * @param callback - Copies the content.
     * @returns The button.
     * @unofficial
     */
    addHeaderCopyButton(callback: () => unknown): HTMLElement;

    /**
     * Performed when animation is complete
     *
     * @returns A promise that resolves when the close animation finishes.
     * To get the constructor instance, use {@link getModalConstructor} from `obsidian-typings/implementations`.
     * @unofficial
     */
    animateClose(): Promise<void>;

    /**
     * Performed when animation is started
     *
     * @returns A promise that resolves when the open animation finishes.
     * @unofficial
     */
    animateOpen(): Promise<void>;

    /**
     * Checks whether this device supports modal animation.
     *
     * @returns Whether modal animation is supported.
     * @unofficial
     */
    canAnimate(): boolean;

    /**
     * Checks whether clicking outside may dismiss the modal.
     *
     * @returns Whether outside clicks may dismiss the modal.
     * @unofficial
     */
    canDismiss(): boolean;

    /**
     * Close the modal.
     *
     * @official
     */
    close(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getModalConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The Obsidian app instance.
     * @returns The modal instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App): this;

    /**
     * The document the modal's root element belongs to.
     *
     * @unofficial
     */
    get doc(): Document;

    /**
     * Gets the modal's root element.
     *
     * @returns The root element.
     * @unofficial
     */
    getRootEl(): HTMLElement;

    /**
     * Closes the modal when a click occurs outside of it, unless the event was already handled.
     *
     * @param evt - The mouse event.
     * @unofficial
     */
    onClickOutside(evt: MouseEvent): void;

    /**
     * Called when the modal is closed.
     *
     * @example
     * ```ts
     * class MyModal extends Modal {
     *     public override onClose(): void {
     *         console.log('MyModal closed');
     *     }
     * }
     * ```
     * @official
     */
    onClose(): void;

    /**
     * The callback set by {@link Modal.setCloseCallback}, called after {@link Modal.onClose}.
     *
     * @returns The result of the callback. It is not used.
     * @unofficial
     */
    onCloseCallback?(): unknown;

    /**
     * On escape key press close modal
     *
     * @unofficial
     */
    onEscapeKey(): void;

    /**
     * Called when the user navigates back in the history.
     *
     * @official
     */
    onHistoryBack(): void;

    /**
     * Called when the modal is opened.
     *
     * @example
     * ```ts
     * class MyModal extends Modal {
     *     public override onOpen(): void {
     *         console.log('MyModal opened');
     *     }
     * }
     * ```
     * @official
     */
    onOpen(): void;

    /**
     * On closing of the modal
     *
     * @unofficial
     */
    onWindowClose(): void;

    /**
     * Show the modal on the active window. On phones, the modal will animate on screen.
     *
     * @official
     */
    open(): void;

    /**
     * Set the background opacity of the dimmed background.
     *
     * @param opacity Opacity percentage.
     * @returns The modal instance.
     * @unofficial
     */
    setBackgroundOpacity(opacity: string): this;

    /**
     * Set the callback to be called when the modal is closed.
     *
     * @param callback - The callback to be called when the modal is closed.
     * @returns The modal instance.
     * @example
     * ```ts
     * modal.setCloseCallback(() => {
     *     console.log('Modal closed');
     * });
     * ```
     * @official
     * @since 1.10.0
     */
    setCloseCallback(callback: () => unknown): this;

    /**
     * Set the content of the modal.
     *
     * @param content - The content of the modal.
     * @returns The modal instance.
     * @example
     * ```ts
     * modal.setContent('foo');
     *
     * const fragment = createFragment();
     * fragment.createEl('strong', { text: 'foo' });
     * modal.setContent(fragment);
     * ```
     * @official
     */
    setContent(content: DocumentFragment | string): this;

    /**
     * Set whether the background should be dimmed.
     *
     * @param dim Whether the background should be dimmed.
     * @returns The modal instance.
     * @unofficial
     */
    setDimBackground(dim: boolean): this;

    /**
     * Set the title of the modal.
     *
     * @param title - The title of the modal.
     * @returns The modal instance.
     * @example
     * ```ts
     * modal.setTitle('foo');
     * ```
     * @official
     */
    setTitle(title: string): this;
  }
}
