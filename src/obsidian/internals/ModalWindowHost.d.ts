import type {
  EventRef,
  Modal
} from 'obsidian';

import type { ModalWindow } from './ModalWindow.d.ts';
import type { ModalWindowSheetOptions } from './ModalWindowSheetOptions.d.ts';

/**
 * Shows a modal in a window or a native sheet of its own.
 *
 * @public
 * @unofficial
 */
export interface ModalWindowHost {
  /** The modal. */
  modal: Modal;

  /** The reference of the `quit` event that closes the modal, or `null`. */
  quitRef: EventRef | null;

  /** The window, or `null` when the modal is shown in the main window. */
  result: ModalWindow | null;

  /** The element that holds the modal: the modal itself in a window of its own, or its container. */
  readonly rootEl: HTMLElement;

  /** The listener that closes the window when the main window unloads, or `null`. */
  unloadHandler: (() => void) | null;

  /** The window, or `null` when there is none or it is closed. */
  readonly win: null | Window;

  /** Remove the `quit` and unload listeners. */
  clearListeners(): void;

  /**
   * Close the window.
   *
   * @param callback - Called after the window is closed.
   */
  close(callback: () => void): void;

  /**
   * Open a window for the modal.
   *
   * @param create - Opens the window. Returns `null` when it cannot.
   * @returns Whether a window was opened.
   */
  open(create: () => ModalWindow | null): boolean;

  /**
   * Open a native sheet for the modal.
   *
   * @param options - The options of the sheet.
   * @returns Whether a sheet was opened.
   */
  openSheet(options: ModalWindowSheetOptions): boolean;
}
