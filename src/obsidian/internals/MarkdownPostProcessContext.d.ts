import type { MarkdownPostProcessorContext } from 'obsidian';

/**
 * The context {@link obsidian#MarkdownRenderer.postProcess} runs the post processors with.
 *
 * @public
 * @unofficial
 */
export interface MarkdownPostProcessContext extends MarkdownPostProcessorContext {
  /** The element the rendered markdown is in, used to count how deeply the embeds are nested. */
  containerEl: HTMLElement;

  /** Whether the embeds it loads are shown in display mode. */
  displayMode?: boolean;

  /** The element to post-process. */
  el: HTMLElement;

  /** The promises the post processors returned, to wait for. */
  promises: Promise<unknown>[];

  /**
   * Replaces the markdown of the section.
   *
   * @param text - The new markdown.
   * @param rerender - Whether to render the section again at once.
   */
  replace(text: string, rerender?: boolean): void;
}
