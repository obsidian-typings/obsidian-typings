import type { Extension } from '@codemirror/state';
import type { ViewUpdate } from '@codemirror/view';

import type { EmbeddedEditorView } from './EmbeddedEditorView.d.ts';
import type { MarkdownScrollableEditView } from './MarkdownScrollableEditView.d.ts';

/**
 * A markdown editor that runs inside an iframe, used for embedded editable views.
 *
 * @public
 * @unofficial
 */
export interface IFramedMarkdownEditor extends MarkdownScrollableEditView {
  /**
   * Element where the editor is embedded into.
   */
  iframeEl: HTMLIFrameElement | null;

  /**
   * Stops copying the styles of the app into the iframe, or `null` before the iframe loads.
   */
  styleRelayCleanup: (() => void) | null;

  /**
   * Calls {@link IFramedMarkdownEditor.styleRelayCleanup} if it is set, and clears it.
   */
  cleanupIframe(): void;

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<IFramedMarkdownEditor\>}.
   *
   * @param owner - The embedded view the editor is created in, which also controls it.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor3__?(owner: EmbeddedEditorView): this;

  /**
   * Constructs extensions for the editor based on user settings.
   *
   * @returns Array of dynamic CodeMirror extensions.
   * @remark Creates extension for overriding escape keymap to showPreview.
   */
  getDynamicExtensions(): Extension[];

  /**
   * Loads the iframe element and prepare cleanup function.
   */
  onIframeLoad(): void;

  /**
   * Execute cleanup of the iframe.
   */
  onunload(): void;

  /**
   * Execute functionality on CM editor state update.
   *
   * @param update - The CodeMirror view update.
   * @param changed - Whether the document content changed.
   */
  onUpdate(update: ViewUpdate, changed: boolean): void;
}
