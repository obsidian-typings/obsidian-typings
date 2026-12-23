import type { FrontMatterCache } from 'obsidian';

import type { MarkdownPreviewParsedSection } from './MarkdownPreviewParsedSection.d.ts';

/**
 * What the parser of the {@link obsidian#MarkdownPreviewRenderer} returns for a text.
 *
 * @public
 * @unofficial
 */
export interface MarkdownPreviewParseResult {
  /** The frontmatter. `undefined` when the text has none, and `null` when it cannot be parsed. */
  frontmatter: FrontMatterCache | null | undefined;

  /** The blocks of the text. */
  sections: MarkdownPreviewParsedSection[];
}
