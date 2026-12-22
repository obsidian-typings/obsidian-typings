/**
 * The result of {@link obsidian#MarkdownRenderer.toggleCheckbox}.
 *
 * @public
 * @unofficial
 */
export interface MarkdownCheckboxToggle {
  /** The new character between the brackets: `x` when the task was checked, a space when it was unchecked. */
  char: string;

  /** The whole markdown with the checkbox toggled. */
  text: string;
}
