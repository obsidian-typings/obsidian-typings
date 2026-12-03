import type { Editor } from 'obsidian';

/**
 * The native panel for editing a footnote.
 *
 * @public
 * @unofficial
 */
export interface NativeChromeFootnotePanel {
  /** Whether the panel has the focus. */
  readonly isFocused: boolean;

  /**
   * Get where to show suggestions for the panel.
   *
   * @param editor - The editor.
   * @param rect - The rectangle in the editor.
   * @returns The rectangle, or `null` when the editor is not in the panel.
   */
  getSuggestionRect(editor: Editor, rect: DOMRect): DOMRect | null;

  /** Called when the panel has lost the focus. */
  lostFocus(): void;

  /**
   * Open the panel.
   *
   * @param app - The editor owner.
   * @param id - The footnote id.
   * @param anchor - Where to show it.
   * @returns Whether it was opened.
   */
  open(app: unknown, id: string, anchor: unknown): boolean;

  /**
   * Give the keyboard back to the panel.
   *
   * @returns Whether it took the keyboard.
   */
  takeKeyboardBack(): boolean;

  /** Update the panel. */
  update(): void;
}
