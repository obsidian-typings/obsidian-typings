import type { Notice } from 'obsidian';

import type { NativeChromeNotices } from './NativeChromeNotices.d.ts';
import type { NativeNoticeControls } from './NativeNoticeControls.d.ts';
import type { NativeNoticeHandle } from './NativeNoticeHandle.d.ts';

/**
 * Keeps a notice of the page in step with the native one.
 *
 * @public
 * @unofficial
 */
export interface NativeNotice extends NativeNoticeHandle {
  /** Whether the native notice is closed. */
  closed: boolean;

  /** The element of the notice. */
  containerEl: HTMLElement;

  /** Answers questions about the notice. */
  controls: NativeNoticeControls;

  /** The id of the native notice. */
  id: number;

  /** The content that was last posted, as JSON. It is empty while the notice is not posted. */
  lastContent: string;

  /** The element of the message. */
  messageEl: HTMLElement;

  /** The notice. */
  notice: Notice;

  /** Watches the notice. */
  observer: MutationObserver;

  /** The native notices. */
  owner: NativeChromeNotices;

  /**
   * Check whether the notice is posted to the native side.
   *
   * @returns Whether it is.
   */
  isPosted(): boolean;

  /**
   * Check whether the notice holds something that cannot be shown natively, such as a link.
   *
   * @returns Whether it does.
   */
  isRich(): boolean;

  /**
   * Click a button of the notice, or its message.
   *
   * @param index - The index of the button, or `null` for the message.
   */
  press(index: null | number): void;

  /** Show the notice in the page instead. */
  showInPage(): void;

  /**
   * Check whether the notice stays open.
   *
   * @returns Whether it does.
   */
  staysOpen(): boolean;

  /** Post the notice when its content changed. */
  sync(): void;

  /**
   * Get the window the notice is in.
   *
   * @returns The window, or `null` when the notice is not in a page.
   */
  get win(): null | Window;
}
