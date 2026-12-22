import type { Menu } from 'obsidian';

import type { NativePromptAction } from './NativePromptAction.d.ts';
import type { NativePromptBackAction } from './NativePromptBackAction.d.ts';

/**
 * The callbacks of the prompt whose results {@link NativeResults} shows natively.
 *
 * @public
 * @unofficial
 */
export interface NativeResultsPrompt {
  /**
   * Get the back button to show in the header.
   *
   * @returns The back button, or `undefined` for none.
   */
  getBackAction?(): NativePromptBackAction | undefined;

  /**
   * Get the text of the header.
   *
   * @returns The text, or `null` for none.
   */
  getHeader?(): null | string;

  /**
   * Run an action.
   *
   * @param action - The action.
   * @param index - The index of the row it is on, or `null`.
   * @returns Whether the action was handled.
   */
  onAction?(action: NativePromptAction, index: null | number): boolean;

  /**
   * Get the menu of a row.
   *
   * @param index - The index of the row.
   * @returns The menu, or `undefined` for none.
   */
  rowMenuAt?(index: number): Menu | undefined;
}
