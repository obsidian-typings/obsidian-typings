import type {
  App,
  CachedMetadata,
  Editor,
  MarkdownFileInfo,
  MarkdownView,
  Menu,
  TFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { HeadingInfo } from './HeadingInfo.d.ts';
import type { NoteComposerPlugin } from './NoteComposerPlugin.d.ts';
import type { NoteComposerPluginOptions } from './NoteComposerPluginOptions.d.ts';

/**
 * Plugin instance for note composer, providing note merging and splitting functionality.
 *
 * @public
 * @unofficial
 */
export interface NoteComposerPluginInstance extends InternalPluginInstance<NoteComposerPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * Configuration options for the note composer.
   */
  options: NoteComposerPluginOptions;

  /**
   * Reference to the note composer plugin registration.
   */
  pluginInstance: NoteComposerPlugin;

  /**
   * Apply a template to content, substituting title placeholders.
   *
   * @param content - The template content.
   * @param fromTitle - The original note title.
   * @param newTitle - The new note title.
   * @returns The processed content with substitutions applied.
   */
  applyTemplate(content: string, fromTitle: string, newTitle: string): Promise<string>;

  /**
   * Extract the content under a heading into a new note.
   *
   * @param file - The source file.
   * @param editor - The active editor.
   */
  extractHeading(file: TFile, editor: Editor): void;

  /**
   * Move a part of a note to another note.
   *
   * @param source - The note.
   * @param target - The other note.
   * @param startOffset - Where the part starts.
   * @param endOffset - Where the part ends.
   * @param mode - Where to insert it.
   * @returns A promise that resolves when it is done.
   */
  extractSection(source: TFile, target: TFile, startOffset: number, endOffset: number, mode?: 'append' | 'prepend'): Promise<void>;

  /**
   * Get the range of the section of a heading.
   *
   * @param file - The note.
   * @param line - The line of the heading.
   * @param content - The content of the note.
   * @returns The range, or `null`.
   */
  getHeadingRange(file: TFile, line: number, content: string): HeadingInfo | null;

  /**
   * Get the updates for links of a note to a part that moves to another note.
   *
   * @param cache - The cache of the note.
   * @param source - The note.
   * @param target - The other note.
   * @param startOffset - Where the part starts.
   * @param endOffset - Where the part ends.
   * @returns The updates.
   */
  getPathlessLinkUpdatesForSource(cache: CachedMetadata, source: TFile, target: TFile, startOffset: number, endOffset: number): unknown[];

  /**
   * Merge a source note into a target note, apply the merge template, update links and trash the source.
   *
   * @param target - The note receiving the merged content.
   * @param source - The note to merge and trash.
   * @param mode - Where to insert the content. Defaults to `'append'`.
   * @returns A promise that resolves when the merge and link updates complete.
   */
  mergeFile(target: TFile, source: TFile, mode?: 'append' | 'prepend'): Promise<void>;

  /**
   * Add note composer items to the editor context menu.
   *
   * @param menu - The context menu to extend.
   * @param editor - The active editor.
   * @param info - The active markdown view or file info.
   */
  onEditorMenu(menu: Menu, editor: Editor, info: MarkdownFileInfo | MarkdownView): void;

  /**
   * Called when the plugin is enabled.
   */
  onEnable(app: App, plugin: NoteComposerPlugin): Promise<void>;

  /**
   * Handle external settings file changes and reload configuration.
   *
   * @returns A promise that resolves when the settings are reloaded.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Add note composer items to a file context menu.
   *
   * @param menu - The context menu to extend.
   * @param file - The target file.
   * @param source - The source of the context menu event.
   */
  onFileMenu(menu: Menu, file: TFile, source: string): void;

  /**
   * Rewrite the links in a part that moves to another note.
   *
   * @param content - The part.
   * @param cache - The cache of the note.
   * @param source - The note.
   * @param target - The other note.
   * @param startOffset - Where the part starts.
   * @param endOffset - Where the part ends.
   * @returns The new text.
   */
  rewriteLinksForDestination(content: string, cache: CachedMetadata, source: TFile, target: TFile, startOffset: number, endOffset: number): string;
}
