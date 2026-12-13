import type { App } from 'obsidian';

import type { NativeResults } from './NativeResults.d.ts';
import type { NativeSearchButton } from './NativeSearchButton.d.ts';
import type { NativeSearchFind } from './NativeSearchFind.d.ts';

/**
 * A search field that the native mobile interface can show instead of the page.
 *
 * @public
 * @unofficial
 */
export interface NativeSearch {
  /** The app. */
  app: App;

  /** Whether native input is being applied. */
  applyingNativeInput: boolean;

  /** The buttons next to the field. */
  buttons: NativeSearchButton[];

  /** Whether the field has a close button. */
  closeButton: boolean;

  /** The element that holds the main action. */
  ctaEl: HTMLElement | null;

  /** Whether the native field has the focus. */
  fieldFocused: boolean;

  /** The find-in-page owner of the search, or `null` for a plain search. */
  find: NativeSearchFind | null;

  /** Whether the field is focused when it opens. */
  focusOnOpen: boolean;

  /** The input in the page. */
  inputEl: HTMLInputElement | null;

  /** The modal the field belongs to. */
  modalEl: HTMLElement | null;

  /** The results below the field. */
  results: NativeResults | null;

  /** Stops listening to the page. */
  stopListening: (() => void) | null;

  /**
   * Apply a native event.
   *
   * @param type - The type of the event.
   * @param $event - The event.
   * @returns Whether the focus moved.
   */
  applyEvent(type: string, $event: unknown): boolean;

  /** Blur the native field. */
  blur(): void;

  /** Close the native field. */
  close(): void;

  /**
   * Describe the field for the native interface.
   *
   * @param withValue - Whether to include the value.
   * @param onIconDrawn - Called when an icon has been drawn.
   * @returns The description.
   */
  describe(withValue: boolean, onIconDrawn: () => void): unknown;

  /**
   * Get the element of a button.
   *
   * @param id - The id of the button.
   * @returns The element, or `null`.
   */
  getButtonEl(id: string): HTMLElement | null;

  /**
   * Describe the buttons for the native interface.
   *
   * @param onIconDrawn - Called when an icon has been drawn.
   * @returns The descriptions.
   */
  getButtons(onIconDrawn: () => void): unknown[];

  /**
   * Get the overlays the field belongs to.
   *
   * @returns The overlays.
   */
  getOverlayEls(): HTMLElement[];

  /**
   * Whether the native field has the focus and the search is on top.
   *
   * @returns Whether it has.
   */
  get hasFocus(): boolean;

  /**
   * Check whether something covers the field.
   *
   * @param exceptEl - An overlay to leave out.
   * @returns Whether something does.
   */
  isCovered(exceptEl?: HTMLElement | null): boolean;

  /**
   * Whether the search finds in a page.
   *
   * @returns Whether it does.
   */
  get isFind(): boolean;

  /**
   * Whether the search is on top of the native search field.
   *
   * @returns Whether it is.
   */
  get isShown(): boolean;

  /** Leave the find in page, when the active leaf no longer holds the search. */
  leave(): void;

  /**
   * Listen to the changes in the page.
   *
   * @param field - The native field.
   */
  listen(field: unknown): void;

  /**
   * Open the native field.
   *
   * @param modalEl - The modal.
   * @param inputEl - The input in the page.
   * @param buttons - The buttons next to the field.
   * @returns Whether it was opened.
   */
  open(modalEl: HTMLElement, inputEl: HTMLInputElement, buttons?: NativeSearchButton[]): boolean;

  /** Stop listening to the input and the buttons of the page. */
  stopListeningToPage(): void;

  /**
   * Post the state of the search to the native field, if the search is on top.
   *
   * @param withValue - Whether to post the value of the input too. Defaults to `false`.
   */
  update(withValue?: boolean): void;
}
