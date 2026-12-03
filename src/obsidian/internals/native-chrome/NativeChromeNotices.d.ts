import type { Notice } from 'obsidian';

import type { NativeNoticeControls } from './NativeNoticeControls.d.ts';
import type { NativeNoticeHandle } from './NativeNoticeHandle.d.ts';

/**
 * The native notices.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeNotices {
  /**
   * Show a notice.
   *
   * @param notice - The notice.
   * @param controls - Answers questions about it.
   * @returns The native notice, or `null` when it cannot be shown natively.
   */
  present(notice: Notice, controls: NativeNoticeControls): NativeNoticeHandle | null;

  /** Show all notices in the page again. */
  restore(): void;

  /**
   * Set the order of the notices.
   *
   * @param notices - The notices.
   */
  setPile(notices: Notice[]): void;
}
