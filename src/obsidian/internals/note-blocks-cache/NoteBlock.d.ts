import type { NoteBlockNode } from './NoteBlockNode.d.ts';

/**
 * One block of a file in the {@link NoteBlocksCache}.
 *
 * @public
 * @unofficial
 */
export interface NoteBlock {
  /**
   * The plain text of the block shown in the suggestion, trimmed; a heading's text is prefixed with its `#` marks.
   */
  display: string;

  /**
   * The parsed markdown node of the block.
   */
  node: NoteBlockNode;
}
