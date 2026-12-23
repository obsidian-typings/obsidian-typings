import type { Pos } from 'obsidian';

/**
 * A block of the text, as the parser of the {@link obsidian#MarkdownPreviewRenderer} returns it.
 *
 * @public
 * @unofficial
 */
export interface MarkdownPreviewParsedSection {
  /** The HTML of the block. */
  html: string;

  /** The level of the heading, or `7` for any other block. */
  level: number;

  /** The position of the block in the text. */
  pos: Pos;
}
