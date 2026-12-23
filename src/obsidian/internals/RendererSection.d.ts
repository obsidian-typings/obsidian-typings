import type { Loc } from 'obsidian';

import type { RendererSectionHighlightRange } from './markdown-preview/RendererSectionHighlightRange.d.ts';

/**
 * A section of the {@link obsidian#MarkdownPreviewRenderer}, which holds one block of the document.
 *
 * @public
 * @unofficial
 */
export interface RendererSection {
  /** Whether the section's height has been measured since its content last changed. */
  computed: boolean;

  /** DOM element for this section. */
  el: HTMLElement;

  /** The end of the block in the text. */
  end: Loc;

  /** Whether the section is a heading that is folded. */
  headingCollapsed: boolean;

  /** Measured height of the section, in pixels. */
  height: number;

  /** The search matches in the section, or `null` when there are none. */
  highlightRanges: null | RendererSectionHighlightRange[];

  /** Raw HTML content for this section. */
  html: string;

  /** The level of the heading, `7` for any other block, or `0` for the header and the footer. */
  level: number;

  /** The number of lines up to the next section. */
  lines: number;

  /** Whether this section has been rendered to the DOM. */
  rendered: boolean;

  /** Whether the section is shown. It is not when it is under a folded heading. */
  shown: boolean;

  /** The start of the block in the text. */
  start: Loc;

  /** Whether the last parse kept the section. */
  used: boolean;

  /** Whether a post processor read the frontmatter, so that the section must be rendered again when it changes. */
  usesFrontMatter: boolean;

  /** Create the DOM from the HTML, if that has not been done. */
  render(): void;

  /** Mark the section's height as stale, so the next render measures it again. */
  resetCompute(): void;

  /**
   * Fold or unfold the heading.
   *
   * @param collapsed - Whether to fold it.
   */
  setCollapsed(collapsed: boolean): void;
}
