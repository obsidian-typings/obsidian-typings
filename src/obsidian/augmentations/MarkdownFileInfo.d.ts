import type { MetadataEditor } from '../internals/MetadataEditor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Information about a Markdown editor, such as its file and its editor.
   */
  interface MarkdownFileInfo extends HoverParent {
    /**
     * The Obsidian app instance.
     *
     * @official
     */
    app: App;

    /**
     * The editor, if there is one.
     *
     * @example
     * ```ts
     * console.log(markdownFileInfo.editor);
     * ```
     * @official
     */
    editor?: Editor;

    /**
     * The metadata (frontmatter/properties) editor for this file.
     *
     * @unofficial
     */
    metadataEditor?: MetadataEditor;

    /**
     * The associated file.
     *
     * @example
     * ```ts
     * console.log(markdownFileInfo.file);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link file} instead.
     */
    file__?(): null | TFile;
  }
}
