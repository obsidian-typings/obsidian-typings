import type {
  SettingTab,
  ToggleComponent
} from 'obsidian';

/**
 * The "Editor" setting tab.
 *
 * @public
 * @unofficial
 */
export interface EditorSettingTab extends SettingTab {
  /** Whether the user has given the right answer to the question that is asked before the Vim key bindings are turned on. */
  passedVimTest: boolean;

  /**
   * Ask the question, and turn the Vim key bindings on when the answer is right.
   *
   * @param toggle - The toggle of the setting.
   */
  startVimTest(toggle: ToggleComponent): void;
}
