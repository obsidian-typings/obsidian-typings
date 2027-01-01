import type { TFile } from 'obsidian';

import type { NoteBlock } from './NoteBlock.d.ts';

/**
 * The blocks of one file in the {@link NoteBlocksCache}.
 *
 * @public
 * @unofficial
 */
export interface NoteBlocks {
  /**
   * The blocks of the file, in document order: every top-level block except the frontmatter, with each list item in
   * place of the list holding it.
   */
  blocks: NoteBlock[];

  /**
   * The text of the file the entry was parsed from.
   */
  content: string;

  /**
   * The file of the entry.
   */
  file: TFile;

  /**
   * The modification time of the file when it was read.
   */
  mtime: number;
}
