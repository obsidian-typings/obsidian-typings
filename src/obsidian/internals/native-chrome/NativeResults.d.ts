import type { Menu } from 'obsidian';

import type { NativeRowsFollower } from './NativeRowsFollower.d.ts';

/**
 * The results of a prompt, as the native mobile interface shows them.
 *
 * @public
 * @unofficial
 */
export interface NativeResults {
  /** Receives the changes while the results are shown natively. */
  follower: NativeRowsFollower | null;

  /** Whether the results are shown natively. */
  readonly isShown: boolean;

  /** The prompt. */
  modalEl: HTMLElement;

  /** The change that has not been sent yet. */
  pending: 'rows' | 'selection' | null;

  /** The last selection that was sent. */
  sentSelection: null | number;

  /**
   * Get the number of rows in one page.
   *
   * @returns The number, or `null`.
   */
  getPageSize(): null | number;

  /**
   * Get the menu of a row.
   *
   * @param menuKey - The menu key of the row.
   * @returns The menu, or `undefined`.
   */
  getRowMenu(menuKey: string): Menu | undefined;

  /**
   * Show the results natively.
   *
   * @param follower - Receives the changes.
   */
  open(follower: NativeRowsFollower): void;

  /**
   * Pick a row.
   *
   * @param index - The index of the row.
   */
  pick(index: number): void;

  /**
   * Describe the rows for the native interface.
   *
   * @returns The description.
   */
  read(): unknown;

  /** Show the results in the page again. */
  showInPage(): void;

  /** Stop showing the results natively. */
  stop(): void;

  /**
   * Send a change.
   *
   * @param change - What changed.
   */
  update(change?: 'rows' | 'selection'): void;
}
