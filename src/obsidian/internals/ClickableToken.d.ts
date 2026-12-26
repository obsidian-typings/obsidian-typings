import type { EditorPosition } from 'obsidian';

/**
 * A clickable token in the editor, such as a link or a tag, as `Editor.getClickableTokenAt` returns it.
 *
 * @public
 * @unofficial
 */
export interface ClickableToken {
  /**
   * Display text of a wikilink, or an empty string when the link has none.
   *
   * Set only on an `internal-link` token that comes from a wikilink. A Markdown link to a note has no display text here.
   */
  displayText?: string;

  /**
   * End position of the token in the editor.
   */
  end: EditorPosition;

  /**
   * Start position of the token in the editor.
   */
  start: EditorPosition;

  /**
   * What the token refers to: the link path with its subpath, the external address, the id of a reference link, the
   * tag with its `#`, the block id, or the footnote id in lower case.
   */
  text: string;

  /**
   * Kind of the token.
   *
   * An `external-ref-link` is a reference link, such as `[text][id]`.
   */
  type: 'blockid' | 'external-link' | 'external-ref-link' | 'footref' | 'internal-link' | 'tag';
}
