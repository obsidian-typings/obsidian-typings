import type { getNoticeConstructor } from '../implementations/constructors/augmentations/getNoticeConstructor.d.ts';
import type { NativeNoticeControls } from '../internals/native-chrome/NativeNoticeControls.d.ts';
import type { NativeNoticeHandle } from '../internals/native-chrome/NativeNoticeHandle.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Notification component. Use to present timely, high-value information.
   *
   * @since 0.9.7
   */
  interface Notice {
    /**
     * Whether an auto-hide is scheduled. When the pointer leaves a notice that has one, it is rescheduled for 1 second.
     *
     * @unofficial
     */
    autoHide: boolean;

    /**
     * The container element for action buttons, created lazily by {@link Notice.addButton}. `null` until then.
     *
     * @unofficial
     */
    buttonContainerEl: HTMLElement | null;

    /**
     * The container HTML element for the notice.
     *
     * @official
     * @since 1.8.7
     */
    containerEl: HTMLElement;

    /**
     * How long the notice is shown, in milliseconds.
     *
     * @unofficial
     */
    duration: number;

    /**
     * Whether {@link Notice.hide} has been called.
     *
     * @unofficial
     */
    hidden: boolean;

    /**
     * Whether the pointer is over the notice. A hovered notice is not auto-hidden.
     *
     * @unofficial
     */
    hovered: boolean;

    /**
     * The HTML element that represents the message of the notice.
     *
     * @official
     * @since 1.8.7
     */
    messageEl: HTMLElement;

    /**
     * The native notice.
     *
     * @unofficial
     */
    nativeHandle: NativeNoticeHandle | null;

    /**
     * The HTML element that represents the notice.
     *
     * @deprecated Use {@link messageEl} instead
     * @official
     * @since 0.9.7
     */
    noticeEl: HTMLElement;

    /**
     * The auto-hide timer handle, or `-1` when no auto-hide is scheduled.
     *
     * @unofficial
     */
    timerId: number;

    /**
     * The window the notice is shown in.
     *
     * @unofficial
     */
    win: Window;

    /**
     * Adds an action button to the notice.
     *
     * @param buttonText - The button label.
     * @param callback - Called when the button is clicked; the notice is hidden first.
     * @returns The notice instance, for chaining.
     * @unofficial
     */
    addButton(buttonText: string, callback: (evt: MouseEvent) => void): this;

    /**
     * Animate the notice into view.
     *
     * @unofficial
     */
    animateIn(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getNoticeConstructor} from `obsidian-typings/implementations`.
     *
     * @param message - The message to be displayed, can either be a simple string or a {@link DocumentFragment}.
     * @param duration - Time in milliseconds to show the notice for. If this is `0`, the
     * {@link obsidian#Notice} will stay visible until the user manually dismisses it.
     * @returns The notice instance.
     * @example
     * ```ts
     * new Notice('foo');
     *
     * const fragment = createFragment();
     * fragment.createEl('strong', { text: 'bar' });
     * new Notice(fragment);
     *
     * new Notice('baz', 1000); // will be visible for 1 second
     * new Notice('qux', 0); // will stay visible until the user manually dismisses it
     * ```
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(message: DocumentFragment | string, duration?: number): this;

    /**
     * Hide the notice.
     *
     * @official
     * @since 0.9.7
     */
    hide(): void;

    /**
     * Check whether the notice is hidden, either by {@link Notice.hide} or because its window was closed.
     *
     * @returns Whether the notice is hidden.
     * @unofficial
     */
    isHidden(): boolean;

    /**
     * Hide the notice when its window is closed.
     *
     * @unofficial
     */
    onPageHide(): void;

    /**
     * Schedules the notice to auto-hide after the given duration, clearing any existing timer.
     *
     * @param timeoutMilliseconds - The delay before hiding, in milliseconds. `0` disables auto-hide.
     * @returns The notice instance, for chaining.
     * @unofficial
     */
    setAutoHide(timeoutMilliseconds: number): this;

    /**
     * Change the message of this notice.
     *
     * @param message - The message to be displayed, can either be a simple string or a {@link DocumentFragment}.
     * @returns The notice instance.
     * @example
     * ```ts
     * notice.setMessage('foo');
     *
     * const fragment = createFragment();
     * fragment.createEl('strong', { text: 'bar' });
     * notice.setMessage(fragment);
     * ```
     * @official
     * @since 0.9.7
     */
    setMessage(message: DocumentFragment | string): this;

    /**
     * Show the notice in the page instead of natively.
     *
     * @unofficial
     */
    showInPage(): void;

    /**
     * Start the timer that hides the notice.
     *
     * @unofficial
     */
    startTimer(): void;

    /**
     * Stop the timer that hides the notice.
     *
     * @unofficial
     */
    stopTimer(): void;

    /**
     * Hide the notice unless the pointer is over it. Called when the auto-hide timer fires.
     *
     * @unofficial
     */
    tryHide(): void;
  }

  namespace Notice {
    /**
     * Shows a notice natively, or returns `null` when it cannot be shown natively.
     *
     * @unofficial
     */
    let nativePresenter: ((notice: Notice, controls: NativeNoticeControls) => NativeNoticeHandle | null) | null;

    /**
     * Called when the order of the notices changes on mobile.
     *
     * @unofficial
     */
    let onPileChange: ((notices: Notice[]) => void) | null;

    /**
     * Put the notices in order on mobile. Only the first one runs its timer.
     *
     * @unofficial
     */
    function updatePile(): void;
  }
}
