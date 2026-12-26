import type { MarkdownFileInfo } from 'obsidian';

/**
 * What the commands of the mobile toolbar apply to.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbarEditorContext {
  /** The active editor. */
  ctx: MarkdownFileInfo;

  /** Whether the properties have the focus. */
  isInProperties: boolean;

  /** Whether the note is in reading view. */
  isPreview: boolean;
}
