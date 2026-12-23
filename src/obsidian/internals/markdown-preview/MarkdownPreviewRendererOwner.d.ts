import type {
  Component,
  FrontMatterCache
} from 'obsidian';

import type { RendererSection } from '../RendererSection.d.ts';

/**
 * The component that a {@link obsidian#MarkdownPreviewRenderer} reports to, such as a {@link obsidian#MarkdownRenderer}.
 *
 * @public
 * @unofficial
 */
export interface MarkdownPreviewRendererOwner extends Component {
  /**
   * Called when a task checkbox is clicked.
   *
   * @param evt - The mouse event.
   * @param el - The checkbox.
   * @param line - The line of the task in the text.
   * @returns A value that the renderer ignores.
   */
  onCheckboxClick(evt: MouseEvent, el: HTMLElement, line: number): unknown;

  /**
   * Called when a heading or a list is folded or unfolded.
   *
   * @returns A value that the renderer ignores.
   */
  onFoldChange(): unknown;

  /**
   * Called when every section is rendered.
   *
   * @returns A value that the renderer ignores.
   */
  onRenderComplete(): unknown;

  /**
   * Called when the user scrolls the preview.
   *
   * @returns A value that the renderer ignores.
   */
  onScroll(): unknown;

  /**
   * Called when a section has been rendered, to run the post processors on it.
   *
   * @param section - The section.
   * @param promises - Takes the promises that the section must wait for before it is measured again.
   * @param frontmatter - The frontmatter of the text.
   * @returns A value that the renderer ignores.
   */
  postProcess(section: RendererSection, promises: Promise<unknown>[], frontmatter: FrontMatterCache | null | undefined): unknown;
}
