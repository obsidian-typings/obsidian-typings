import type { Menu } from 'obsidian';

import type { SuggestionRow } from '../SuggestionRow.d.ts';
import type { SuggestModalChooser } from '../SuggestModalChooser.d.ts';
import type { NativePromptAction } from './NativePromptAction.d.ts';
import type { NativeResultsPrompt } from './NativeResultsPrompt.d.ts';
import type { NativeRowsFollower } from './NativeRowsFollower.d.ts';

/**
 * The results of a prompt, as the native mobile interface shows them.
 *
 * @public
 * @unofficial
 */
export interface NativeResults {
  /** The chooser of the prompt, whose rows are shown. */
  chooser: SuggestModalChooser<unknown, unknown>;

  /** Receives the changes while the results are shown natively. */
  follower: NativeRowsFollower | null;

  /** Whether the results are shown natively. */
  readonly isShown: boolean;

  /** The prompt. */
  modalEl: HTMLElement;

  /** The change that has not been sent yet. */
  pending: 'rows' | 'selection' | null;

  /** The callbacks of the prompt. */
  prompt: NativeResultsPrompt;

  /** What each row element of the chooser shows. */
  rows: WeakMap<HTMLElement, SuggestionRow>;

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
   * Find a row by its menu key.
   *
   * @param menuKey - The menu key of the row.
   * @returns The index of the row, or `-1` when it is not found or the results are not shown natively.
   */
  indexOfRow(menuKey: string): number;

  /**
   * Show the results natively.
   *
   * @param follower - Receives the changes.
   */
  open(follower: NativeRowsFollower): void;

  /**
   * Run an action the native interface sent, on the row its menu key names or on the prompt.
   *
   * @param action - The action.
   * @returns Whether the action was handled.
   */
  performAction(action: NativePromptAction): boolean;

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
