import type { Notice } from 'obsidian';

import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';
import type { NativeNotice } from './NativeNotice.d.ts';
import type { NativeNoticeContent } from './NativeNoticeContent.d.ts';
import type { NativeNoticeControls } from './NativeNoticeControls.d.ts';
import type { NativeNoticeLayout } from './NativeNoticeLayout.d.ts';

/**
 * The native notices.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeNotices {
  /** The bottom of the native notices as a CSS length, or an empty string. */
  bottom: string;

  /** The elements that hold the notices, one for each window. */
  containerEls: Set<HTMLElement>;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** The order that was last posted, as JSON. */
  lastPile: string;

  /** The id of the next native notice. */
  nextId: number;

  /** The native notices, by id. */
  notices: Map<number, NativeNotice>;

  /** The notices in the order they are shown. */
  pile: Notice[];

  /**
   * Check whether a native notice can be shown.
   *
   * @returns Whether it can.
   */
  canShow(this: void): boolean;

  /**
   * Hide a notice.
   *
   * @param id - The id of the native notice.
   */
  close(id: number): void;

  /**
   * Tell the native side to hide a notice.
   *
   * @param id - The id of the native notice.
   */
  dismiss(id: number): void;

  /**
   * Get where the notices are shown.
   *
   * @returns Where they are shown.
   */
  getLayout(this: void): NativeNoticeLayout;

  /**
   * Get where the notices in the page start.
   *
   * @returns The position as a CSS length, or an empty string when no native notice is shown.
   */
  getPageTop(): string;

  /**
   * Check whether a window has a notice that cannot be shown natively.
   *
   * @param win - The window.
   * @returns Whether it has.
   */
  hasRichNotice(win: Window): boolean;

  /**
   * Show the native notices of a window in its page instead.
   *
   * @param win - The window.
   */
  moveToPage(win: Window): void;

  /**
   * Post a notice to the native side.
   *
   * @param id - The id of the native notice.
   * @param content - What to show.
   * @param isNew - Whether the notice is not shown yet.
   */
  post(id: number, content: NativeNoticeContent, isNew: boolean): void;

  /**
   * Show a notice.
   *
   * @param notice - The notice.
   * @param controls - Answers questions about it.
   * @returns The native notice, or `null` when it cannot be shown natively.
   */
  present(notice: Notice, controls: NativeNoticeControls): NativeNotice | null;

  /**
   * Click a button of a notice, or its message.
   *
   * @param id - The id of the native notice.
   * @param index - The index of the button, or `null` for the message.
   */
  press(id: number, index: null | number): void;

  /**
   * Forget a notice.
   *
   * @param id - The id of the native notice.
   * @param shouldDismiss - Whether to tell the native side.
   */
  remove(id: number, shouldDismiss: boolean): void;

  /** Show all notices in the page again. */
  restore(): void;

  /** Post the order of the notices, when it changed. */
  sendPile(): void;

  /**
   * Set the bottom of the native notices.
   *
   * @param bottom - The position, or `null` when no native notice is shown.
   */
  setBottom(bottom: null | number): void;

  /**
   * Set the order of the notices.
   *
   * @param notices - The notices.
   */
  setPile(notices: Notice[]): void;

  /**
   * Keep the notices of an element below the native ones.
   *
   * @param containerEl - The element.
   */
  trackContainer(containerEl: HTMLElement): void;

  /** Move the notices in the page below the native ones. */
  updateBottom(): void;
}
